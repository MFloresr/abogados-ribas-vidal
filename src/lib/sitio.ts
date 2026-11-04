// Datos del despacho. En producción vendrían del CMS (un documento "Ajustes del sitio").
// Todo lo marcado como ejemplo o entre corchetes lo sustituye el cliente con sus datos reales.

export type Horario = { etiqueta: string; tramos: { abre: string; cierra: string }[] };

export const sitio = {
  nombre: 'Ribas & Vidal',
  eslogan: 'Despacho de abogados en Barcelona',
  descripcion:
    'Despacho de abogados en Barcelona: familia, laboral, vivienda, herencias, reclamaciones y extranjería. Primera consulta con presupuesto y calculadora de plazos.',
  url: 'https://www.ribasvidal.example',
  // Datos de ejemplo
  telefono: '+34934000000',
  telefonoVisible: '934 00 00 00',
  whatsapp: '34600000000',
  email: 'consultas@ribasvidal.example',
  direccion: { calle: 'Carrer de Mallorca, 270, 2.º 1.ª', cp: '08008', ciudad: 'Barcelona', provincia: 'Barcelona' },
  mapa: 'https://www.openstreetmap.org/search?query=Barcelona',
  endpointFormularios: import.meta.env.PUBLIC_FORM_ENDPOINT ?? '',
  cancelacionHoras: 24,
  primeraConsulta: 60, // euros, se descuentan si se encarga el asunto
  horarios: [
    { etiqueta: 'Lunes a jueves', tramos: [{ abre: '09:30', cierra: '14:00' }, { abre: '16:00', cierra: '19:30' }] },
    { etiqueta: 'Viernes', tramos: [{ abre: '09:30', cierra: '14:00' }] },
    { etiqueta: 'Sábados y domingos', tramos: [] },
  ] as Horario[],
  semana: {
    0: [],
    1: [['09:30', '14:00'], ['16:00', '19:30']],
    2: [['09:30', '14:00'], ['16:00', '19:30']],
    3: [['09:30', '14:00'], ['16:00', '19:30']],
    4: [['09:30', '14:00'], ['16:00', '19:30']],
    5: [['09:30', '14:00']],
    6: [],
  } as Record<number, string[][]>,
  responsableLegal: {
    razonSocial: '[Razón social del cliente]',
    nif: '[NIF]',
    registro: '[Colegio de la Abogacía de Barcelona, n.º de colegiado/a de cada letrado]',
    domicilio: 'Carrer de Mallorca, 270, 2.º 1.ª, 08008 Barcelona',
  },
};

export const menu = [
  { href: '/areas/', texto: 'Áreas' },
  { href: '/primera-consulta/', texto: 'Primera consulta' },
  { href: '/plazos/', texto: 'Plazos' },
  { href: '/honorarios/', texto: 'Honorarios' },
  { href: '/equipo/', texto: 'Equipo' },
  { href: '/notas/', texto: 'Notas' },
];
