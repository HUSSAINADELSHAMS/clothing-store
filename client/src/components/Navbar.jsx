import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';

const categories = [
  { label: 'All', value: 'all' },
  { label: 'Men', value: 'men' },
  { label: 'Women', value: 'women' },
  { label: 'Kids', value: 'kids' },
  { label: 'Unisex', value: 'unisex' },
];

export default function Navbar() {
  const { itemCount } = useCart();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          Threadline
        </Link>
        <nav className="category-nav">
          {categories.map((cat) => (
            <NavLink
              key={cat.value}
              to={cat.value === 'all' ? '/' : `/?category=${cat.value}`}
              className="category-link"
            >
              {cat.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/cart" className="cart-link">
          Trolley
          {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
        </Link>
      </div>
    </header>
  );
}
