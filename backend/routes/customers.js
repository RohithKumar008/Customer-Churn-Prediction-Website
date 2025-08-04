const express = require('express');
const router = express.Router();
const Customer = require('../models/Customer');

// GET /api/customers - Get all customers with pagination and filtering
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const skip = (page - 1) * limit;
    
    // Build filter object
    const filter = {};
    if (req.query.churn !== undefined) {
      filter.churn = req.query.churn === 'true';
    }
    if (req.query.contractType) {
      filter.contractType = req.query.contractType;
    }
    if (req.query.internetService) {
      filter.internetService = req.query.internetService;
    }
    
    // Get customers with pagination
    const customers = await Customer.find(filter)
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
    
    const total = await Customer.countDocuments(filter);
    
    res.json({
      customers,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalCustomers: total,
        hasNext: page < Math.ceil(total / limit),
        hasPrev: page > 1
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/customers/stats - Get customer statistics
router.get('/stats', async (req, res) => {
  try {
    const [churnStats, serviceStats, totalCount] = await Promise.all([
      Customer.getChurnStatistics(),
      Customer.getServiceUsageStats(),
      Customer.countDocuments()
    ]);
    
    // Contract type distribution
    const contractStats = await Customer.aggregate([
      {
        $group: {
          _id: '$contractType',
          count: { $sum: 1 },
          churnRate: {
            $avg: { $cond: ['$churn', 1, 0] }
          }
        }
      }
    ]);
    
    // Payment method distribution
    const paymentStats = await Customer.aggregate([
      {
        $group: {
          _id: '$paymentMethod',
          count: { $sum: 1 },
          churnRate: {
            $avg: { $cond: ['$churn', 1, 0] }
          }
        }
      }
    ]);
    
    res.json({
      totalCustomers: totalCount,
      churnStatistics: churnStats,
      serviceUsage: serviceStats[0],
      contractDistribution: contractStats,
      paymentMethodDistribution: paymentStats
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/customers/:id - Get single customer
router.get('/:id', async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.json(customer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/customers - Create new customer
router.post('/', async (req, res) => {
  try {
    const customer = new Customer(req.body);
    await customer.save();
    res.status(201).json(customer);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'Customer ID already exists' });
    }
    res.status(400).json({ message: error.message });
  }
});

// PUT /api/customers/:id - Update customer
router.put('/:id', async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    
    res.json(customer);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE /api/customers/:id - Delete customer
router.delete('/:id', async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    res.json({ message: 'Customer deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/customers/:id/predictions - Add prediction to customer
router.post('/:id/predictions', async (req, res) => {
  try {
    const { probability, prediction, modelVersion, confidence } = req.body;
    
    const customer = await Customer.findById(req.params.id);
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    
    customer.predictions.push({
      probability,
      prediction,
      modelVersion,
      confidence,
      timestamp: new Date()
    });
    
    await customer.save();
    res.json(customer);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// GET /api/customers/search/:query - Search customers
router.get('/search/:query', async (req, res) => {
  try {
    const query = req.params.query;
    const customers = await Customer.find({
      $or: [
        { customerId: { $regex: query, $options: 'i' } },
        { gender: { $regex: query, $options: 'i' } },
        { contractType: { $regex: query, $options: 'i' } },
        { internetService: { $regex: query, $options: 'i' } }
      ]
    }).limit(20);
    
    res.json(customers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
