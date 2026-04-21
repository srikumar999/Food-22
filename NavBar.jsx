import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';
import SearchBar from '../components/SearchBar';
import FoodCard from '../components/FoodCard';
import ErrorMessage from '../components/ErrorMessage';
import useFoodSearch from '../hooks/useFoodSearch';

function HomePage() {
  const { results, loading, error, search } = useFoodSearch();

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h4" gutterBottom>
          🥦 FoodFacts
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Search for any food and explore its nutrition information.
        </Typography>
        <SearchBar onSearch={search} />
      </Box>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
          <CircularProgress color="primary" />
        </Box>
      )}

      <ErrorMessage message={error} />

      {!loading && results.length === 0 && !error && (
        <Box sx={{ textAlign: 'center', mt: 6, color: 'text.secondary' }}>
          <Typography variant="body1">Start by searching for a food above.</Typography>
        </Box>
      )}

      <Grid container spacing={3} sx={{ mt: 1 }}>
        {results.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <FoodCard product={product} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default HomePage;
