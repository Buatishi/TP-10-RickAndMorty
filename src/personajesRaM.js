import { useEffect } from 'react';

function PersonajesRaM({ personajes, setPersonajes, onSeleccionar }) {
  useEffect(() => {
    fetch('https://rickandmortyapi.com/api/character')
      .then(response => response.json())
      .then(data => {
        setPersonajes(data.results);
      })
      .catch(error => {
        console.error('Error al obtener personajes:', error);
      });
  }, [setPersonajes]);

  return (
    <div>
      <h2>Lista de Personajes. Agreguen mas historia en las tempos ¡porfavor!</h2>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px'
      }}>
        {personajes.map(personaje => (
          <div
            key={personaje.id}
            onClick={() => onSeleccionar(personaje)}
            style={{
              border: '1px solid #ddd',
              padding: '15px',
              cursor: 'pointer',
              borderRadius: '8px'
            }}
          >
            <img
              src={personaje.image}
              alt={personaje.name}
              style={{ width: '100%', height: '200px', objectFit: 'cover' }}
            />
            <h3>{personaje.name}</h3>
            <p>{personaje.species} - {personaje.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PersonajesRaM;