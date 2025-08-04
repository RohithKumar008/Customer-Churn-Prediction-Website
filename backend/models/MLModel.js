const mongoose = require('mongoose');

const mlModelSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  version: {
    type: String,
    required: true
  },
  algorithm: {
    type: String,
    required: true,
    enum: ['LogisticRegression', 'RandomForest', 'GradientBoosting', 'SVM', 'AdaBoost', 'DecisionTree', 'KNN', 'NaiveBayes']
  },
  
  // Performance Metrics
  metrics: {
    rocAuc: { type: Number, required: true },
    f1Score: { type: Number, required: true },
    precision: { type: Number, required: true },
    recall: { type: Number, required: true },
    accuracy: { type: Number, required: true }
  },
  
  // Training Information
  trainingInfo: {
    trainedAt: { type: Date, default: Date.now },
    trainingDataSize: Number,
    testDataSize: Number,
    features: [String],
    hyperparameters: mongoose.Schema.Types.Mixed,
    crossValidationScore: Number,
    trainingDuration: Number // in milliseconds
  },
  
  // Model File Information
  modelFile: {
    filename: String,
    path: String,
    size: Number,
    uploadedAt: { type: Date, default: Date.now }
  },
  
  // Status and Metadata
  status: {
    type: String,
    enum: ['training', 'ready', 'deployed', 'archived'],
    default: 'training'
  },
  isActive: { type: Boolean, default: false },
  description: String,
  
  // Usage Statistics
  usageStats: {
    totalPredictions: { type: Number, default: 0 },
    lastUsed: Date,
    avgResponseTime: Number
  }
}, {
  timestamps: true
});

// Indexes
mlModelSchema.index({ algorithm: 1 });
mlModelSchema.index({ 'metrics.rocAuc': -1 });
mlModelSchema.index({ status: 1 });
mlModelSchema.index({ isActive: 1 });

// Static methods
mlModelSchema.statics.getBestModel = function() {
  return this.findOne({ 
    status: 'ready',
    isActive: true 
  }).sort({ 'metrics.rocAuc': -1 });
};

mlModelSchema.statics.getModelComparison = function() {
  return this.find({ status: 'ready' })
    .select('name algorithm metrics trainingInfo.trainedAt')
    .sort({ 'metrics.rocAuc': -1 });
};

// Instance methods
mlModelSchema.methods.incrementUsage = function() {
  this.usageStats.totalPredictions += 1;
  this.usageStats.lastUsed = new Date();
  return this.save();
};

mlModelSchema.methods.updateResponseTime = function(responseTime) {
  const currentAvg = this.usageStats.avgResponseTime || 0;
  const currentCount = this.usageStats.totalPredictions || 0;
  
  this.usageStats.avgResponseTime = ((currentAvg * currentCount) + responseTime) / (currentCount + 1);
  return this.save();
};

module.exports = mongoose.model('MLModel', mlModelSchema);
