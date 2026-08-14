# Threadline &mdash; Clothing Store

A full-stack clothing e-commerce demo: browse products, add them to your
trolley (cart), check out with a shipping address, and pay with a **Credit
/ Debit Card** or **KNET**.

> **Payments are simulated.** No real payment gateway is wired up (that
> requires a live merchant account and API keys), so no money actually
> moves. Card numbers are validated with a real Luhn checksum and expiry
> check, and a card/KNET ID ending in `0000` simulates a decline, so you
> can exercise both the success and failure paths. Swap
> `server/src/services/paymentService.js` for a real gateway integration
> (e.g. Stripe, or KNET's hosted payment page) when you're ready to go live.

## Stack

- **Client**: React (Vite), React Router, Axios
- **Server**: Node.js, Express, Mongoose (MongoDB)

## Project layout

```
client/   React frontend (catalog, cart, checkout, order confirmation)
server/   Express API (products, orders, mock payment processing)
```

## Getting started

You'll need Node.js 18+ and a MongoDB instance (local, or a free
[MongoDB Atlas](https://www.mongodb.com/atlas) cluster).

### 1. Server

```bash
cd server
cp .env.example .env   # edit MONGODB_URI if not using the local default
npm install
npm run seed            # populate the database with sample products
npm run dev              # starts the API on http://localhost:4000
```

### 2. Client

In a separate terminal:

```bash
cd client
cp .env.example .env   # edit VITE_API_URL if the API isn't on localhost:4000
npm install
npm run dev              # starts the site on http://localhost:5173
```

Open http://localhost:5173 in your browser.

## How checkout works

1. Browse products on the home page, filter by category (Men / Women /
   Kids / Unisex).
2. Open a product, choose a size/color, and add it to your trolley.
3. Review the trolley and proceed to checkout.
4. Enter a shipping address.
5. Choose **Credit / Debit Card** or **KNET** and enter payment details.
6. On submit, the server re-validates prices/stock, "processes" the
   payment (see the note above), and creates the order. You land on an
   order confirmation page with a payment reference number.

## API overview

| Method | Route                | Description                          |
| ------ | --------------------- | ------------------------------------ |
| GET    | `/api/products`       | List products (optional `?category=`, `?search=`) |
| GET    | `/api/products/:id`   | Get a single product                 |
| POST   | `/api/orders`         | Create an order and process payment  |
| GET    | `/api/orders/:id`     | Get an order (used by the confirmation page) |

## Next steps for a production deployment

- Wire `paymentService.js` up to a real gateway (Stripe for cards, KNET's
  hosted payment page for KNET) and remove the simulated logic.
- Add authentication if you want persistent customer accounts/order history.
- Add an admin view for managing products/stock.
- Add HTTPS, rate limiting, and input sanitization hardening before going live.
