import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem } from '../store/savedSlice';
import axios from 'axios';

import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableContainer from '@mui/material/TableContainer';
import Chip from '@mui/material/Chip';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BookmarkAddIcon from '@mui/icons-material/BookmarkAdd';
import BookmarkRemoveIcon from '@mui/icons-material/BookmarkRemove';

import NutritionRow from '../components/NutritionRow';
import ErrorMessage from '../components/ErrorMessage';

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const savedItems = useSelector((state) => state.saved.items);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const isSaved = savedItems.some((item) => item.id === id);

  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      setError('');
      try {
        const response = await axios.get(`https://world.openfoodfacts.org/api/v0/product/${id}.json`);
        if (response.data.status === 1) {
          setProduct(response.data.product);
        } else {
          setError('Product not found.');
        }
      } catch {
        setError('Failed to load product details.');
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  function handleToggleSave() {
    if (isSaved) {
      dispatch(removeItem(id));
    } else {
      dispatch(addItem({
        id,
        product_name: product.product_name,
        brands: product.brands,
        image_url: product.image_url || product.image_small_url || '',
        nutriments: product.nutriments,
      }));
    }
  }

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) return <ErrorMessage message={error} />;
  if (!product) return null;

  const n = product.nutriments || {};
  const imageUrl = product.image_url || product.image_front_url || '';

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Button startIcon={<ArrowBackIcon />} onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        Back
      </Button>

      <Paper elevation={2} sx={{ p: { xs: 2, md: 4 }, borderRadius: 3 }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 3, mb: 4 }}>
          {imageUrl && (
            <Box
              component="img"
              src={imageUrl}
              alt={product.product_name}
              sx={{ width: { xs: '100%', sm: 200 }, height: 200, objectFit: 'contain', borderRadius: 2, backgroundColor: '#fafafa', p: 1 }}
            />
          )}
          <Box sx={{ flex: 1 }}>
            <Typography variant="h5" gutterBottom>
              {product.product_name || 'Unknown Product'}
            </Typography>
            {product.brands && (
              <Typography variant="body1" color="text.secondary" gutterBottom>
                {product.brands}
              </Typography>
            )}
            {product.categories && (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1, mb: 2 }}>
                {product.categories.split(',').slice(0, 4).map((cat) => (
                  <Chip key={cat} label={cat.trim()} size="small" variant="outlined" />
                ))}
              </Box>
            )}
            <Button
              variant={isSaved ? 'outlined' : 'contained'}
              color={isSaved ? 'error' : 'primary'}
              startIcon={isSaved ? <BookmarkRemoveIcon /> : <BookmarkAddIcon />}
              onClick={handleToggleSave}
              sx={{ mt: 1 }}
            >
              {isSaved ? 'Remove from Saved' : 'Save Food'}
            </Button>
          </Box>
        </Box>

        <Typography variant="h6" gutterBottom>
          Nutrition per 100g
        </Typography>
        <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: 2 }}>
          <Table size="small">
            <TableBody>
              <NutritionRow label="Energy" value={n['energy-kcal_100g']} unit="kcal" />
              <NutritionRow label="Fat" value={n['fat_100g']} unit="g" />
              <NutritionRow label="Saturated Fat" value={n['saturated-fat_100g']} unit="g" />
              <NutritionRow label="Carbohydrates" value={n['carbohydrates_100g']} unit="g" />
              <NutritionRow label="Sugars" value={n['sugars_100g']} unit="g" />
              <NutritionRow label="Fiber" value={n['fiber_100g']} unit="g" />
              <NutritionRow label="Proteins" value={n['proteins_100g']} unit="g" />
              <NutritionRow label="Salt" value={n['salt_100g']} unit="g" />
              <NutritionRow label="Sodium" value={n['sodium_100g']} unit="g" />
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
}

export default DetailPage;
