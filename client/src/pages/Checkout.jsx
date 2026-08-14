import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/client.js';
import { useCart } from '../context/CartContext.jsx';
import AddressForm from '../components/AddressForm.jsx';
import PaymentForm from '../components/PaymentForm.jsx';

const SHIPPING_FEE = 2.5;

const emptyAddress = {
  fullName: '',
  phone: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  area: '',
  country: '',
  postalCode: '',
};

export default function Checkout() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState(emptyAddress);
  const [method, setMethod] = useState('card');
  const [details, setDetails] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const orderPlacedRef = useRef(false);

  useEffect(() => {
    if (items.length === 0 && !orderPlacedRef.current) {
      navigate('/cart', { replace: true });
    }
  }, [items.length, navigate]);

  if (items.length === 0) {
    return null;
  }

  const total = subtotal + SHIPPING_FEE;

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await api.post('/orders', {
        items: items.map((item) => ({
          productId: item.productId,
          size: item.size,
          color: item.color,
          quantity: item.quantity,
        })),
        shippingAddress: address,
        paymentMethod: method,
        paymentDetails: details,
      });
      orderPlacedRef.current = true;
      clearCart();
      navigate(`/order-confirmation/${res.data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Payment failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="checkout-page" onSubmit={handleSubmit}>
      <div className="checkout-form">
        <h1>Checkout</h1>
        <AddressForm address={address} onChange={setAddress} />
        <PaymentForm
          method={method}
          onMethodChange={setMethod}
          details={details}
          onDetailsChange={setDetails}
        />
        {error && <p className="status-message error">{error}</p>}
        <button className="btn btn-primary" type="submit" disabled={submitting}>
          {submitting ? 'Processing…' : `Pay $${total.toFixed(2)}`}
        </button>
      </div>

      <aside className="order-summary">
        <h2>Order Summary</h2>
        <ul>
          {items.map((item) => (
            <li key={[item.productId, item.size, item.color].join('::')}>
              <span>
                {item.name} × {item.quantity}
                {item.size ? ` (${item.size})` : ''}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="summary-line">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="summary-line">
          <span>Shipping</span>
          <span>${SHIPPING_FEE.toFixed(2)}</span>
        </div>
        <div className="summary-line total">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </aside>
    </form>
  );
}
