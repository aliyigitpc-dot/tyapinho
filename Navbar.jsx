import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__brand">Timuçin Yap</p>
        <p className="footer__note">
          © {new Date().getFullYear()} Timuçin Yap · İstanbul, Türkiye
        </p>
        <a href="#top" className="footer__top">
          Yukarı Çık ↑
        </a>
      </div>
    </footer>
  );
}
