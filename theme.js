import { useSelector, useDispatch } from 'react-redux';
import { removeItem } from '../store/savedSlice';
import { useNavigate } from 'react-router-dom';

import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';

function SavedPage() {
  const savedItems = useSelector((state) => state.saved.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (savedItems.length === 0) {
    return (
      <Container maxWidth="sm" sx={{ mt: 8, textAlign: 'center' }}>
        <BookmarkIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h5" gutterBottom>No saved items yet</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Search for foods and save them here for quick reference.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/')}>
          Search Foods
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Saved Foods
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        {savedItems.length} item{savedItems.length !== 1 ? 's' : ''} saved
      </Typography>

      <Grid container spacing={3}>
        {savedItems.map((item) => {
          const calories = item.nutriments?.['energy-kcal_100g'];
          return (
            <Grid item xs={12} sm={6} md={4} key={item.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                {item.image_url ? (
                  <CardMedia
                    component="img"
                    height="140"
                    image={item.image_url}
                    alt={item.product_name}
                    sx={{ objectFit: 'contain', p: 1, backgroundColor: '#fafafa' }}
                  />
                ) : (
                  <Box sx={{ height: 140, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f0f0f0' }}>
                    <Typography variant="body2" color="text.secondary">No image</Typography>
                  </Box>
                )}
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography variant="subtitle1" fontWeight={600} gutterBottom noWrap>
                    {item.product_name || 'Unknown Product'}
                  </Typography>
                  {item.brands && (
                    <Typography variant="body2" color="text.secondary" noWrap gutterBottom>
                      {item.brands}
                    </Typography>
                  )}
                  {calories != null && (
                    <Chip
                      icon={<LocalFireDepartmentIcon />}
                      label={`${Math.round(calories)} kcal / 100g`}
                      size="small"
                      color="secondary"
                      variant="outlined"
                    />
                  )}
                </CardContent>
                <CardActions sx={{ gap: 1, px: 2, pb: 2 }}>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<OpenInNewIcon />}
                    onClick={() => navigate(`/food/${item.id}`)}
                  >
                    View
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    startIcon={<DeleteOutlineIcon />}
                    onClick={() => dispatch(removeItem(item.id))}
                  >
                    Remove
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          );
        })}
      </Grid>
    </Container>
  );
}

export default SavedPage;
