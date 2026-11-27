import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const stops = ['Terminal Central', 'Praça da Estação', 'Parque Municipal'];
const lines = [
  { number: '101', name: 'Circular Centro', route: 'Terminal Central → Parque Municipal' },
  { number: '204', name: 'Estação Norte', route: 'Praça da Estação → Terminal Norte' },
];

function App() {
  return (
    <main className="page">
      <header className="intro">
        <img src="/logo.svg" alt="Logotipo de ônibus do BusTracker" width="64" height="64" />
        <h1>BusTracker</h1>
        <p className="tagline">Seu transporte, sempre no caminho certo.</p>
        <p className="description">
          Acompanhe os trajetos do transporte público urbano, da saída do terminal até a última parada.
        </p>
      </header>

      <section className="route" aria-labelledby="route-title">
        <div className="section-heading">
          <h2 id="route-title">Trajeto demonstrativo</h2>
          <span className="route-number">101</span>
        </div>
        <ol className="stops">
          {stops.map((stop) => <li key={stop}>{stop}</li>)}
        </ol>
      </section>

      <section className="lines" aria-labelledby="lines-title">
        <h2 id="lines-title">Linhas demonstrativas</h2>
        <ul>
          {lines.map(({ number, name, route }) => (
            <li key={number}>
              <span className="line-number">{number}</span>
              <div><strong>{name}</strong><p>{route}</p></div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
