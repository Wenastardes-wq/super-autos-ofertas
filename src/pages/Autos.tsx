import { Link } from 'react-router-dom';
import { AUTOS } from '../types';

export default function Autos() {
  return (
    <div style={{ backgroundColor: '#00ff00', minHeight: '100vh', padding: '50px' }}>
      <h1 style={{ fontSize: '60px', color: 'white', textShadow: '5px 5px black', fontFamily: 'var(--font-ugly2)' }}>
        CATALOGO DE NAVES (CARROS)
      </h1>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '50px' }}>
        {AUTOS.map(a => (
          <div key={a.id} style={{ 
            width: '300px', 
            background: 'white', 
            border: '15px groove gray',
            padding: '20px',
            transform: `rotate(${Math.random() * 10 - 5}deg)`
          }}>
            <h2 style={{ color: 'blue', textDecoration: 'underline' }}>{a.name}</h2>
            <img src={a.image} className="img-estirada" alt="car" />
            <p style={{ fontSize: '30px', color: 'red' }}>PRECIO: ${a.price}</p>
            <p style={{ fontFamily: 'var(--font-ugly3)' }}>{a.description}</p>
            <Link to={`/autos/${a.id}`} style={{ 
              display: 'block', 
              padding: '10px', 
              background: 'yellow', 
              textAlign: 'center',
              border: '2px solid black',
              fontWeight: 'bold'
            }}>
              CLICK PARA COMPRAR ESTE CARRO
            </Link>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '100px', border: '10px solid red', padding: '20px' }}>
        <h3>FILTROS (PROXIMAMENTE)</h3>
        <p>Ahorita no sirven los filtros, buscale bien arriba.</p>
      </div>
    </div>
  );
}
