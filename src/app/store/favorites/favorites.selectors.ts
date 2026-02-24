import { createFeatureSelector, createSelector } from '@ngrx/store';
import { FavoritesState } from '../../core/models';

export const selectFavoritesState = createFeatureSelector<FavoritesState>('favorites');

export const selectAllFavorites = createSelector(
    selectFavoritesState,
    (state) => state.favorites
);

export const selectFavoritesLoading = createSelector(
    selectFavoritesState,
    (state) => state.loading
);

export const selectFavoritesError = createSelector(
    selectFavoritesState,
    (state) => state.error
);
