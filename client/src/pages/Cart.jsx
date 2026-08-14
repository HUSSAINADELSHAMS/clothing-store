import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal } = useCart();

  if (items.length === 0) {
    return (
      <div className="empty-cart">
        <p>Your trolley is empty.</p>
        <Link to="/" className="btn btn-primary">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Trolley</h1>
      <ul className="cart-list">
        {items.map((item) => (
          <li key={[item.productId, item.size, item.color].join('::')} className="cart-line">
            <img src={item.image} alt={item.name} />
            <div className="cart-line-info">
              <h3>{item.name}</h3>
              <p className="cart-line-meta">
                {item.size && <span>Size: {item.size}</span>}
                {item.color && <span>Color: {item.color}</span>}
              </p>
              <p className="product-price">${item.price.toFixed(2)}</p>
            </div>
            <div className="cart-line-actions">
              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => updateQuantity(item, Math.max(1, Number(e.target.value)))}
              />
              <button className="btn btn-link" onClick={() => removeItem(item)}>
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="cart-summary">
        <p>
          Subtotal: <strong>${subtotal.toFixed(2)}</strong>
        </p>
        <Link to="/checkout" className="btn btn-primary">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}
