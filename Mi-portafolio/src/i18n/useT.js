import useLanguage from '../store/useLanguage';
import { ui } from './ui';

/* Devuelve los textos de la interfaz en el idioma actual y `tr`, que elige la versión
   de un texto de datos escrito como { es, en } (o lo devuelve tal cual si no se traduce). */
export default function useT() {
  const lang = useLanguage((s) => s.lang);
  const tr = (value) => (value && typeof value === 'object' && 'es' in value ? value[lang] : value);
  return { t: ui[lang], tr, lang };
}
