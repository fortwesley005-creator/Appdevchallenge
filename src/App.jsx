import Header from '../src/components/Header';
import Footer from '../src/components/Footer';
import LoginForm from '../src/components/LoginForm'; 
import SignUpForm from '../src/components/SignUpForm';
import { Container } from '@mui/material';

function App() {
  return (
    <>
      <Header />

      <Container 
        sx={{ 
          display: 'flex', 
          flexDirection: 'row',   
          justifyContent: 'center',
          alignItems: 'flex-start',
          gap: 5,               
          padding: 4,
          minHeight: '80vh',
        }}
      >
        <LoginForm />     
        <SignUpForm />    
      </Container>

      <Footer />
    </>
  );
}

export default App;
