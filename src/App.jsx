import "./App.css";
import Hero from "./components/Hero";
import Header from "./components/Header";

function App() {

  return (

    <div className="app">

      <Header />

      <Hero />


      <section id="proyecto" className="section">

        <h2>¿Por qué invertir en Estación Barracas?</h2>

        <p className="sectionIntro">
          Estación Barracas es un desarrollo de usos mixtos concebido para integrar
          distintas actividades en un único complejo. La combinación de deporte,
          gastronomía, comercio, publicidad y estacionamiento permite diversificar
          los ingresos y potenciar el valor del proyecto en el tiempo.
        </p>

        <div className="investmentGrid">

          <div className="investmentCard">
            <div className="investmentIcon">📍</div>
            <h3>Ubicación estratégica</h3>
            <p>
              Barracas es uno de los barrios con mayor potencial de crecimiento,
              excelente conectividad y una creciente actividad residencial y comercial.
            </p>
          </div>

          <div className="investmentCard">
            <div className="investmentIcon">💼</div>
            <h3>Diversificación</h3>
            <p>
              El proyecto reúne múltiples unidades de negocio, reduciendo la dependencia
              de una sola actividad económica.
            </p>
          </div>

          <div className="investmentCard">
            <div className="investmentIcon">📈</div>
            <h3>Modelo financiero</h3>
            <p>
              El emprendimiento fue evaluado mediante escenarios conservador, esperado
              y optimista para proyectar su evolución.
            </p>
          </div>

          <div className="investmentCard">
            <div className="investmentIcon">🧩</div>
            <h3>Proyecto integral</h3>
            <p>
              Cada unidad potencia a las demás, generando movimiento de personas durante
              todo el día y fortaleciendo el conjunto.
            </p>
          </div>

        </div>

      </section>

      <section id="caracteristicas" className="features">

        <div className="card">
          <div className="icon">
            🎾
          </div>
          <h3>8</h3>

          <h4>Canchas</h4>

          <p>
            Pádel profesional de nivel competitivo.
          </p>

        </div>

        <div className="card">
          <div className="icon">
            🏋️
          </div>

          <h3>FIT</h3>
          <h4>Gimnasio</h4>

          <p>Equipamiento de Última generación.</p>
        </div>

        <div className="card">
          <div className="icon">
            ☕
          </div>
          <h3>1050m2</h3>
          <h4>Gastronomía</h4>
          <p>Cafetería y restaurante.</p>
        </div>

        <div className="card">
          <div className="icon">
            🚗
          </div>
          <h3>46</h3>
          <h4>Cocheras</h4>
          <p>Comodidad para visitantes.</p>
        </div>

        <div className="card">
          <div className="icon">
            📺
          </div>
          <h3>LED</h3>
          <h4>Publicidad</h4>

          <p>
            Espacios publicitarios para marcas y empresas.
          </p>
        </div>

      </section>


      <section className="cta">

        <h2>
          Una oportunidad para invertir
          en el futuro de Barracas.
        </h2>

        <button className="primary">
          Descargar presentación
        </button>

      </section>

      <footer id="contacto">

        © 2026 Estación Barracas

      </footer>

    </div>


  );

}

export default App;