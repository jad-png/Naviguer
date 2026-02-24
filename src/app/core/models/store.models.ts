import { FavoriteOffer } from './job.models';
export interface FavoritesState {
    favorites: FavoriteOffer[];
    loading: boolean;
    error: string | null;
}
