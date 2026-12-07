import type { Album } from '@/types';

/**
 * Álbumes de respaldo local para modo offline / sin variables de Sanity.
 * Cuando Sanity responde en producción sin álbumes publicados (`[]`),
 * este respaldo NO se usa y la sección Eventos se oculta automáticamente.
 */
export const fallbackAlbums: Album[] = [
  {
    _id: 'fallback-navidad-2026',
    title: 'Posada navideña en la alberca',
    season: 'navidad',
    year: 2026,
    date: '2026-12-14',
    description:
      'Juegos acuáticos en familia, relevos con gorros navideños y convivencia al terminar la clase.',
    photos: [
      { _key: 'nav-1', alt: 'Relevos navideños en el carril principal' },
      { _key: 'nav-2', alt: 'Grupo de preescolares jugando con pelotas' },
      { _key: 'nav-3', alt: 'Foto grupal con familias en la posada' },
      { _key: 'nav-4', alt: 'Instructores entregando reconocimientos' },
    ],
  },
  {
    _id: 'fallback-muertos-2026',
    title: 'Alberca de Día de Muertos',
    season: 'dia-de-muertos',
    year: 2026,
    date: '2026-11-01',
    description:
      'Una tarde llena de color con dinámicas temáticas para niños y exhibición de estilos.',
    photos: [
      { _key: 'mue-1', alt: 'Decoración de cempasúchil en la entrada del club' },
      { _key: 'mue-2', alt: 'Reto de flotación para niños de 6 a 10 años' },
      { _key: 'mue-3', alt: 'Clase temática de AquaBienestar' },
    ],
  },
  {
    _id: 'fallback-amor-2026',
    title: 'Mañana de Amor y Amistad',
    season: 'amor-amistad',
    year: 2026,
    date: '2026-02-14',
    description:
      'Clases en pareja, actividades entre hermanos y fotos del recuerdo en nuestra alberca.',
    photos: [
      { _key: 'amo-1', alt: 'Actividades en equipo en la alberca' },
      { _key: 'amo-2', alt: 'Dinámica de relevos de amistad' },
      { _key: 'amo-3', alt: 'Sonrisas al salir del agua' },
    ],
  },
  {
    _id: 'fallback-verano-2025',
    title: 'Festival acuático de verano',
    season: 'otro',
    year: 2025,
    date: '2025-07-19',
    description:
      'Muestra de avances de mitad de año con familias y alumnos de todos los niveles.',
    photos: [
      { _key: 'ver-1', alt: 'Demostración de estilo crol y dorso' },
      { _key: 'ver-2', alt: 'Entrega de diplomas de avance' },
      { _key: 'ver-3', alt: 'Convivencia familiar en el área de espera' },
    ],
  },
];
