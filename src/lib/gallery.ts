import type { Album, AlbumPhoto, Season } from '@/types';

export const SEASON_META: Record<Season, { label: string; className: string }> = {
  'amor-amistad': { label: 'Amor y Amistad', className: 'season-amor' },
  'dia-de-muertos': { label: 'Día de Muertos', className: 'season-muertos' },
  navidad: { label: 'Navidad', className: 'season-navidad' },
  otro: { label: 'Otro evento', className: 'season-otro' },
};

const MONTHS_ES = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

/**
 * Formatea una fecha ISO (`YYYY-MM-DD`) en español ("1 de noviembre de 2026")
 * sin depender de la zona horaria del navegador o del servidor.
 */
export function formatDate(date?: string, fallbackYear?: number): string {
  if (date) {
    const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(date.trim());
    if (match) {
      const year = Number(match[1]);
      const monthIdx = Number(match[2]) - 1;
      const day = Number(match[3]);
      if (monthIdx >= 0 && monthIdx < 12 && day >= 1 && day <= 31) {
        return `${day} de ${MONTHS_ES[monthIdx]} de ${year}`;
      }
    }
  }
  return fallbackYear ? String(fallbackYear) : '';
}

/**
 * Agrega `?w={w}&auto=format` únicamente a URLs alojadas en `cdn.sanity.io`.
 * Cualquier otra URL se devuelve sin cambios.
 */
export function cdnImg(url: string | undefined, w: number): string | undefined {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== 'cdn.sanity.io') return url;
    parsed.searchParams.set('w', String(w));
    parsed.searchParams.set('auto', 'format');
    return parsed.toString();
  } catch {
    return url;
  }
}

export interface HighlightItem {
  key: string;
  albumIndex: number;
  photoIndex: number;
  album: Album;
  photo: AlbumPhoto;
}

/**
 * Toma fotos de los álbumes más recientes en rondas (una por álbum en cada vuelta)
 * hasta completar `limit` fotos destacadas.
 */
export function pickHighlights(albums: Album[], limit: number): HighlightItem[] {
  const result: HighlightItem[] = [];
  if (albums.length === 0 || limit <= 0) return result;

  let round = 0;
  while (result.length < limit) {
    let addedInRound = false;
    for (let albumIndex = 0; albumIndex < albums.length; albumIndex++) {
      if (result.length >= limit) break;
      const album = albums[albumIndex];
      const photo = album.photos[round];
      if (!photo) continue;
      result.push({
        key: `${album._id}-${photo._key ?? round}`,
        albumIndex,
        photoIndex: round,
        album,
        photo,
      });
      addedInRound = true;
    }
    if (!addedInRound) break;
    round += 1;
  }

  return result;
}
