import React, { useState } from "react";
import "./App.css";

const TrafficLight = () => {
  // Estado para controlar cuál luz está encendida
  const [luzEncendida, setLuzEncendida] = useState(null);

  // Función para manejar el clic en una luz
  const handleLuzClick = (color) => {
    // Si la luz ya está encendida, la apagamos, sino la encendemos
    setLuzEncendida(luzEncendida === color ? null : color);
  };

  return (
    <div>
      <div id="barra"></div>
      <div id="semaforo">
        <div
          className={`luz roja ${luzEncendida === 'roja' ? 'encendida' : ''}`}
          onClick={() => handleLuzClick('roja')}
        ></div>
        <div
          className={`luz amarilla ${luzEncendida === 'amarilla' ? 'encendida' : ''}`}
          onClick={() => handleLuzClick('amarilla')}
        ></div>
        <div
          className={`luz verde ${luzEncendida === 'verde' ? 'encendida' : ''}`}
          onClick={() => handleLuzClick('verde')}
        ></div>
      </div>
    </div>
  );
};

export default TrafficLight;