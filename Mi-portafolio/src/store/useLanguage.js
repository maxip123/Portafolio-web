import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const LANGUAGES = ['es', 'en'];

/* Idioma de la página. Arranca en español y recuerda la elección del visitante en este navegador. */
const useLanguage = create(
  persist(
    (set) => ({
      lang: 'es',
      setLang: (lang) => set({ lang: LANGUAGES.includes(lang) ? lang : 'es' }),
    }),
    { name: 'portafolio-idioma' },
  ),
);

export default useLanguage;
