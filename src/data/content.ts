/**
 * content.ts — datos mock Médica Austral
 * Extraídos de mock-content.json. Tipados para uso en componentes.
 */

export const clinica = {
  nombre: 'Médica Austral',
  tagline: 'Diagnóstico claro. Atención real.',
  descripcion:
    'Centro médico integral con más de 15 años en San Rafael. Combinamos la calidez de la atención personalizada con tecnología de diagnóstico de vanguardia.',
  direccion: 'Avenida Constitución 1480, San Rafael, Mendoza',
  telefono: '+54 260 447-8800',
  whatsapp: '+54 260 447-8800',
  email: 'turnos@medicaaustral.com.ar',
  horario: 'Lunes a viernes 8:00 – 20:00 · Sábados 8:00 – 13:00',
  instagram: '@medicaaustral',
}

export interface Especialidad {
  id: string
  nombre: string
  descripcion: string
  icono: string
  tagColor: 'process' | 'transform' | 'result'
  duracionMin: number
}

export const especialidades: Especialidad[] = [
  {
    id: 'clinica-medica',
    nombre: 'Clínica Médica',
    descripcion: 'Atención general del adulto, controles anuales, manejo de enfermedades crónicas y derivaciones.',
    icono: 'stethoscope',
    tagColor: 'process',
    duracionMin: 30,
  },
  {
    id: 'cardiologia',
    nombre: 'Cardiología',
    descripcion: 'Electrocardiograma, ecocardiograma, Holter y evaluación de riesgo cardiovascular.',
    icono: 'heart-pulse',
    tagColor: 'transform',
    duracionMin: 40,
  },
  {
    id: 'ginecologia',
    nombre: 'Ginecología y Obstetricia',
    descripcion: 'Control ginecológico anual, embarazo de bajo riesgo, ecografías obstétricas y PAP.',
    icono: 'baby',
    tagColor: 'process',
    duracionMin: 30,
  },
  {
    id: 'traumatologia',
    nombre: 'Traumatología y Ortopedia',
    descripcion: 'Lesiones deportivas, fracturas, patología de columna y rehabilitación articular.',
    icono: 'bone',
    tagColor: 'process',
    duracionMin: 30,
  },
  {
    id: 'pediatria',
    nombre: 'Pediatría',
    descripcion: 'Controles de crecimiento, vacunación, enfermedades frecuentes y seguimiento del desarrollo.',
    icono: 'shield-check',
    tagColor: 'transform',
    duracionMin: 25,
  },
  {
    id: 'dermatologia',
    nombre: 'Dermatología',
    descripcion: 'Diagnóstico y tratamiento de afecciones cutáneas, lesiones pigmentadas y dermatología estética básica.',
    icono: 'scan-face',
    tagColor: 'process',
    duracionMin: 30,
  },
  {
    id: 'nutricion',
    nombre: 'Nutrición Clínica',
    descripcion: 'Planes alimentarios personalizados, manejo de obesidad, diabetes y trastornos metabólicos.',
    icono: 'salad',
    tagColor: 'result',
    duracionMin: 45,
  },
  {
    id: 'laboratorio',
    nombre: 'Laboratorio & Diagnóstico',
    descripcion: 'Análisis clínicos completos, resultados en 24 h. Ecografía general, Doppler y radiología digital.',
    icono: 'flask-conical',
    tagColor: 'transform',
    duracionMin: 15,
  },
]

export interface Doctor {
  id: string
  nombre: string
  especialidad: string
  especialidadId: string
  matricula: string
  descripcion: string
  anosExperiencia: number
  atiende: string[]
  fotoSlot: string
}

export const equipo: Doctor[] = [
  {
    id: 'doc-1',
    nombre: 'Dra. Valentina Ríos',
    especialidad: 'Clínica Médica',
    especialidadId: 'clinica-medica',
    matricula: 'MN 48.312',
    descripcion: 'Médica clínica con formación en medicina interna. Atención integral del adulto con foco en enfermedades crónicas y prevención.',
    anosExperiencia: 12,
    atiende: ['Lunes', 'Miércoles', 'Viernes'],
    fotoSlot: 'doc-1',
  },
  {
    id: 'doc-2',
    nombre: 'Dr. Martín Albornoz',
    especialidad: 'Cardiología',
    especialidadId: 'cardiologia',
    matricula: 'MN 52.870',
    descripcion: 'Cardiólogo clínico e intervencionista. Especializado en insuficiencia cardíaca, arritmias y prevención cardiovascular.',
    anosExperiencia: 18,
    atiende: ['Martes', 'Jueves'],
    fotoSlot: 'doc-2',
  },
  {
    id: 'doc-3',
    nombre: 'Dra. Camila Peralta',
    especialidad: 'Ginecología y Obstetricia',
    especialidadId: 'ginecologia',
    matricula: 'MN 61.445',
    descripcion: 'Obstetra y ginecóloga con subespecialidad en seguimiento de embarazo de alto riesgo y salud reproductiva.',
    anosExperiencia: 9,
    atiende: ['Lunes', 'Miércoles', 'Viernes'],
    fotoSlot: 'doc-3',
  },
  {
    id: 'doc-4',
    nombre: 'Dr. Ignacio Ferreira',
    especialidad: 'Traumatología y Ortopedia',
    especialidadId: 'traumatologia',
    matricula: 'MN 44.901',
    descripcion: 'Traumatólogo ortopédico con entrenamiento en artroscopía y medicina deportiva. Referente en lesiones de rodilla y hombro.',
    anosExperiencia: 15,
    atiende: ['Martes', 'Jueves', 'Sábados'],
    fotoSlot: 'doc-4',
  },
  {
    id: 'doc-5',
    nombre: 'Dra. Luciana Tejada',
    especialidad: 'Pediatría',
    especialidadId: 'pediatria',
    matricula: 'MN 57.223',
    descripcion: 'Pediatra con formación en neonatología. Atención de niños desde el nacimiento hasta los 16 años, con énfasis en desarrollo y vacunación.',
    anosExperiencia: 11,
    atiende: ['Lunes', 'Martes', 'Jueves'],
    fotoSlot: 'doc-5',
  },
  {
    id: 'doc-6',
    nombre: 'Dr. Sebastián Morán',
    especialidad: 'Dermatología',
    especialidadId: 'dermatologia',
    matricula: 'MN 63.780',
    descripcion: 'Dermatólogo clínico con formación en dermatoscopía digital. Diagnóstico de lesiones pigmentadas y manejo de patología crónica cutánea.',
    anosExperiencia: 7,
    atiende: ['Miércoles', 'Viernes'],
    fotoSlot: 'doc-6',
  },
]

export const obrasSociales = [
  { id: 'osde', nombre: 'OSDE' },
  { id: 'swiss-medical', nombre: 'Swiss Medical' },
  { id: 'galeno', nombre: 'Galeno' },
  { id: 'ospra', nombre: 'OSPRA' },
  { id: 'ospecom', nombre: 'OSPECOM' },
  { id: 'ioma', nombre: 'IOMA' },
  { id: 'sancor-salud', nombre: 'Sancor Salud' },
  { id: 'medife', nombre: 'Medifé' },
  { id: 'pami', nombre: 'PAMI' },
  { id: 'particular', nombre: 'Particular' },
]

export const statsConfianza = [
  { valor: '15+', label: 'años en San Rafael' },
  { valor: '8', label: 'especialidades' },
  { valor: '98%', label: 'pacientes satisfechos' },
  { valor: '24h', label: 'resultados de lab' },
]

export const horariosSlots = {
  manana: ['08:00', '08:30', '09:00', '09:30', '10:00', '10:30', '11:00', '11:30'],
  tarde:  ['14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30', '18:00', '18:30'],
}
