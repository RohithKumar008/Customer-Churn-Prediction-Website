const express = require('express');
const router = express.Router();

// GET /api/dashboard/stats - Get dashboard statistics
router.get('/stats', async (req, res) => {
  try {
    const stats = {
      total_customers: 5000,
      active_customers: 4547,
      churned_customers: 453,
      churn_rate: 9.06,
      monthly_revenue: 294380.50,
      avg_customer_value: 64.76,
      predictions_today: 24,
      high_risk_alerts: 8,
      model_accuracy: 70.1,
      last_updated: new Date().toISOString()
    };
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving dashboard statistics',
      error: error.message
    });
  }
});

// GET /api/dashboard/recent-predictions - Get recent predictions
router.get('/recent-predictions', async (req, res) => {
  try {
    const recentPredictions = [
      {
        id: 1,
        customer_id: 'CUST_04521',
        customer_name: 'John Doe',
        churn_probability: 0.852,
        risk_level: 'High',
        prediction_date: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 min ago
        factors: ['High service calls', 'Month-to-month contract', 'Electronic check']
      },
      {
        id: 2,
        customer_id: 'CUST_03967',
        customer_name: 'Jane Smith',
        churn_probability: 0.237,
        risk_level: 'Low',
        prediction_date: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45 min ago
        factors: ['Long tenure', 'Auto payment', 'Premium services']
      },
      {
        id: 3,
        customer_id: 'CUST_02183',
        customer_name: 'Mike Johnson',
        churn_probability: 0.678,
        risk_level: 'Medium',
        prediction_date: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hour ago
        factors: ['High monthly charges', 'Fiber optic', 'Recent complaints']
      },
      {
        id: 4,
        customer_id: 'CUST_01834',
        customer_name: 'Sarah Wilson',
        churn_probability: 0.913,
        risk_level: 'High',
        prediction_date: new Date(Date.now() - 1000 * 60 * 75).toISOString(), // 1h 15m ago
        factors: ['Multiple service calls', 'Payment delays', 'Short tenure']
      },
      {
        id: 5,
        customer_id: 'CUST_05729',
        customer_name: 'Tom Brown',
        churn_probability: 0.124,
        risk_level: 'Low',
        prediction_date: new Date(Date.now() - 1000 * 60 * 90).toISOString(), // 1h 30m ago
        factors: ['2-year contract', 'Automatic payment', 'Long tenure']
      }
    ];
    
    res.json({
      success: true,
      data: recentPredictions
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving recent predictions',
      error: error.message
    });
  }
});

// GET /api/dashboard/alerts - Get system alerts
router.get('/alerts', async (req, res) => {
  try {
    const alerts = [
      {
        id: 1,
        type: 'high_risk_customer',
        severity: 'critical',
        message: '8 customers identified as high churn risk today',
        timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
        action_required: true
      },
      {
        id: 2,
        type: 'model_performance',
        severity: 'info',
        message: 'Model accuracy: 70.1% (within expected range)',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        action_required: false
      },
      {
        id: 3,
        type: 'data_drift',
        severity: 'warning',
        message: 'Slight increase in electronic check usage detected',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
        action_required: false
      },
      {
        id: 4,
        type: 'system_health',
        severity: 'success',
        message: 'All systems operational - 99.9% uptime',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
        action_required: false
      }
    ];
    
    res.json({
      success: true,
      data: alerts
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving system alerts',
      error: error.message
    });
  }
});

// GET /api/dashboard/performance - Get system performance metrics
router.get('/performance', async (req, res) => {
  try {
    const performance = {
      api_response_time: 45.2, // ms
      database_connections: 12,
      active_sessions: 156,
      memory_usage: 67.8, // percentage
      cpu_usage: 23.4, // percentage
      disk_usage: 45.1, // percentage
      uptime: 2678400, // seconds (31 days)
      requests_per_minute: 23.7,
      error_rate: 0.02 // percentage
    };
    
    res.json({
      success: true,
      data: performance
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving performance metrics',
      error: error.message
    });
  }
});

module.exports = router;
