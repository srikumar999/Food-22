import Alert from '@mui/material/Alert';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';

function ErrorMessage({ message }) {
  if (!message) return null;
  return (
    <Box sx={{ mt: 3 }}>
      <Container maxWidth="sm">
        <Alert severity="error" variant="outlined">
          {message}
        </Alert>
      </Container>
    </Box>
  );
}

export default ErrorMessage;
