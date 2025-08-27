function CaracteristicasRaM({ personaje, onVolver }) {
  return (
    <div>
      <button onClick={onVolver}>Volver a la Lista</button>
      
      <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }}>
        <img
          src={personaje.image}
          alt={personaje.name}
          style={{ width: '200px', height: '200px' }}
        />
        
        <h2>{personaje.name}</h2>
        
        <div>
          <p><strong>Estado:</strong> {personaje.status}</p>
          <p><strong>Especie:</strong> {personaje.species}</p>
          <p><strong>Tipo:</strong> {personaje.type || 'No especificado'}</p>
          <p><strong>Género:</strong> {personaje.gender}</p>
          <p><strong>Origen:</strong> {personaje.origin.name}</p>
          <p><strong>Ubicación:</strong> {personaje.location.name}</p>
          <p><strong>Episodios:</strong> {personaje.episode.length}</p>
        </div>
      </div>
    </div>
  );
}

export default CaracteristicasRaM;