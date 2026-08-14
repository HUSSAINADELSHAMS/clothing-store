export default function PaymentForm({ method, onMethodChange, details, onDetailsChange }) {
  function update(field, value) {
    onDetailsChange({ ...details, [field]: value });
  }

  return (
    <fieldset className="form-section">
      <legend>Payment</legend>
      <p className="payment-note">
        This is a simulated checkout &mdash; no real charge is made. Any valid-looking card
        number works; ending in <code>0000</code> simulates a decline.
      </p>

      <div className="payment-method-toggle">
        <label className={method === 'card' ? 'active' : ''}>
          <input
            type="radio"
            name="paymentMethod"
            value="card"
            checked={method === 'card'}
            onChange={() => onMethodChange('card')}
          />
          Credit / Debit Card
        </label>
        <label className={method === 'knet' ? 'active' : ''}>
          <input
            type="radio"
            name="paymentMethod"
            value="knet"
            checked={method === 'knet'}
            onChange={() => onMethodChange('knet')}
          />
          KNET
        </label>
      </div>

      {method === 'card' && (
        <>
          <div className="form-row">
            <label htmlFor="nameOnCard">Name on card</label>
            <input
              id="nameOnCard"
              required
              value={details.nameOnCard || ''}
              onChange={(e) => update('nameOnCard', e.target.value)}
            />
          </div>
          <div className="form-row">
            <label htmlFor="cardNumber">Card number</label>
            <input
              id="cardNumber"
              required
              inputMode="numeric"
              placeholder="4242 4242 4242 4242"
              value={details.cardNumber || ''}
              onChange={(e) => update('cardNumber', e.target.value)}
            />
          </div>
          <div className="form-grid">
            <div className="form-row">
              <label htmlFor="expiry">Expiry (MM/YY)</label>
              <input
                id="expiry"
                required
                placeholder="12/28"
                value={details.expiry || ''}
                onChange={(e) => update('expiry', e.target.value)}
              />
            </div>
            <div className="form-row">
              <label htmlFor="cvv">CVV</label>
              <input
                id="cvv"
                required
                inputMode="numeric"
                placeholder="123"
                value={details.cvv || ''}
                onChange={(e) => update('cvv', e.target.value)}
              />
            </div>
          </div>
        </>
      )}

      {method === 'knet' && (
        <div className="form-row">
          <label htmlFor="knetId">KNET card / civil ID number</label>
          <input
            id="knetId"
            required
            inputMode="numeric"
            placeholder="123456789"
            value={details.knetId || ''}
            onChange={(e) => update('knetId', e.target.value)}
          />
        </div>
      )}
    </fieldset>
  );
}
