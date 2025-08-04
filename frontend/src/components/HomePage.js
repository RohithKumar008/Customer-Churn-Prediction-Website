import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Grid,
  Card,
  CardContent,
  CardActions,
  Chip,
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  IconButton,
  LinearProgress,
  Alert,
  AlertTitle,
} from '@mui/material';
import {
  PlayArrow as PlayIcon,
  Dashboard as DashboardIcon,
  Psychology as PredictIcon,
  TrendingUp as TrendingUpIcon,
  Speed as SpeedIcon,
  Security as SecurityIcon,
  CloudUpload as CloudIcon,
  DataObject as DataIcon,
  ModelTraining as ModelIcon,
  Analytics as AnalyticsIcon,
  CheckCircle as CheckIcon,
  Code as CodeIcon,
  GitHub as GitHubIcon,
  Launch as LaunchIcon,
} from '@mui/icons-material';

const HomePage = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    accuracy: 70.1,
    totalCustomers: 5000,
    predictionsToday: 24,
    modelsDeployed: 1,
  });

  const features = [
    {
      icon: <DataIcon color="primary" />,
      title: 'Data Generation & Processing',
      description: 'Synthetic customer dataset with 5000+ records, comprehensive preprocessing pipeline'
    },
    {
      icon: <AnalyticsIcon color="success" />,
      title: 'Exploratory Data Analysis',
      description: 'Interactive visualizations, correlation analysis, and statistical insights'
    },
    {
      icon: <ModelIcon color="warning" />,
      title: 'Machine Learning Models',
      description: '8 different algorithms compared with AdaBoost achieving 70.1% ROC-AUC'
    },
    {
      icon: <CloudIcon color="info" />,
      title: 'Production Deployment',
      description: 'REST API with MongoDB integration, scalable prediction service'
    },
  ];

  const technologies = [
    'Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'SMOTE',
    'React', 'Node.js', 'Express', 'MongoDB', 'Material-UI', 'JWT'
  ];

  const quickActions = [
    {
      title: 'View Dashboard',
      description: 'Explore model performance metrics and data insights',
      icon: <DashboardIcon />,
      color: 'primary',
      path: '/dashboard'
    },
    {
      title: 'Make Predictions',
      description: 'Test the churn prediction model with custom data',
      icon: <PredictIcon />,
      color: 'success',
      path: '/predict'
    },
    {
      title: 'View Analytics',
      description: 'Deep dive into data visualizations and trends',
      icon: <AnalyticsIcon />,
      color: 'info',
      path: '/analytics'
    },
  ];

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50' }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: 8,
          mb: 4,
        }}
      >
        <Container maxWidth="lg">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography variant="h2" component="h1" gutterBottom fontWeight="bold">
                Customer Churn Prediction System
              </Typography>
              <Typography variant="h5" component="h2" gutterBottom sx={{ opacity: 0.9 }}>
                Advanced Machine Learning Solution for Customer Retention
              </Typography>
              <Typography variant="body1" sx={{ mb: 4, opacity: 0.8, fontSize: '1.1rem' }}>
                A comprehensive end-to-end data science project featuring automated data processing,
                model training, performance optimization, and production deployment with real-time predictions.
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<PlayIcon />}
                  onClick={() => navigate('/dashboard')}
                  sx={{
                    bgcolor: 'rgba(255,255,255,0.2)',
                    '&:hover': { bgcolor: 'rgba(255,255,255,0.3)' }
                  }}
                >
                  Explore Dashboard
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<GitHubIcon />}
                  sx={{
                    borderColor: 'rgba(255,255,255,0.3)',
                    color: 'white',
                    '&:hover': { borderColor: 'white' }
                  }}
                >
                  View Code
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper
                elevation={3}
                sx={{
                  p: 3,
                  bgcolor: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(10px)',
                  color: 'white'
                }}
              >
                <Typography variant="h6" gutterBottom>
                  🎯 Model Performance
                </Typography>
                <Box sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">ROC-AUC Score</Typography>
                    <Typography variant="body2" fontWeight="bold">{stats.accuracy}%</Typography>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={stats.accuracy} 
                    sx={{ 
                      height: 8, 
                      borderRadius: 4,
                      bgcolor: 'rgba(255,255,255,0.2)',
                      '& .MuiLinearProgress-bar': { bgcolor: '#4caf50' }
                    }} 
                  />
                </Box>
                <Divider sx={{ bgcolor: 'rgba(255,255,255,0.2)', my: 2 }} />
                <Grid container spacing={2} sx={{ textAlign: 'center' }}>
                  <Grid item xs={6}>
                    <Typography variant="h4" fontWeight="bold">{stats.totalCustomers.toLocaleString()}</Typography>
                    <Typography variant="caption">Customers</Typography>
                  </Grid>
                  <Grid item xs={6}>
                    <Typography variant="h4" fontWeight="bold">{stats.modelsDeployed}</Typography>
                    <Typography variant="caption">Model Deployed</Typography>
                  </Grid>
                </Grid>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="lg">
        {/* Quick Actions */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" gutterBottom fontWeight="bold" textAlign="center">
            Quick Actions
          </Typography>
          <Grid container spacing={3} sx={{ mt: 2 }}>
            {quickActions.map((action, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Card 
                  elevation={2}
                  sx={{ 
                    height: '100%',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    '&:hover': { 
                      transform: 'translateY(-4px)',
                      boxShadow: 4
                    }
                  }}
                  onClick={() => navigate(action.path)}
                >
                  <CardContent sx={{ textAlign: 'center', p: 3 }}>
                    <Avatar
                      sx={{ 
                        bgcolor: `${action.color}.main`,
                        width: 64,
                        height: 64,
                        mx: 'auto',
                        mb: 2
                      }}
                    >
                      {action.icon}
                    </Avatar>
                    <Typography variant="h6" component="h3" gutterBottom fontWeight="bold">
                      {action.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {action.description}
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: 'center', pb: 2 }}>
                    <Button size="small" color={action.color} endIcon={<LaunchIcon />}>
                      Get Started
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Features Section */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" gutterBottom fontWeight="bold" textAlign="center">
            Project Features
          </Typography>
          <Grid container spacing={3} sx={{ mt: 2 }}>
            {features.map((feature, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Paper elevation={1} sx={{ p: 3, height: '100%' }}>
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 2 }}>
                    <Avatar sx={{ bgcolor: 'grey.100' }}>
                      {feature.icon}
                    </Avatar>
                    <Box>
                      <Typography variant="h6" component="h3" gutterBottom fontWeight="bold">
                        {feature.title}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {feature.description}
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Technology Stack */}
        <Box sx={{ mb: 6 }}>
          <Paper elevation={1} sx={{ p: 4 }}>
            <Typography variant="h5" component="h2" gutterBottom fontWeight="bold" textAlign="center">
              🛠️ Technology Stack
            </Typography>
            <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 3 }}>
              Built with modern technologies and best practices
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, justifyContent: 'center' }}>
              {technologies.map((tech, index) => (
                <Chip
                  key={index}
                  label={tech}
                  variant="outlined"
                  color="primary"
                  sx={{ 
                    m: 0.5,
                    '&:hover': { bgcolor: 'primary.main', color: 'white' }
                  }}
                />
              ))}
            </Box>
          </Paper>
        </Box>

        {/* Project Status */}
        <Box sx={{ mb: 6 }}>
          <Alert severity="success" sx={{ mb: 2 }}>
            <AlertTitle>🎉 Project Status: Production Ready</AlertTitle>
            This machine learning system is fully deployed and ready for real-world usage with comprehensive monitoring and analytics.
          </Alert>
          
          <Paper elevation={1} sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              📋 Project Checklist
            </Typography>
            <List dense>
              {[
                'Data Collection & Preprocessing',
                'Exploratory Data Analysis',
                'Feature Engineering & Selection',
                'Model Training & Comparison',
                'Hyperparameter Optimization',
                'Model Evaluation & Validation',
                'Production Deployment',
                'Web Interface Development',
                'Database Integration',
                'Documentation & Testing'
              ].map((item, index) => (
                <ListItem key={index} sx={{ py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 36 }}>
                    <CheckIcon color="success" fontSize="small" />
                  </ListItemIcon>
                  <ListItemText 
                    primary={item}
                    primaryTypographyProps={{ variant: 'body2' }}
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
};

export default HomePage;
