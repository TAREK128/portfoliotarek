import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} MonPortfolio. Tous droits réservés.</p>
    </footer>
  );
}

export default Footer;
