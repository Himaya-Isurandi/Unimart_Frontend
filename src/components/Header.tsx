import { Link } from 'react-router-dom';
import './Header.css';

export default function Header() {
  return (
    <header className="site-header glass-panel">
      <div className="container header-container">
        <Link to="/" className="brand-logo">
          Uni<span className="brand-accent">Mart</span>
        </Link>
        
        <div className="search-bar">
          <input type="text" placeholder="Search textbooks, laptops, etc..." className="search-input" />
          <button className="search-btn">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          </button>
        </div>

        <nav className="main-nav">
          <Link to="/" className="nav-link">Explore</Link>
          <Link to="/" className="nav-link">Categories</Link>
          <Link to="/login" className="btn-primary">Sell Item</Link>
        </nav>
      </div>
    </header>
  );
}
