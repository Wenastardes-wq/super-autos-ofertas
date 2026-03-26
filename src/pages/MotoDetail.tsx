import { useParams, Link } from 'react-router-dom';
import { MOTOS } from '../types';

export default function MotoDetail() {
  const { id } = useParams();
  const moto = MOTOS.find(m => m.id === Number(id));

  if (!moto) return <div style={{ background: 'black', color: 'white', height: '100vh' }}>ERROR 404 MOTO NO ENCONTRADA</div>;

  return (
    <div style={{ backgroundColor: 'orange', padding: '100px', fontFamily: 'var(--font-ugly3)' }}>
      <div style={{ border: '10px double blue', padding: '20px', background: 'white' }}>
        <h1 style={{ fontSize: '40px', color: 'red' }}>{moto.name}</h1>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <img src={moto.image} style={{ width: '300px', height: '600px' }} alt="moto estirada" />
          <div style={{ padding: '20px' }}>
            <h3>LO QUE TIENE:</h3>
            <ul>
              {moto.specs.map((s, i) => <li key={i}>{s}</li>)}
            </ul>
            <p style={{ fontSize: '50px' }}>PRECIO: ${moto.price}</p>
            <p>{moto.description}</p>
            <button style={{ fontSize: '50px', background: 'lime', border: '10px solid black' }} onClick={() => alert('Llamanos!')}>
              LA QUIERO YA!
            </button>
          </div>
        </div>
      </div>
      <Link to="/motos" style={{ fontSize: '30px', marginTop: '20px', display: 'block' }}>REGRESAR AL CATALOGO</Link>
    </div>
  );
}
