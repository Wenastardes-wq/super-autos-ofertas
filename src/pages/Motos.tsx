import { Link } from 'react-router-dom';
import { MOTOS } from '../types';

export default function Motos() {
  return (
    <div style={{ backgroundColor: '#ff0000', padding: '20px' }}>
      <h1 style={{ color: 'yellow', fontSize: '80px', textAlign: 'center', fontFamily: 'var(--font-ugly2)' }}>
        MOTOS CHIDAS
      </h1>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '10px' }}>
        {MOTOS.map(m => (
          <div key={m.id} style={{ 
            border: '5px solid lime', 
            padding: '5px', 
            backgroundColor: 'white',
            textAlign: 'center'
          }}>
            <h3 style={{ fontSize: '12px' }}>{m.name}</h3>
            <img src={m.image} style={{ width: '100%', height: '300px', objectFit: 'cover' }} alt="moto" />
            <p style={{ color: 'blue', fontWeight: 'bold' }}>COSTO: ${m.price}</p>
            <Link to={`/motos/${m.id}`} style={{ background: 'red', color: 'white', padding: '20px', display: 'block' }}>
              VER MOTO
            </Link>
          </div>
        ))}
      </div>
      <div style={{ backgroundColor: 'black', color: 'white', padding: '50px', marginTop: '20px' }}>
        <h2>AVISO IMPORTANTE</h2>
        <p>Usa casco o te multan. Nosotros no vendemos cascos.</p>
      </div>
    </div>
  );
}
