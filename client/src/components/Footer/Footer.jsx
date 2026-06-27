import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div>
          <h3>🌿 GreenMarket</h3>
          <p>Sua loja online de plantas e jardinagem.</p>
        </div>

        <div>
          <h4>Links</h4>
          <ul>
            <li>Início</li>
            <li>Categorias</li>
            <li>Produtos</li>
            <li>Contato</li>
          </ul>
        </div>

        <div>
          <h4>Contato</h4>
          <p>📧 contato@greenmarket.com</p>
          <p>📱 (11) 99999-9999</p>
        </div>

      </div>

      <div className="footer-bottom">
        © 2026 GreenMarket - Todos os direitos reservados.
      </div>
    </footer>
  );
}

export default Footer;