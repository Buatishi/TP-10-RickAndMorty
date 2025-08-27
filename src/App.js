import { useState } from 'react';
import PersonajesRaM from './personajesRaM';
import CaracteristicasRaM from './caracteristicasRaM';
import './App.css';

function App() {
  const [personajes, setPersonajes] = useState([]);
  const [personajeSeleccionado, setPersonajeSeleccionado] = useState(null);

  const seleccionarPersonaje = (personaje) => {
    setPersonajeSeleccionado(personaje);
  };

  const volverALista = () => {
    setPersonajeSeleccionado(null);
  };

  return (
    <div>
      <h1>Personajes de Rick and Morty. Top series!</h1>
      
      {personajeSeleccionado ? (
        <CaracteristicasRaM
          personaje={personajeSeleccionado} 
          onVolver={volverALista} 
        />
      ) : (
        <PersonajesRaM
          personajes={personajes} 
          setPersonajes={setPersonajes}
          onSeleccionar={seleccionarPersonaje} 
        />
      )}
    </div>
  );
}

export default App;