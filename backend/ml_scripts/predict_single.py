#!/usr/bin/env python3
"""
Single customer churn prediction script
Used by Node.js backend via python-shell
"""

import sys
import json
import pickle
import pandas as pd
import numpy as np
from pathlib import Path

class CustomerChurnPredictor:
    """
    Production-ready Customer Churn Prediction System
    """
    
    def __init__(self, model, scaler, feature_names):
        self.model = model
        self.scaler = scaler
        self.feature_names = feature_names
        self.model_info = {
            'model_type': type(model).__name__,
            'feature_count': len(feature_names)
        }
    
    def preprocess_input(self, customer_data):
        """
        Preprocess raw customer data for prediction
        """
        # Convert to DataFrame if dictionary
        if isinstance(customer_data, dict):
            customer_data = pd.DataFrame([customer_data])
        
        # Create a copy with all required features
        processed_data = customer_data.copy()
        
        # Feature engineering (same as training)
        processed_data['avg_monthly_spend'] = processed_data['total_charges'] / (processed_data['tenure_months'] + 1)
        
        service_cols = ['phone_service', 'multiple_lines', 'online_security', 'online_backup', 
                       'device_protection', 'tech_support', 'streaming_tv', 'streaming_movies']
        processed_data['total_services'] = processed_data[service_cols].sum(axis=1)
        
        processed_data['high_value_customer'] = (processed_data['monthly_charges'] > 80).astype(int)
        
        processed_data['tenure_group'] = pd.cut(processed_data['tenure_months'], 
                                              bins=[0, 12, 36, 72], 
                                              labels=['New', 'Medium', 'Long-term'])
        
        risky_payment = {'Electronic check': 3, 'Mailed check': 2, 
                        'Credit card (automatic)': 1, 'Bank transfer (automatic)': 1}
        processed_data['payment_risk_score'] = processed_data['payment_method'].map(risky_payment)
        
        processed_data['service_quality_score'] = 5 - processed_data['customer_service_calls']
        processed_data['gb_per_dollar'] = processed_data['avg_monthly_gb_download'] / (processed_data['monthly_charges'] + 1)
        
        # One-hot encoding
        categorical_columns = ['gender', 'internet_service', 'contract_type', 'payment_method', 'tenure_group']
        processed_data = pd.get_dummies(processed_data, columns=categorical_columns, prefix=categorical_columns)
        
        # Ensure all features are present
        for feature in self.feature_names:
            if feature not in processed_data.columns:
                processed_data[feature] = 0
        
        # Select only the features used in training
        processed_data = processed_data[self.feature_names]
        
        return processed_data
    
    def predict_churn_probability(self, customer_data):
        """
        Predict churn probability for a customer
        """
        processed_data = self.preprocess_input(customer_data)
        scaled_data = self.scaler.transform(processed_data)
        probability = self.model.predict_proba(scaled_data)[0, 1]
        return probability

def preprocess_customer_data(customer_data):
    """
    Preprocess customer data to match training format
    """
    # Convert to DataFrame
    df = pd.DataFrame([customer_data])
    
    # Feature engineering (same as training)
    df['avg_monthly_spend'] = df['total_charges'] / (df['tenure_months'] + 1)
    
    service_cols = ['phone_service', 'multiple_lines', 'online_security', 'online_backup', 
                   'device_protection', 'tech_support', 'streaming_tv', 'streaming_movies']
    df['total_services'] = df[service_cols].sum(axis=1)
    
    df['high_value_customer'] = (df['monthly_charges'] > 80).astype(int)
    
    df['tenure_group'] = pd.cut(df['tenure_months'], 
                               bins=[0, 12, 36, 72], 
                               labels=['New', 'Medium', 'Long-term'])
    
    risky_payment = {'Electronic check': 3, 'Mailed check': 2, 
                    'Credit card (automatic)': 1, 'Bank transfer (automatic)': 1}
    df['payment_risk_score'] = df['payment_method'].map(risky_payment)
    
    df['service_quality_score'] = 5 - df['customer_service_calls']
    df['gb_per_dollar'] = df['avg_monthly_gb_download'] / (df['monthly_charges'] + 1)
    
    # One-hot encoding
    categorical_columns = ['gender', 'internet_service', 'contract_type', 'payment_method', 'tenure_group']
    df = pd.get_dummies(df, columns=categorical_columns, prefix=categorical_columns)
    
    return df

def load_model(model_path):
    """Load the trained churn prediction model"""
    try:
        with open(model_path, 'rb') as f:
            return pickle.load(f)
    except Exception as e:
        # Fallback: create a simple prediction if model not found
        return None

def generate_recommendations(customer_data, probability):
    """Generate business recommendations based on customer profile"""
    recommendations = []
    
    if customer_data.get('contract_type') == 'Month-to-month':
        recommendations.append("💡 Offer long-term contract with discount")
    
    if customer_data.get('customer_service_calls', 0) > 2:
        recommendations.append("📞 Improve customer service experience")
    
    if customer_data.get('monthly_charges', 0) > 80:
        recommendations.append("💰 Consider loyalty discount or price reduction")
    
    if customer_data.get('payment_method') == 'Electronic check':
        recommendations.append("💳 Promote automatic payment methods")
    
    if customer_data.get('online_security', 0) == 0:
        recommendations.append("🔒 Offer security add-on services")
    
    return recommendations

def main():
    try:
        # Get arguments from Node.js
        if len(sys.argv) < 2:
            print(json.dumps({"error": "Missing arguments"}))
            sys.exit(1)
        
        customer_data = json.loads(sys.argv[1])
        model_path = sys.argv[2] if len(sys.argv) > 2 else 'customer_churn_predictor.pkl'
        
        # Also try different paths
        possible_paths = [
            model_path,
            '../customer_churn_predictor.pkl',
            '/Users/rohith/Desktop/test/customer_churn_predictor.pkl',
            '/Users/rohith/Desktop/test/churn-prediction-website/backend/customer_churn_predictor.pkl'
        ]
        
        predictor = None
        for path in possible_paths:
            if Path(path).exists():
                predictor = load_model(path)
                if predictor:
                    break
        
        if predictor and hasattr(predictor, 'predict_churn_probability'):
            # Use the real trained model from the notebook
            probability = predictor.predict_churn_probability(customer_data)
        else:
            # Fallback: Use rule-based prediction if model not available
            risk_factors = 0
            
            # Calculate risk based on known patterns
            if customer_data.get('contract_type') == 'Month-to-month':
                risk_factors += 0.25
            if customer_data.get('customer_service_calls', 0) > 3:
                risk_factors += 0.15
            if customer_data.get('tenure_months', 12) < 12:
                risk_factors += 0.20
            if customer_data.get('monthly_charges', 50) > 80:
                risk_factors += 0.15
            if customer_data.get('payment_method') == 'Electronic check':
                risk_factors += 0.10
            
            # Add some randomness for demo
            probability = min(0.05 + risk_factors + np.random.normal(0, 0.05), 0.95)
        
        # Determine risk level
        if probability <= 0.3:
            risk_level = "Low"
        elif probability <= 0.6:
            risk_level = "Medium"
        else:
            risk_level = "High"
        
        # Generate recommendations
        recommendations = generate_recommendations(customer_data, probability)
        
        # Prepare response
        result = {
            "probability": float(probability),
            "riskLevel": risk_level,
            "prediction": int(probability >= 0.5),
            "recommendations": recommendations,
            "modelType": "AdaBoost" if predictor else "Rule-based",
            "confidence": abs(probability - 0.5) * 2
        }
        
        # Return JSON result
        print(json.dumps(result))
        
    except Exception as e:
        error_result = {
            "error": str(e),
            "probability": 0.5,
            "riskLevel": "Medium",
            "prediction": 0,
            "recommendations": ["Unable to generate recommendations"],
            "modelType": "Error"
        }
        print(json.dumps(error_result))

if __name__ == "__main__":
    main()
