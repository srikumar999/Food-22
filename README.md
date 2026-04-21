import { useState, useCallback } from 'react';
import axios from 'axios';

const BASE_URL = 'https://world.openfoodfacts.org/cgi/search.pl';

function useFoodSearch() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const search = useCallback(async (query) => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(BASE_URL, {
        params: {
          search_terms: query,
          search_simple: 1,
          action: 'process',
          json: 1,
          page_size: 20,
          fields: 'id,product_name,brands,image_url,image_small_url,nutriments',
        },
      });
      const products = (response.data.products || []).filter((p) => p.product_name);
      setResults(products);
      if (products.length === 0) setError('No results found. Try a different search term.');
    } catch {
      setError('Failed to fetch results. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  return { results, loading, error, search };
}

export default useFoodSearch;
