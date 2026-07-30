function Header() {
  return (
    <header className="navbar">

      <div className="logo">
        ESTACIÓN <span>BARRACAS</span>
      </div>

      <nav>

        <a href="#proyecto">Proyecto</a>

        <a href="#caracteristicas">Características</a>

        <a href="#contacto">Contacto</a>

      </nav>

      <button className="primary navButton">
        Solicitar reunión
      </button>

    </header>
  );
}

export default Header;