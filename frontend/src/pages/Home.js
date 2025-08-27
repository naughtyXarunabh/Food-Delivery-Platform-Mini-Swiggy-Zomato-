import React from 'react';
import { Container, Typography, Button, Box, Grid, Card, CardContent } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import DeliveryDiningIcon from '@mui/icons-material/DeliveryDining';
import RatingIcon from '@mui/icons-material/Star';

const Home = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <RestaurantIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Wide Restaurant Selection',
      description: 'Choose from hundreds of restaurants and cuisines'
    },
    {
      icon: <DeliveryDiningIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Fast Delivery',
      description: 'Get your food delivered in 30 minutes or less'
    },
    {
      icon: <RatingIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
      title: 'Quality Assured',
      description: 'All restaurants are verified and rated by customers'
    }
  ];

  return (
    <Container maxWidth="lg">
      {/* Hero Section */}
      <Box
        sx={{
          textAlign: 'center',
          py: 8,
          background: 'linear-gradient(135deg, #ff6b35 0%, #f7931e 100%)',
          borderRadius: 2,
          color: 'white',
          mb: 6
        }}
      >
        <Typography variant="h2" component="h1" gutterBottom>
          Hungry? We've Got You Covered!
        </Typography>
        <Typography variant="h5" sx={{ mb: 4, opacity: 0.9 }}>
          Order from your favorite restaurants and get it delivered fast
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/restaurants')}
          sx={{
            bgcolor: 'white',
            color: 'primary.main',
            px: 4,
            py: 1.5,
            fontSize: '1.1rem',
            '&:hover': {
              bgcolor: 'grey.100'
            }
          }}
        >
          Browse Restaurants
        </Button>
      </Box>

      {/* Features Section */}
      <Box sx={{ mb: 6 }}>
        <Typography variant="h4" component="h2" textAlign="center" gutterBottom>
          Why Choose Us?
        </Typography>
        <Grid container spacing={4} sx={{ mt: 2 }}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ textAlign: 'center', p: 2, height: '100%' }}>
                <CardContent>
                  <Box sx={{ mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          textAlign: 'center',
          py: 6,
          bgcolor: 'grey.50',
          borderRadius: 2
        }}
      >
        <Typography variant="h4" gutterBottom>
          Ready to Order?
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>
          Join thousands of satisfied customers
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/restaurants')}
          sx={{ mr: 2 }}
        >
          Order Now
        </Button>
        <Button
          variant="outlined"
          size="large"
          onClick={() => navigate('/delivery/login')}
        >
          Become a Delivery Partner
        </Button>
      </Box>
    </Container>
  );
};

export default Home;
