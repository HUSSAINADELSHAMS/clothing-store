import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/client.js';
import { useCart } from '../context/CartContext.jsx';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [error, setError] = useState('');
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setSize(res.data.sizes?.[0] || '');
        setColor(res.data.colors?.[0] || '');
      })
      .catch(() => setError('Product not found.'));
  }, [id]);

  if (error) return <p className="status-message error">{error}</p>;
  if (!product) return <p className="status-message">Loading…</p>;

  function handleAddToCart() {
    addItem({
      productId: product._id,
      name: product.name,
      image: product.images?.[0],
      price: product.price,
      size,
      color,
      quantity,
    });
    setAdded(true);
  }

  return (
    <div className="product-detail">
      <div className="product-detail-image">
        <img src={product.images?.[0]} alt={product.name} />
      </div>
      <div className="product-detail-info">
        <h1>{product.name}</h1>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <p className="product-description">{product.description}</p>

        {product.sizes?.length > 0 && (
          <div className="option-group">
            <label htmlFor="size">Size</label>
            <select id="size" value={size} onChange={(e) => setSize(e.target.value)}>
              {product.sizes.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        )}

        {product.colors?.length > 0 && (
          <div className="option-group">
            <label htmlFor="color">Color</label>
            <select id="color" value={color} onChange={(e) => setColor(e.target.value)}>
              {product.colors.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="option-group">
          <label htmlFor="quantity">Quantity</label>
          <input
            id="quantity"
            type="number"
            min="1"
            max={product.stock}
            value={quantity}
            onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
          />
        </div>

        {product.stock === 0 ? (
          <p className="status-message error">Out of stock</p>
        ) : (
          <button className="btn btn-primary" onClick={handleAddToCart}>
            Add to Trolley
          </button>
        )}

        {added && (
          <div className="added-confirmation">
            <p>Added to your trolley.</p>
            <button className="btn btn-secondary" onClick={() => navigate('/cart')}>
              Go to Trolley
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
