import React from 'react';
import { 
  Card, 
  CardActionArea, 
  CardContent, 
  Typography, 
  Box, 
  TextField, 
  Button 
} from '@mui/material';

function SignUpForm() {
  return (
    <Card sx={{ maxWidth: 400, margin: 2 }}>
      <CardActionArea>
        <CardContent>
          <Typography variant="h5" gutterBottom>
            Sign Up
          </Typography>
          <Box component="form">
            <TextField
              fullWidth
              label="Username"
              name="username"
              margin="normal"
            />
            <TextField
              fullWidth
              label="Email Address"
              name="email"
              margin="normal"
            />
            <TextField
              fullWidth
              type="password"
              label="Password"
              name="password"
              margin="normal"
            />
            <Button variant="contained" color="primary" type="submit" sx={{ mt: 2 }}>
              Register
            </Button>
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

export default SignUpForm;