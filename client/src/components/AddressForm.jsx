export default function AddressForm({ address, onChange }) {
  function update(field, value) {
    onChange({ ...address, [field]: value });
  }

  return (
    <fieldset className="form-section">
      <legend>Shipping Address</legend>

      <div className="form-row">
        <label htmlFor="fullName">Full name</label>
        <input
          id="fullName"
          required
          value={address.fullName}
          onChange={(e) => update('fullName', e.target.value)}
        />
      </div>

      <div className="form-row">
        <label htmlFor="phone">Phone number</label>
        <input
          id="phone"
          required
          value={address.phone}
          onChange={(e) => update('phone', e.target.value)}
        />
      </div>

      <div className="form-row">
        <label htmlFor="addressLine1">Address line 1</label>
        <input
          id="addressLine1"
          required
          value={address.addressLine1}
          onChange={(e) => update('addressLine1', e.target.value)}
        />
      </div>

      <div className="form-row">
        <label htmlFor="addressLine2">Address line 2 (optional)</label>
        <input
          id="addressLine2"
          value={address.addressLine2}
          onChange={(e) => update('addressLine2', e.target.value)}
        />
      </div>

      <div className="form-grid">
        <div className="form-row">
          <label htmlFor="city">City</label>
          <input
            id="city"
            required
            value={address.city}
            onChange={(e) => update('city', e.target.value)}
          />
        </div>
        <div className="form-row">
          <label htmlFor="area">Area / District</label>
          <input
            id="area"
            value={address.area}
            onChange={(e) => update('area', e.target.value)}
          />
        </div>
      </div>

      <div className="form-grid">
        <div className="form-row">
          <label htmlFor="country">Country</label>
          <input
            id="country"
            required
            value={address.country}
            onChange={(e) => update('country', e.target.value)}
          />
        </div>
        <div className="form-row">
          <label htmlFor="postalCode">Postal code</label>
          <input
            id="postalCode"
            value={address.postalCode}
            onChange={(e) => update('postalCode', e.target.value)}
          />
        </div>
      </div>
    </fieldset>
  );
}
