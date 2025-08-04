import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Paper,
  Card,
  CardContent,
  LinearProgress,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Alert,
  Button,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  People as PeopleIcon,
  Psychology as PredictIcon,
  Analytics as AnalyticsIcon,
  CheckCircle as CheckIcon,
  Warning as WarningIcon,
  Speed as SpeedIcon,
  Refresh as RefreshIcon,
  Download as DownloadIcon,
} from '@mui/icons-material';

const Dashboard = () => {
  const [modelMetrics, setModelMetrics] = useState({
    rocAuc: 70.1,
    accuracy: 68.5,
    precision: 72.3,
    recall: 65.8,
    f1Score: 68.9,
  });

  const [dataStats, setDataStats] = useState({
    totalCustomers: 5000,
    churnedCustomers: 1869,
    retainedCustomers: 3131,
    churnRate: 37.4,
    newPredictions: 24,
    modelAccuracy: 70.1,
  });

  const [recentPredictions, setRecentPredictions] = useState([
    { id: 1, customerName: 'John Doe', probability: 85.2, risk: 'High', timestamp: '2024-01-15 14:30' },
    { id: 2, customerName: 'Jane Smith', probability: 23.7, risk: 'Low', timestamp: '2024-01-15 14:25' },
    { id: 3, customerName: 'Mike Johnson', probability: 67.8, risk: 'Medium', timestamp: '2024-01-15 14:20' },
    { id: 4, customerName: 'Sarah Wilson', probability: 91.3, risk: 'High', timestamp: '2024-01-15 14:15' },
    { id: 5, customerName: 'Tom Brown', probability: 12.4, risk: 'Low', timestamp: '2024-01-15 14:10' },
  ]);

  const [modelComparison, setModelComparison] = useState([
    { name: 'AdaBoost', accuracy: 70.1, precision: 72.3, recall: 65.8, status: 'Production' },
    { name: 'Random Forest', accuracy: 69.2, precision: 71.1, recall: 64.5, status: 'Testing' },
    { name: 'Gradient Boosting', accuracy: 68.8, precision: 70.9, recall: 63.9, status: 'Testing' },
    { name: 'Logistic Regression', accuracy: 65.3, precision: 67.2, recall: 61.1, status: 'Baseline' },
    { name: 'SVM', accuracy: 64.8, precision: 66.8, recall: 60.5, status: 'Testing' },
  ]);

  const getRiskColor = (risk) => {
    switch (risk.toLowerCase()) {
      case 'high': return 'error';
      case 'medium': return 'warning';
      case 'low': return 'success';
      default: return 'default';
    }
  };

  const formatPercentage = (value) => `${value.toFixed(1)}%`;

  const StatCard = ({ title, value, subtitle, icon, color = 'primary', trend = null }) => (
    <Card elevation={2} sx={{ height: '100%' }}>
      <CardContent>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: `${color}.main`, mr: 2 }}>
            {icon}
          </Avatar>
          <Box>
            <Typography variant="h4" component="div" fontWeight="bold">
              {value}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {title}
            </Typography>
          </Box>
        </Box>
        {subtitle && (
          <Typography variant="body2" color="text.secondary">
            {subtitle}
          </Typography>
        )}
        {trend && (
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
            {trend > 0 ? (
              <TrendingUpIcon color="success" fontSize="small" />
            ) : (
              <TrendingDownIcon color="error" fontSize="small" />
            )}
            <Typography variant="caption" sx={{ ml: 0.5 }}>
              {Math.abs(trend)}% vs last month
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );

  const MetricBar = ({ label, value, color = 'primary' }) => (
    <Box sx={{ mb: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="body2" fontWeight="medium">{label}</Typography>
        <Typography variant="body2" fontWeight="bold">{formatPercentage(value)}</Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={value}
        color={color}
        sx={{ height: 8, borderRadius: 4 }}
      />
    </Box>
  );

  return (
    <Box sx={{ flexGrow: 1, bgcolor: 'grey.50', minHeight: '100vh' }}>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h4" component="h1" fontWeight="bold">
              📊 ML Dashboard
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Tooltip title="Refresh Data">
                <IconButton color="primary">
                  <RefreshIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="Export Report">
                <IconButton color="primary">
                  <DownloadIcon />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
          <Typography variant="body1" color="text.secondary">
            Real-time insights into customer churn prediction model performance and data analytics
          </Typography>
        </Box>

        {/* Key Metrics */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Total Customers"
              value={dataStats.totalCustomers.toLocaleString()}
              subtitle="Active customer base"
              icon={<PeopleIcon />}
              color="primary"
              trend={5.2}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Churn Rate"
              value={formatPercentage(dataStats.churnRate)}
              subtitle="Historical churn rate"
              icon={<TrendingDownIcon />}
              color="error"
              trend={-2.1}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Model Accuracy"
              value={formatPercentage(dataStats.modelAccuracy)}
              subtitle="ROC-AUC Score"
              icon={<SpeedIcon />}
              color="success"
              trend={1.8}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <StatCard
              title="Today's Predictions"
              value={dataStats.newPredictions}
              subtitle="New risk assessments"
              icon={<PredictIcon />}
              color="info"
            />
          </Grid>
        </Grid>

        <Grid container spacing={3}>
          {/* Model Performance Metrics */}
          <Grid item xs={12} md={6}>
            <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                🎯 Model Performance Metrics
              </Typography>
              <Alert severity="success" sx={{ mb: 3 }}>
                AdaBoost model is currently in production with optimal performance
              </Alert>
              
              <MetricBar label="ROC-AUC Score" value={modelMetrics.rocAuc} color="primary" />
              <MetricBar label="Accuracy" value={modelMetrics.accuracy} color="success" />
              <MetricBar label="Precision" value={modelMetrics.precision} color="info" />
              <MetricBar label="Recall" value={modelMetrics.recall} color="warning" />
              <MetricBar label="F1-Score" value={modelMetrics.f1Score} color="secondary" />
            </Paper>
          </Grid>

          {/* Recent Predictions */}
          <Grid item xs={12} md={6}>
            <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                🔮 Recent Predictions
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Customer</TableCell>
                      <TableCell align="center">Risk</TableCell>
                      <TableCell align="right">Probability</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentPredictions.map((prediction) => (
                      <TableRow key={prediction.id}>
                        <TableCell>
                          <Box>
                            <Typography variant="body2" fontWeight="medium">
                              {prediction.customerName}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {prediction.timestamp}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            label={prediction.risk}
                            color={getRiskColor(prediction.risk)}
                            size="small"
                            variant="outlined"
                          />
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="body2" fontWeight="bold">
                            {formatPercentage(prediction.probability)}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>

          {/* Model Comparison */}
          <Grid item xs={12}>
            <Paper elevation={2} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                🏆 Model Comparison & Performance
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Comparison of different machine learning algorithms tested during model development
              </Typography>
              
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Model</TableCell>
                      <TableCell align="center">Status</TableCell>
                      <TableCell align="right">Accuracy</TableCell>
                      <TableCell align="right">Precision</TableCell>
                      <TableCell align="right">Recall</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {modelComparison.map((model, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            {model.status === 'Production' && (
                              <CheckIcon color="success" sx={{ mr: 1, fontSize: '1rem' }} />
                            )}
                            <Typography variant="body2" fontWeight={model.status === 'Production' ? 'bold' : 'normal'}>
                              {model.name}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            label={model.status}
                            color={model.status === 'Production' ? 'success' : 'default'}
                            size="small"
                            variant={model.status === 'Production' ? 'filled' : 'outlined'}
                          />
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="body2" fontWeight={model.status === 'Production' ? 'bold' : 'normal'}>
                            {formatPercentage(model.accuracy)}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="body2">
                            {formatPercentage(model.precision)}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="body2">
                            {formatPercentage(model.recall)}
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Grid>

          {/* System Status */}
          <Grid item xs={12} md={6}>
            <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                ⚡ System Status
              </Typography>
              <List dense>
                <ListItem>
                  <ListItemIcon>
                    <CheckIcon color="success" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Model API"
                    secondary="Operational - 99.9% uptime"
                    primaryTypographyProps={{ variant: 'body2' }}
                    secondaryTypographyProps={{ variant: 'caption' }}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckIcon color="success" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Database Connection"
                    secondary="Connected - 5ms latency"
                    primaryTypographyProps={{ variant: 'body2' }}
                    secondaryTypographyProps={{ variant: 'caption' }}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <CheckIcon color="success" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Data Pipeline"
                    secondary="Active - Last sync 2 min ago"
                    primaryTypographyProps={{ variant: 'body2' }}
                    secondaryTypographyProps={{ variant: 'caption' }}
                  />
                </ListItem>
                <ListItem>
                  <ListItemIcon>
                    <WarningIcon color="warning" />
                  </ListItemIcon>
                  <ListItemText
                    primary="Model Retraining"
                    secondary="Scheduled for next week"
                    primaryTypographyProps={{ variant: 'body2' }}
                    secondaryTypographyProps={{ variant: 'caption' }}
                  />
                </ListItem>
              </List>
            </Paper>
          </Grid>

          {/* Quick Actions */}
          <Grid item xs={12} md={6}>
            <Paper elevation={2} sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                🚀 Quick Actions
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Button
                  variant="contained"
                  startIcon={<PredictIcon />}
                  fullWidth
                  size="large"
                >
                  Make New Prediction
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<AnalyticsIcon />}
                  fullWidth
                  size="large"
                >
                  View Detailed Analytics
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  fullWidth
                  size="large"
                >
                  Export Model Report
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Dashboard;
