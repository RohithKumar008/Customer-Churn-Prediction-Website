const express = require('express');
const router = express.Router();
const { PythonShell } = require('python-shell');
const Customer = require('../models/Customer');
const MLModel = require('../models/MLModel');
const multer = require('multer');
const path = require('path');

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads/models/'));
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 50 * 1024 * 1024 }, // 50MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/octet-stream' || file.originalname.endsWith('.pkl')) {
      cb(null, true);
    } else {
      cb(new Error('Only .pkl files are allowed'));
    }
  }
});

// POST /api/predictions/single - Predict single customer churn
router.post('/single', async (req, res) => {
  const startTime = Date.now();
  
  try {
    const customerData = req.body;
    
    // Get the active model
    const activeModel = await MLModel.getBestModel();
    if (!activeModel) {
      return res.status(404).json({ message: 'No active model found' });
    }
    
    // Prepare Python script options
    const options = {
      mode: 'json',
      pythonPath: process.env.PYTHON_PATH || 'python3',
      scriptPath: path.join(__dirname, '../ml_scripts/'),
      args: [JSON.stringify(customerData), activeModel.modelFile.path]
    };
    
    // Run prediction
    const results = await new Promise((resolve, reject) => {
      PythonShell.run('predict_single.py', options, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
    
    const prediction = JSON.parse(results[0]);
    const responseTime = Date.now() - startTime;
    
    // Update model usage statistics
    await activeModel.incrementUsage();
    await activeModel.updateResponseTime(responseTime);
    
    // Add risk assessment and recommendations
    const riskLevel = prediction.probability <= 0.3 ? 'Low' : 
                     prediction.probability <= 0.6 ? 'Medium' : 'High';
    
    const recommendations = [];
    if (customerData.contractType === 'Month-to-month') {
      recommendations.push('💡 Offer long-term contract with discount');
    }
    if (customerData.customerServiceCalls > 2) {
      recommendations.push('📞 Improve customer service experience');
    }
    if (customerData.monthlyCharges > 80) {
      recommendations.push('💰 Consider loyalty discount or price reduction');
    }
    if (customerData.paymentMethod === 'Electronic check') {
      recommendations.push('💳 Promote automatic payment methods');
    }
    
    const response = {
      ...prediction,
      riskLevel,
      recommendations,
      modelInfo: {
        name: activeModel.name,
        version: activeModel.version,
        algorithm: activeModel.algorithm
      },
      responseTime
    };
    
    res.json(response);
  } catch (error) {
    console.error('Prediction error:', error);
    res.status(500).json({ 
      message: 'Prediction failed', 
      error: error.message 
    });
  }
});

// POST /api/predictions/batch - Predict multiple customers
router.post('/batch', async (req, res) => {
  try {
    const customers = req.body.customers;
    
    if (!Array.isArray(customers) || customers.length === 0) {
      return res.status(400).json({ message: 'Invalid customer data' });
    }
    
    const activeModel = await MLModel.getBestModel();
    if (!activeModel) {
      return res.status(404).json({ message: 'No active model found' });
    }
    
    const options = {
      mode: 'json',
      pythonPath: process.env.PYTHON_PATH || 'python3',
      scriptPath: path.join(__dirname, '../ml_scripts/'),
      args: [JSON.stringify(customers), activeModel.modelFile.path]
    };
    
    const results = await new Promise((resolve, reject) => {
      PythonShell.run('predict_batch.py', options, (err, results) => {
        if (err) reject(err);
        else resolve(results);
      });
    });
    
    const predictions = JSON.parse(results[0]);
    
    // Update model usage
    await activeModel.updateOne({
      $inc: { 'usageStats.totalPredictions': customers.length },
      $set: { 'usageStats.lastUsed': new Date() }
    });
    
    res.json({
      predictions,
      modelInfo: {
        name: activeModel.name,
        version: activeModel.version,
        algorithm: activeModel.algorithm
      },
      processedCount: predictions.length
    });
  } catch (error) {
    console.error('Batch prediction error:', error);
    res.status(500).json({ 
      message: 'Batch prediction failed', 
      error: error.message 
    });
  }
});

// GET /api/predictions/history/:customerId - Get prediction history for customer
router.get('/history/:customerId', async (req, res) => {
  try {
    const customer = await Customer.findOne({ customerId: req.params.customerId })
      .select('predictions customerId');
    
    if (!customer) {
      return res.status(404).json({ message: 'Customer not found' });
    }
    
    res.json({
      customerId: customer.customerId,
      predictions: customer.predictions.sort((a, b) => b.timestamp - a.timestamp)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST /api/predictions/retrain - Trigger model retraining
router.post('/retrain', async (req, res) => {
  try {
    const { algorithm, hyperparameters } = req.body;
    
    // Get training data from MongoDB
    const customers = await Customer.find({}).select('-predictions -__v');
    
    if (customers.length < 100) {
      return res.status(400).json({ 
        message: 'Insufficient training data. Need at least 100 customers.' 
      });
    }
    
    // Prepare training data
    const trainingData = customers.map(customer => ({
      ...customer.toObject(),
      churn: customer.churn ? 1 : 0
    }));
    
    const options = {
      mode: 'json',
      pythonPath: process.env.PYTHON_PATH || 'python3',
      scriptPath: path.join(__dirname, '../ml_scripts/'),
      args: [
        JSON.stringify(trainingData),
        algorithm || 'RandomForest',
        JSON.stringify(hyperparameters || {})
      ]
    };
    
    // Start training (this is async)
    PythonShell.run('train_model.py', options, async (err, results) => {
      if (err) {
        console.error('Training error:', err);
        return;
      }
      
      try {
        const trainingResults = JSON.parse(results[0]);
        
        // Save new model to database
        const newModel = new MLModel({
          name: `${algorithm || 'RandomForest'}_${Date.now()}`,
          version: '1.0',
          algorithm: algorithm || 'RandomForest',
          metrics: trainingResults.metrics,
          trainingInfo: {
            trainedAt: new Date(),
            trainingDataSize: Math.floor(trainingData.length * 0.8),
            testDataSize: Math.floor(trainingData.length * 0.2),
            features: trainingResults.features,
            hyperparameters,
            crossValidationScore: trainingResults.cvScore,
            trainingDuration: trainingResults.trainingTime
          },
          modelFile: {
            filename: trainingResults.modelFile,
            path: trainingResults.modelPath,
            size: trainingResults.modelSize
          },
          status: 'ready',
          description: `Auto-trained ${algorithm || 'RandomForest'} model`
        });
        
        await newModel.save();
        console.log('✅ New model trained and saved:', newModel.name);
      } catch (saveError) {
        console.error('Error saving trained model:', saveError);
      }
    });
    
    res.json({ 
      message: 'Model training started in background',
      trainingDataSize: customers.length,
      estimatedTime: '5-10 minutes'
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/predictions/model-performance - Get current model performance
router.get('/model-performance', async (req, res) => {
  try {
    const activeModel = await MLModel.getBestModel();
    if (!activeModel) {
      return res.status(404).json({ message: 'No active model found' });
    }
    
    // Get recent predictions for performance analysis
    const recentPredictions = await Customer.aggregate([
      { $unwind: '$predictions' },
      { $match: { 'predictions.timestamp': { $gte: new Date(Date.now() - 30*24*60*60*1000) } } },
      { $group: { 
        _id: null,
        totalPredictions: { $sum: 1 },
        avgProbability: { $avg: '$predictions.probability' },
        highRiskCount: { $sum: { $cond: [{ $gte: ['$predictions.probability', 0.6] }, 1, 0] } }
      }}
    ]);
    
    res.json({
      model: activeModel,
      recentActivity: recentPredictions[0] || {
        totalPredictions: 0,
        avgProbability: 0,
        highRiskCount: 0
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
