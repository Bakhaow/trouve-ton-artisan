import { avatarPlaceholder } from './placeholders';

/**
 * URL d’image artisan : gère les champs possibles et les chaînes vides.
 */
export function getArtisanImageSrc(artisan) {
  if (!artisan || typeof artisan !== 'object') return avatarPlaceholder;
  const raw =
    artisan.image ??
    artisan.photo ??
    artisan.avatar ??
    artisan.avatar_url ??
    artisan.photo_url ??
    '';
  const s = typeof raw === 'string' ? raw.trim() : '';
  return s || avatarPlaceholder;
}
