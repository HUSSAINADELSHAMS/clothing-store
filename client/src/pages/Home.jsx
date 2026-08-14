import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/client.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Home() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get('category') || 'all';
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api
      .get('/products', { params: { category } })
      .then((res) => setProducts(res.data))
      .catch(() => setError('Could not load products. Is the API server running?'))
      .finally(() => setLoading(false));
  }, [category]);

  if (loading) return <p className="status-message">Loading products…</p>;
  if (error) return <p className="status-message error">{error}</p>;
  if (products.length === 0) return <p className="status-message">No products found.</p>;

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
