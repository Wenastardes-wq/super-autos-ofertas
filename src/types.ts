export interface Vehicle {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
  type: 'auto' | 'moto';
  specs: string[];
}

export interface Service {
  id: number;
  title: string;
  description: string;
  price: string;
}

export const AUTOS: Vehicle[] = [
  {
    id: 1,
    name: "Nissan Tsuru 2014",
    price: 85000,
    description: "Un clasico que nunca muere. Economico y aguantador. Color blanco taxi.",
    image: "https://picsum.photos/seed/tsuru/400/300",
    type: 'auto',
    specs: ["Motor 1.6", "Manual", "Sin aire acondicionado"]
  },
  {
    id: 2,
    name: "Toyota Corolla 2022",
    price: 450000,
    description: "Casi nuevo, huele a nuevo. Muy seguro y confiable.",
    image: "https://picsum.photos/seed/corolla/400/300",
    type: 'auto',
    specs: ["Automatico", "Pantalla touch", "Camara de reversa"]
  },
  {
    id: 3,
    name: "Ford Mustang GT 2020",
    price: 950000,
    description: "Para los que les gusta la velocidad. Motor V8 potente.",
    image: "https://picsum.photos/seed/mustang/400/300",
    type: 'auto',
    specs: ["V8 5.0L", "Piel", "Rines 19 pulgadas"]
  }
];

export const MOTOS: Vehicle[] = [
  {
    id: 4,
    name: "Italika FT150",
    price: 18000,
    description: "La de batalla. Ideal para el trabajo o repartir comida.",
    image: "https://picsum.photos/seed/italika/400/300",
    type: 'moto',
    specs: ["150cc", "Rendimiento 32km/l", "Freno de tambor"]
  },
  {
    id: 5,
    name: "Kawasaki Ninja 400",
    price: 145000,
    description: "Deportiva y rapida. Color verde llamativo.",
    image: "https://picsum.photos/seed/ninja/400/300",
    type: 'moto',
    specs: ["Bicilindrica", "ABS", "Tablero digital"]
  },
  {
    id: 6,
    name: "Harley Davidson Iron 883",
    price: 280000,
    description: "Estilo puro. Sonido inconfundible.",
    image: "https://picsum.photos/seed/harley/400/300",
    type: 'moto',
    specs: ["Motor Evolution", "Negro mate", "Asiento individual"]
  }
];

export const SERVICES: Service[] = [
  { id: 1, title: "Hojalatería y Pintura Automotriz", description: "Restauración completa de carrocería. Eliminamos abolladuras, raspones y daños por colisión con herramientas de precisión. Utilizamos pintura de poliuretano de alta calidad e igualación por computadora para un acabado impecable y duradero.", price: "Desde $2,000" },
  { id: 2, title: "Reparación y Ajuste de Motor", description: "Diagnóstico profundo y reparación integral. Solucionamos desde fugas y ruidos extraños hasta ajustes completos de motor (anillado y rectificación) para devolverle a tu vehículo su potencia máxima y eficiencia original.", price: "Cotización previa" },
  { id: 3, title: "Mantenimiento General Preventivo", description: "Servicio completo para alargar la vida de tu vehículo. Incluye cambio de aceite sintético, reemplazo de filtros, revisión profunda de frenos, rotación de llantas, verificación de niveles y escaneo por computadora.", price: "$1,200" }
];
