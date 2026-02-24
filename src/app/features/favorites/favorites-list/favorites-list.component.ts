import { Component, OnInit, inject } from '@angular/core';
import { AsyncPipe, DatePipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { firstValueFrom } from 'rxjs';
import { FavoriteOffer } from '../../../core/models';
import { selectAllFavorites, selectFavoritesLoading } from '../../../store/favorites/favorites.selectors';
import * as FavoritesActions from '../../../store/favorites/favorites.actions';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-favorites-list',
  standalone: true,
  imports: [AsyncPipe, DatePipe],
  templateUrl: './favorites-list.component.html',
  styleUrl: './favorites-list.component.css'
})
export class FavoritesListComponent implements OnInit {
  private readonly store = inject(Store);
  private readonly authService = inject(AuthService);

  readonly favorites$ = this.store.select(selectAllFavorites);
  readonly loading$ = this.store.select(selectFavoritesLoading);

  ngOnInit(): void {
    const user = this.authService.currentUser();
    if (user) {
      this.store.dispatch(FavoritesActions.loadFavorites({ userId: user.id }));
    }
  }

  removeFavorite(id: number): void {
    this.store.dispatch(FavoritesActions.removeFavorite({ id }));
  }

  async viewOffer(id: number): Promise<void> {
    const favorites = await firstValueFrom(this.favorites$);
    const favorite = favorites.find(f => f.id === id);

    if (favorite?.refs?.landing_page) {
      window.open(favorite.refs.landing_page, '_blank', 'noopener,noreferrer');
    }
  }
}
