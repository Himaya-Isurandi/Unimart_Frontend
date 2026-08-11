import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <h3>Uni<span>Mart</span></h3>
          <p>The premier marketplace for university students. Buy, sell, and trade safely on campus.</p>
        </div>
        <div className="footer-links">
          <div className="link-group">
            <h4>Marketplace</h4>
            <a href="#">Textbooks</a>
            <a href="#">Electronics</a>
            <a href="#">Furniture</a>
            <a href="#">Housing</a>
          </div>
          <div className="link-group">
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Safety Guidelines</a>
            <a href="#">Contact Us</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} UniMart. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
