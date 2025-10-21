import { useEffect, useState } from 'react'

function App() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/api/productos')
      .then(res => res.json())
      .then(data => setProductos(data))
      .catch(err => console.error("Error al obtener productos:", err));
  }, []);

  return (
    <div style={{ padding: '20px' }}>
      <h1>🛒 Tienda Online - Catálogo</h1>
      {productos.length === 0 ? (
        <p>No hay productos disponibles 😢</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {productos.map(producto => (
            <div key={producto.id} style={{ border: '1px solid #ddd', padding: '10px', borderRadius: '10px' }}>
              <h3>{producto.nombre}</h3>
              <p>{producto.descripcion}</p>
              <p><strong>${producto.precio}</strong></p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
