import "./App.css";

function App() {
  return (
    <div className="app">

      <header className="navbar">
        <div className="logo">ESTACIÓN BARRACAS</div>

        <nav>
          <a href="#proyecto">Proyecto</a>
          <a href="#caracteristicas">Características</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      <section className="hero">

        <div className="hero-content">

          <span className="tag">
            Nuevo desarrollo inmobiliario
          </span>

          <h1>
            ESTACIÓN
            <br />
            BARRACAS
          </h1>

          <p>
            Un nuevo polo deportivo, comercial y gastronómico
            pensado para transformar Barracas.
          </p>

          <div className="buttons">
            <button className="primary">
              Solicitar información
            </button>

            <button className="secondary">
              Conocer el proyecto
            </button>
          </div>

        </div>

      </section>

      <section id="proyecto" className="section">

        <h2>El Proyecto</h2>

        <p>
          Estación Barracas integra deporte, gastronomía,
          comercio y bienestar en un único espacio moderno.
        </p>

      </section>

      <section id="caracteristicas" className="features">

        <div className="card">
          <h3>🎾</h3>
          <h4>8 Canchas</h4>
          <p>Complejo premium de pádel.</p>
        </div>

        <div className="card">
          <h3>🏋️</h3>
          <h4>Gimnasio</h4>
          <p>Equipamiento de última generación.</p>
        </div>

        <div className="card">
          <h3>🍽️</h3>
          <h4>Gastronomía</h4>
          <p>Espacio para cafetería y restaurante.</p>
        </div>

        <div className="card">
          <h3>🚗</h3>
          <h4>46 Cocheras</h4>
          <p>Comodidad para clientes e inversores.</p>
        </div>

      </section>

      <section className="cta">

        <h2>
          Invertí en un proyecto con visión de futuro.
        </h2>

        <button className="primary">
          Recibir presentación
        </button>

      </section>

      <footer id="contacto">

        © 2026 Estación Barracas

      </footer>

    </div>
  );
}

export default App;