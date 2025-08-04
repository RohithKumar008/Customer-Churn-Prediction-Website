const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  customerId: {
    type: String,
    required: true,
    unique: true,
    index: true
  },
  
  // Demographics
  age: { type: Number, required: true, min: 18, max: 100 },
  gender: { type: String, enum: ['Male', 'Female'], required: true },
  seniorCitizen: { type: Boolean, default: false },
  
  // Account Information
  tenureMonths: { type: Number, required: true, min: 0 },
  
  // Services
  phoneService: { type: Boolean, default: false },
  multipleLines: { type: Boolean, default: false },
  internetService: { 
    type: String, 
    enum: ['No', 'DSL', 'Fiber optic'], 
    required: true 
  },
  onlineSecurity: { type: Boolean, default: false },
  onlineBackup: { type: Boolean, default: false },
  deviceProtection: { type: Boolean, default: false },
  techSupport: { type: Boolean, default: false },
  streamingTv: { type: Boolean, default: false },
  streamingMovies: { type: Boolean, default: false },
  
  // Contract and Payment
  contractType: { 
    type: String, 
    enum: ['Month-to-month', 'One year', 'Two year'], 
    required: true 
  },
  paperlessBilling: { type: Boolean, default: false },
  paymentMethod: { 
    type: String, 
    enum: ['Electronic check', 'Mailed check', 'Bank transfer (automatic)', 'Credit card (automatic)'], 
    required: true 
  },
  
  // Financial Information
  monthlyCharges: { type: Number, required: true, min: 0 },
  totalCharges: { type: Number, required: true, min: 0 },
  
  // Customer Satisfaction & Usage
  customerServiceCalls: { type: Number, default: 0, min: 0 },
  avgMonthlyGbDownload: { type: Number, default: 0, min: 0 },
  
  // Target Variable
  churn: { type: Boolean, default: false },
  
  // Metadata
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
  
  // Prediction History
  predictions: [{
    probability: Number,
    prediction: Boolean,
    modelVersion: String,
    timestamp: { type: Date, default: Date.now },
    confidence: Number
  }]
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual fields
customerSchema.virtual('avgMonthlySpend').get(function() {
  return this.totalCharges / (this.tenureMonths || 1);
});

customerSchema.virtual('totalServices').get(function() {
  return [
    this.phoneService,
    this.multipleLines,
    this.onlineSecurity,
    this.onlineBackup,
    this.deviceProtection,
    this.techSupport,
    this.streamingTv,
    this.streamingMovies
  ].filter(Boolean).length;
});

customerSchema.virtual('riskLevel').get(function() {
  const latestPrediction = this.predictions[this.predictions.length - 1];
  if (!latestPrediction) return 'Unknown';
  
  const prob = latestPrediction.probability;
  if (prob <= 0.3) return 'Low';
  if (prob <= 0.6) return 'Medium';
  return 'High';
});

// Indexes for performance
customerSchema.index({ churn: 1 });
customerSchema.index({ contractType: 1 });
customerSchema.index({ internetService: 1 });
customerSchema.index({ createdAt: -1 });
customerSchema.index({ 'predictions.timestamp': -1 });

// Pre-save middleware
customerSchema.pre('save', function(next) {
  this.updatedAt = new Date();
  
  // Auto-generate customer ID if not provided
  if (!this.customerId) {
    this.customerId = `CUST_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
  
  next();
});

// Static methods
customerSchema.statics.getChurnStatistics = function() {
  return this.aggregate([
    {
      $group: {
        _id: '$churn',
        count: { $sum: 1 },
        avgTenure: { $avg: '$tenureMonths' },
        avgCharges: { $avg: '$monthlyCharges' }
      }
    }
  ]);
};

customerSchema.statics.getServiceUsageStats = function() {
  return this.aggregate([
    {
      $group: {
        _id: null,
        phoneService: { $sum: { $cond: ['$phoneService', 1, 0] } },
        multipleLines: { $sum: { $cond: ['$multipleLines', 1, 0] } },
        onlineSecurity: { $sum: { $cond: ['$onlineSecurity', 1, 0] } },
        onlineBackup: { $sum: { $cond: ['$onlineBackup', 1, 0] } },
        deviceProtection: { $sum: { $cond: ['$deviceProtection', 1, 0] } },
        techSupport: { $sum: { $cond: ['$techSupport', 1, 0] } },
        streamingTv: { $sum: { $cond: ['$streamingTv', 1, 0] } },
        streamingMovies: { $sum: { $cond: ['$streamingMovies', 1, 0] } },
        totalCustomers: { $sum: 1 }
      }
    }
  ]);
};

module.exports = mongoose.model('Customer', customerSchema);
