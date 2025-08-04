const express = require('express');
const router = express.Router();

// GET /api/analytics/overview - Get analytics overview
router.get('/overview', async (req, res) => {
  try {
    const analytics = {
      total_customers: 5000,
      churn_rate: 37.4,
      high_risk_customers: 450,
      medium_risk_customers: 890,
      low_risk_customers: 3660,
      avg_monthly_revenue: 64.76,
      customer_lifetime_value: 1553.82,
      retention_rate: 62.6,
      monthly_trends: [
        { month: 'Jan', churn_rate: 38.2, new_customers: 123 },
        { month: 'Feb', churn_rate: 36.8, new_customers: 156 },
        { month: 'Mar', churn_rate: 37.4, new_customers: 189 },
        { month: 'Apr', churn_rate: 35.9, new_customers: 145 },
        { month: 'May', churn_rate: 37.1, new_customers: 167 },
        { month: 'Jun', churn_rate: 37.4, new_customers: 134 }
      ]
    };
    
    res.json({
      success: true,
      data: analytics
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving analytics data',
      error: error.message
    });
  }
});

// GET /api/analytics/churn-factors - Get top churn factors
router.get('/churn-factors', async (req, res) => {
  try {
    const churnFactors = [
      { factor: 'Contract Type', impact: 'High', correlation: 0.65, description: 'Month-to-month contracts have higher churn' },
      { factor: 'Customer Service Calls', impact: 'High', correlation: 0.58, description: 'More support calls indicate dissatisfaction' },
      { factor: 'Payment Method', impact: 'Medium', correlation: 0.42, description: 'Electronic check users churn more' },
      { factor: 'Tenure', impact: 'Medium', correlation: -0.35, description: 'Longer tenure reduces churn probability' },
      { factor: 'Monthly Charges', impact: 'Medium', correlation: 0.31, description: 'Higher charges increase churn risk' },
      { factor: 'Internet Service', impact: 'Low', correlation: 0.28, description: 'Fiber optic users have higher churn' }
    ];
    
    res.json({
      success: true,
      data: churnFactors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving churn factors',
      error: error.message
    });
  }
});

// GET /api/analytics/revenue-impact - Get revenue impact analysis
router.get('/revenue-impact', async (req, res) => {
  try {
    const revenueImpact = {
      monthly_revenue_at_risk: 125420.50,
      annual_revenue_at_risk: 1505046.00,
      potential_savings_with_model: 279000.00,
      cost_per_acquisition: 1000.00,
      average_customer_value: 1553.82,
      roi_of_retention: 2.79,
      customers_saved_monthly: 67,
      revenue_protected_monthly: 45280.25
    };
    
    res.json({
      success: true,
      data: revenueImpact
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving revenue impact data',
      error: error.message
    });
  }
});

// GET /api/analytics/segment-analysis - Get customer segment analysis
router.get('/segment-analysis', async (req, res) => {
  try {
    const segments = [
      {
        segment: 'High Value Long-term',
        size: 890,
        churn_rate: 12.4,
        avg_revenue: 95.50,
        characteristics: ['2+ year contracts', 'Premium services', 'Low support calls']
      },
      {
        segment: 'Medium Value Stable',
        size: 1450,
        churn_rate: 25.8,
        avg_revenue: 68.20,
        characteristics: ['1 year contracts', 'Standard services', 'Moderate usage']
      },
      {
        segment: 'High Risk New',
        size: 780,
        churn_rate: 65.3,
        avg_revenue: 45.30,
        characteristics: ['Month-to-month', 'Basic services', 'High support calls']
      },
      {
        segment: 'Low Value Churners',
        size: 1880,
        churn_rate: 45.7,
        avg_revenue: 32.10,
        characteristics: ['Short tenure', 'Electronic check', 'Minimal services']
      }
    ];
    
    res.json({
      success: true,
      data: segments
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving segment analysis',
      error: error.message
    });
  }
});

module.exports = router;
