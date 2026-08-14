function luhnCheck(cardNumber) {
  const digits = cardNumber.replace(/\s+/g, '');
  if (!/^\d{12,19}$/.test(digits)) return false;
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let digit = Number(digits[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function isExpiryValid(expiry) {
  const match = /^(\d{2})\/(\d{2})$/.exec(expiry || '');
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return false;
  const expiryDate = new Date(year, month, 0, 23, 59, 59);
  return expiryDate.getTime() >= Date.now();
}

function generateReference(prefix) {
  const random = Math.random().toString(36).slice(2, 10).toUpperCase();
  return `${prefix}-${Date.now().toString(36).toUpperCase()}-${random}`;
}

// Simulated processor: no real money moves. Any card that passes a Luhn
// checksum and has a valid, non-expired expiry is "approved" unless it
// ends in 0000, which simulates a bank decline for testing purposes.
function processCardPayment({ cardNumber, expiry, cvv, nameOnCard }) {
  const digits = (cardNumber || '').replace(/\s+/g, '');

  if (!nameOnCard || !nameOnCard.trim()) {
    return { success: false, reason: 'Name on card is required.' };
  }
  if (!luhnCheck(digits)) {
    return { success: false, reason: 'Card number is invalid.' };
  }
  if (!isExpiryValid(expiry)) {
    return { success: false, reason: 'Card expiry is invalid or in the past.' };
  }
  if (!/^\d{3,4}$/.test(cvv || '')) {
    return { success: false, reason: 'CVV is invalid.' };
  }
  if (digits.endsWith('0000')) {
    return { success: false, reason: 'Card declined by issuing bank (test card).' };
  }

  return { success: true, reference: generateReference('CARD') };
}

// Simulated KNET processor: in production this redirects the customer to
// KNET's hosted payment page and returns a transaction id via callback.
// Here we simulate that round trip with a synthetic KNET id.
function processKnetPayment({ knetId }) {
  if (!knetId || !/^\d{4,10}$/.test(knetId)) {
    return { success: false, reason: 'KNET card/ID number is invalid.' };
  }
  if (knetId.endsWith('0000')) {
    return { success: false, reason: 'Transaction declined by KNET (test id).' };
  }

  return { success: true, reference: generateReference('KNET') };
}

export function processPayment(method, details) {
  if (method === 'card') return processCardPayment(details || {});
  if (method === 'knet') return processKnetPayment(details || {});
  return { success: false, reason: 'Unsupported payment method.' };
}
