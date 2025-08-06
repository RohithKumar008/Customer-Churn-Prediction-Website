# Customer Churn Prediction Website

Developed an end-to-end machine learning solution for customer churn prediction, implementing predictive models to analyze customer behavior patterns and identify at-risk customers. Built comprehensive data pipeline handling customer demographics, usage patterns, support interactions, and payment behaviors. Created ML model schema for model versioning and performance tracking, with features including churn probability scoring, risk level classification, and contributing factor analysis. Implemented model analytics dashboard for monitoring prediction accuracy and business impact, enabling data-driven customer retention strategies.

## 🚀 Features

- **Interactive Dashboard**: Real-time analytics and customer insights
- **Churn Prediction Interface**: Input customer data and get churn probability predictions
- **Customer Management**: Add, view, and manage customer records
- **Model Analytics**: View model performance metrics and analytics
- **Responsive Design**: Modern UI built with Material-UI components

## 🛠 Tech Stack

### Backend
- Node.js & Express.js
- MongoDB for data storage
- RESTful API architecture
- CORS enabled for cross-origin requests

### Frontend
- React.js with functional components
- Material-UI (MUI) for component library
- React Router for navigation
- Responsive design

## 📁 Project Structure

```
churn-prediction-website/
├── backend/
│   ├── server.js              # Main server file
│   ├── package.json           # Backend dependencies
│   ├── models/
│   │   ├── Customer.js        # Customer data model
│   │   └── MLModel.js         # ML model schema
│   ├── routes/
│   │   ├── analytics.js       # Analytics endpoints
│   │   ├── customers.js       # Customer CRUD operations
│   │   ├── dashboard.js       # Dashboard data endpoints
│   │   ├── models.js          # ML model endpoints
│   │   └── predictions.js     # Prediction endpoints
│   └── uploads/
│       └── models/            # Uploaded ML models storage
├── frontend/
│   ├── src/
│   │   ├── App.js             # Main React component
│   │   ├── index.js           # React entry point
│   │   └── components/
│   │       ├── Dashboard.js   # Dashboard component
│   │       ├── HomePage.js    # Landing page
│   │       ├── Navbar.js      # Navigation component
│   │       └── PredictionInterface.js # Prediction form
│   ├── public/
│   │   ├── index.html         # HTML template
│   │   ├── manifest.json      # PWA manifest
│   │   └── robots.txt         # SEO robots file
│   └── package.json           # Frontend dependencies
└── README.md                  # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd churn-prediction-website
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Start MongoDB**
   ```bash
   # On macOS with Homebrew
   brew services start mongodb-community

   # Or start manually
   mongod
   ```

5. **Start the backend server**
   ```bash
   cd backend
   node server.js
   ```
   The backend will run on `http://localhost:5000`

6. **Start the frontend development server**
   ```bash
   cd frontend
   npm start
   ```
   The frontend will run on `http://localhost:3000`

## 📖 API Endpoints

### Customers
- `GET /api/customers` - Get all customers
- `POST /api/customers` - Create a new customer
- `GET /api/customers/:id` - Get customer by ID
- `PUT /api/customers/:id` - Update customer
- `DELETE /api/customers/:id` - Delete customer

### Predictions
- `POST /api/predictions` - Create churn prediction for customer data
- `GET /api/predictions` - Get all predictions
- `GET /api/predictions/:id` - Get specific prediction

### Models
- `GET /api/models` - Get all ML models
- `POST /api/models` - Upload new ML model
- `DELETE /api/models/:id` - Delete ML model

### Analytics
- `GET /api/analytics` - Get analytics dashboard data
- `GET /api/analytics/churn-trends` - Get churn trend data
- `GET /api/analytics/customer-segments` - Get customer segmentation data

### Dashboard
- `GET /api/dashboard` - Get dashboard overview data

## 🎯 Usage

1. **Home Page**: Overview of the application and key features
2. **Dashboard**: View customer analytics, churn trends, and key metrics
3. **Predictions**: Input customer data to get churn probability predictions
   - Use sample data buttons for quick testing
   - View prediction results with confidence scores
   - Analyze contributing factors

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the backend directory:

```env
MONGODB_URI=mongodb://localhost:27017/churn_prediction
PORT=5000
NODE_ENV=development
```

### Database Schema

#### Customer Model
```javascript
{
  age: Number,
  gender: String,
  tenure: Number,
  usage_frequency: Number,
  support_calls: Number,
  payment_delay: Number,
  subscription_type: String,
  contract_length: String,
  total_spend: Number,
  last_interaction: Number,
  churn_prediction: {
    probability: Number,
    risk_level: String,
    created_at: Date
  }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🐛 Known Issues

- ML model training functionality is simulated (replace with actual ML implementation)
- Authentication system not implemented yet
- File upload validation needs enhancement

## 🚀 Future Enhancements

- [ ] Implement real machine learning model training
- [ ] Add user authentication and authorization
- [ ] Include data visualization charts
- [ ] Add email notifications for high-risk customers
- [ ] Implement batch prediction functionality
- [ ] Add model versioning and A/B testing

## 📞 Support

If you have any questions or issues, please open an issue on GitHub or contact the development team.

---

**Made with ❤️ for better customer retention analytics**
