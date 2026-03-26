import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Productos from './pages/Productos';
import AutoDetail from './pages/AutoDetail';
import MotoDetail from './pages/MotoDetail';
import Servicios from './pages/Servicios';
import Agendar from './pages/Agendar';
import Nosotros from './pages/Nosotros';
import Testimonios from './pages/Testimonios';
import Blog from './pages/Blog';
import Contacto from './pages/Contacto';
import FAQ from './pages/FAQ';

export default function App() {
  return (
    <Router>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/productos" element={<Productos />} />
            <Route path="/autos/:id" element={<AutoDetail />} />
            <Route path="/motos/:id" element={<MotoDetail />} />
            <Route path="/servicios" element={<Servicios />} />
            <Route path="/agendar" element={<Agendar />} />
            <Route path="/nosotros" element={<Nosotros />} />
            <Route path="/testimonios" element={<Testimonios />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="/faq" element={<FAQ />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
