export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <h2>RDAV</h2>

        <p>Loja oficial</p>

        <p>
          © {new Date().getFullYear()} RDAV.
        </p>
      </div>
    </footer>
  );
}