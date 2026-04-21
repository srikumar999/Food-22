import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Badge from '@mui/material/Badge';
import Box from '@mui/material/Box';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import LocalDiningIcon from '@mui/icons-material/LocalDining';

function NavBar() {
  const savedCount = useSelector((state) => state.saved.items.length);

  return (
    <AppBar position="sticky" color="primary" elevation={2}>
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <LocalDiningIcon />
          <Typography variant="h6" component={NavLink} to="/" sx={{ color: 'inherit', textDecoration: 'none' }}>
            FoodFacts
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button color="inherit" component={NavLink} to="/">
            Search
          </Button>
          <Button
            color="inherit"
            component={NavLink}
            to="/saved"
            startIcon={
              <Badge badgeContent={savedCount} color="secondary">
                <BookmarkIcon />
              </Badge>
            }
          >
            Saved
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default NavBar;
