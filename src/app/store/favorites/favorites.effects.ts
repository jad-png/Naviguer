import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { EMPTY, of } from 'rxjs';
import { map, mergeMap, catchError, tap } from 'rxjs/operators';
import { UserDataService } from '../../core/services/user-data.service';
import * as FavoritesActions from './favorites.actions';

@Injectable()
export class FavoritesEffects {

    constructor(
        private actions$: Actions,
        private userDataService: UserDataService
    ) { }

    loadFavorites$ = createEffect(() =>
        this.actions$.pipe(
            ofType(FavoritesActions.loadFavorites),
            mergeMap(({ userId }) =>
                this.userDataService.getFavorites(userId).pipe(
                    map((favorites) => FavoritesActions.loadFavoritesSuccess({ favorites })),
                    catchError((error) => of(FavoritesActions.loadFavoritesFailure({ error: error.message })))
                )
            )
        )
    );

    addFavorite$ = createEffect(() =>
        this.actions$.pipe(
            ofType(FavoritesActions.addFavorite),
            mergeMap(({ favorite }) =>
                this.userDataService.addFavorite(favorite).pipe(
                    map((newFavorite) => FavoritesActions.addFavoriteSuccess({ favorite: newFavorite })),
                    catchError((error) => of(FavoritesActions.addFavoriteFailure({ error: error.message })))
                )
            )
        )
    );

    removeFavorite$ = createEffect(() =>
        this.actions$.pipe(
            ofType(FavoritesActions.removeFavorite),
            mergeMap(({ id }) =>
                this.userDataService.removeFavorite(id).pipe(
                    map(() => FavoritesActions.removeFavoriteSuccess({ id })),
                    catchError((error) => of(FavoritesActions.removeFavoriteFailure({ error: error.message })))
                )
            )
        )
    );

}
