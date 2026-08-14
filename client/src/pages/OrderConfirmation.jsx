import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/client.js';

export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/orders/${id}`)
      .then((res) => setOrder(res.data))
      .catch(() => setError('Order not found.'));
  }, [id]);

  if (error) return <p className="status-message error">{error}</p>;
  if (!order) return <p className="status-message">Loading…</p>;

  return (
    <div className="confirmation-page">
      <h1>Thank you, your order is confirmed!</h1>
      <p>
        Order <strong>#{order._id}</strong> was paid via{' '}
        <strong>{order.paymentMethod === 'knet' ? 'KNET' : 'Credit Card'}</strong>.
      </p>
      <p className="payment-reference">Reference: {order.paymentReference}</p>

      <section className="confirmation-section">
        <h2>Items</h2>
        <ul>
          {order.items.map((item, idx) => (
            <li key={idx}>
              <span>
                {item.name} × {item.quantity}
                {item.size ? ` (${item.size})` : ''}
              </span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="summary-line total">
          <span>Total</span>
          <span>${order.total.toFixed(2)}</span>
        </div>
      </section>

      <section className="confirmation-section">
        <h2>Shipping to</h2>
        <p>
          {order.shippingAddress.fullName}
          <br />
          {order.shippingAddress.addressLine1}
          {order.shippingAddress.addressLine2 && <>, {order.shippingAddress.addressLine2}</>}
          <br />
          {order.shippingAddress.city}
          {order.shippingAddress.area ? `, ${order.shippingAddress.area}` : ''},{' '}
          {order.shippingAddress.country}
          <br />
          {order.shippingAddress.phone}
        </p>
      </section>

      <Link to="/" className="btn btn-primary">
        Continue Shopping
      </Link>
    </div>
  );
}
