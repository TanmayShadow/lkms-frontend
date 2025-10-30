// src/components/Footer.tsx

import { 
    Box, 
    Container, 
    Grid, 
    Typography, 
    Link, 
    TextField, 
    Button,
    IconButton,
    Divider
} from '@mui/material';
import { styled } from '@mui/material/styles';

// Import social media icons
import GitHubIcon from '@mui/icons-material/GitHub';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

// Custom styled TextField for the newsletter
const NewsletterTextField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    '& fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.23)',
    },
    '&:hover fieldset': {
      borderColor: '#4caf50', // Green on hover
    },
    '&.Mui-focused fieldset': {
      borderColor: '#66bb6a', // Lighter green when focused
    },
    color: 'white',
  },
  '& .MuiInputLabel-root': {
    color: 'rgba(255, 255, 255, 0.7)',
  },
  '& .MuiInputLabel-root.Mui-focused': {
    color: '#66bb6a',
  },
});

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#0a1929', // Dark Blue/Black
        color: 'white',
        py: 6,
        borderTop: '1px solid #1e2d3d'
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={5} justifyContent="space-between">
          
          {/* Column 1: Brand & Newsletter */}
          <Grid size={{xs:12,md:5}}>
            <Typography variant="h5" component="div" sx={{ fontWeight: 'bold', mb: 2 }}>
              Kshitij<span style={{ color: '#4caf50' }}>Edu</span>
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)', mb: 3 }}>
              Empowering the next generation of learners with innovative tools and resources. Join our community.
            </Typography>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Subscribe to our Newsletter
            </Typography>
            <Box component="form" sx={{ display: 'flex', gap: 1 }}>
              <NewsletterTextField
                variant="outlined"
                label="Your Email"
                size="small"
                fullWidth
              />
              <Button 
                variant="contained" 
                sx={{ 
                    backgroundColor: '#4caf50', 
                    '&:hover': { backgroundColor: '#388e3c' },
                    flexShrink: 0
                }}
              >
                Subscribe
              </Button>
            </Box>
          </Grid>

          {/* Link Columns Wrapper */}
          <Grid size={{xs:12, md:6}}>
            <Grid container spacing={4}>
              {/* Product Column */}
              <Grid size={{xs:6, sm:4}}>
                <Typography variant="subtitle1" sx={{ fontWeight: '600', mb: 2, color: '#66bb6a' }}>Product</Typography>
                <Link href="#features" color="inherit" display="block" sx={{ mb: 1, textDecoration: 'none', '&:hover': { color: '#4caf50' } }}>Features</Link>
                {/* <Link href="#" color="inherit" display="block" sx={{ mb: 1, textDecoration: 'none', '&:hover': { color: '#4caf50' } }}>Pricing</Link> */}
                {/* <Link href="#" color="inherit" display="block" sx={{ mb: 1, textDecoration: 'none', '&:hover': { color: '#4caf50' } }}>Newsletter</Link> */}
              </Grid>

              {/* Company Column */}
              <Grid size={{xs:6, sm:4}}>
                <Typography variant="subtitle1" sx={{ fontWeight: '600', mb: 2, color: '#66bb6a' }}>Company</Typography>
                <Link href="/Aboutus" color="inherit" display="block" sx={{ mb: 1, textDecoration: 'none', '&:hover': { color: '#4caf50' } }}>About Us</Link>
                <Link href="/Contactus" color="inherit" display="block" sx={{ mb: 1, textDecoration: 'none', '&:hover': { color: '#4caf50' } }}>Contact</Link>
                {/* <Link href="#" color="inherit" display="block" sx={{ mb: 1, textDecoration: 'none', '&:hover': { color: '#4caf50' } }}>Careers</Link> */}
              </Grid>

              {/* Support Column */}
              <Grid size={{xs:6, sm:4}}>
                <Typography variant="subtitle1" sx={{ fontWeight: '600', mb: 2, color: '#66bb6a' }}>Support</Typography>
                <Link href="/Help&Support" color="inherit" display="block" sx={{ mb: 1, textDecoration: 'none', '&:hover': { color: '#4caf50' } }}>Help Center</Link>
                <Link href="/Documentation" color="inherit" display="block" sx={{ mb: 1, textDecoration: 'none', '&:hover': { color: '#4caf50' } }}>Documentation & APIs</Link>
                <Link href="/Community" color="inherit" display="block" sx={{ mb: 1, textDecoration: 'none', '&:hover': { color: '#4caf50' } }}>Community</Link>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
        
        <Divider sx={{ my: 4, borderColor: 'rgba(255, 255, 255, 0.2)' }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2
          }}
        >
          <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.7)' }}>
            © {new Date().getFullYear()} KshitijEdu. All rights reserved.
          </Typography>
          
          {/* Legal Links */}
          <Box sx={{ display: 'flex', gap: { xs: 2, sm: 3 } }}>
            <Link href="#" color="inherit" sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Privacy</Link>
            <Link href="#" color="inherit" sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Terms</Link>
            <Link href="#" color="inherit" sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>Security</Link>
          </Box>
          
          {/* Social Icons */}
          <Box>
            <IconButton href="#" sx={{ color: 'white', '&:hover': { color: '#4caf50' } }} aria-label="Facebook">
              <GitHubIcon />
            </IconButton>
            <IconButton href="#" sx={{ color: 'white', '&:hover': { color: '#4caf50' } }} aria-label="Twitter">
              <TwitterIcon />
            </IconButton>
            <IconButton href="#" sx={{ color: 'white', '&:hover': { color: '#4caf50' } }} aria-label="Instagram">
              <InstagramIcon />
            </IconButton>
            <IconButton href="#" sx={{ color: 'white', '&:hover': { color: '#4caf50' } }} aria-label="LinkedIn">
              <LinkedInIcon />
            </IconButton>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;