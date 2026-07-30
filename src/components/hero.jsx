import heroImage from "../assets/hero.jpg";

function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(8,12,20,.35), rgba(8,12,20,.60)),url(${heroImage})`,

      }}
    >

      <div className="hero-content">

        <span className="tag">
          Oportunidad de inversión
        </span>

        <h1>
          Invertí en el futuros
          <br />
          de Barracas
        </h1>

        <p>
          Un desarrollo que integra deporte, gastronomía, comercio y publicidad
          en un único complejo, diseñado para generar múltiples fuentes de ingresos.
        </p>

        <div className="heroIndicators">

          <div className="indicator">
            <strong>5</strong>
            <span>UNIDADES DE NEGOCIO</span>
          </div>

          <div className="divider"></div>

          <div className="indicator">
            <strong>3</strong>
            <span>ESCENARIOS FINANCIEROS CONTEMPLADOS</span>
          </div>

          <div className="divider"></div>

              

          <div className="indicator">
            <strong>≈3 AÑOS</strong>
            <span>RECUPERACIÓN ESTIMADA*</span>
          </div>

        </div>

        <p className="heroNote">
          *Escenario esperado del plan financiero.
        </p>


      </div>

    </section>
  );
}

export default Hero;