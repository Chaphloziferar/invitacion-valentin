import { useState } from "react";
import "./App.css";

function App() {
  const [accepted, setAccepted] = useState(false);
  const [noStyle, setNoStyle] = useState({});

  const moveNoButton = () => {
    const x = Math.random() * 200 - 100;
    const y = Math.random() * 200 - 100;

    setNoStyle({
      transform: `translate(${x}px, ${y}px)`
    });
  };

  return (
    <div className="page">
      <div className="card">
        {!accepted ? (
          <>
            <h1 className="title">Mi amor 🌙</h1>

            <p className="message">
              Desde la primera vez que te vi, he estado enamorado de ti,
              y sé que nunca te dejaré de amar pase lo que pase,
              porque eres el amor de mi vida y para mi siempre lo serás.
            </p>

            <div className="details">
              <p>🎬 Este 14 de febrero</p>
              <p>🕣 8:30 PM</p>
              <p>🍿 Ver Crepúsculo juntos</p>
            </div>

            <h2 className="question">
              ¿Aceptas ir al cine conmigo mi Laurita?
            </h2>

            <div className="buttons">
              <button className="yes" onClick={() => setAccepted(true)}>
                💖 Sí, quiero
              </button>

              <button
                className="no"
                onMouseEnter={moveNoButton}
                onClick={moveNoButton}
                style={noStyle}
              >
                No 😢
              </button>
            </div>
          </>
        ) : (
          <div className="success">
            <h2>✨Gracias por aceptar, mi corazón✨</h2>
            <p>
              Espero con ansias poder pasar esa noche de películas con vos mi Laurita 🌙❤️
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
