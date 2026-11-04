// Capa de acceso al contenido. Las páginas solo llaman a estas funciones.
// Hoy leen los archivos de src/content; para pasar al CMS (Sanity) basta con reescribir este archivo
// y devolver la misma forma de datos con consultas GROQ, sin tocar las páginas ni los componentes.
import { getCollection, getEntry } from 'astro:content';

export const getAreas = async () => (await getCollection('areas')).sort((a, b) => a.data.orden - b.data.orden);
export const getArea = (id: string) => getEntry('areas', id);
export const getSituaciones = () => getCollection('situaciones');
export const getPlazos = () => getCollection('plazos');
export const getEquipo = () => getCollection('equipo');
export const getNotas = async () => (await getCollection('notas')).sort((a, b) => b.data.fecha.getTime() - a.data.fecha.getTime());
export const getPreguntas = async (tema?: string) => {
  const todas = await getCollection('preguntas');
  return tema ? todas.filter((p) => p.data.tema === tema) : todas;
};
