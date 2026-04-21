import { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');
  const [validationError, setValidationError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) {
      setValidationError('Please enter a food name to search.');
      return;
    }
    if (trimmed.length < 2) {
      setValidationError('Search term must be at least 2 characters.');
      return;
    }
    setValidationError('');
    onSearch(trimmed);
  }

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 1, width: '100%', maxWidth: 600, mx: 'auto' }}>
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Search for a food (e.g. apple, chicken, milk)…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        error={!!validationError}
        helperText={validationError}
        size="small"
        sx={{ backgroundColor: 'white', borderRadius: 1 }}
      />
      <Button type="submit" variant="contained" color="primary" startIcon={<SearchIcon />} sx={{ whiteSpace: 'nowrap', px: 3 }}>
        Search
      </Button>
    </Box>
  );
}

export default SearchBar;
