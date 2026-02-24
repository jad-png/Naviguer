import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
export const routes: Routes = [
    {
        path: '',
        redirectTo: '/jobs',
        pathMatch: 'full',
        data: { title: 'JobFinder - Home' }
    },
    {
        path: 'login',
        loadComponent: () =>
            import('./features/auth/login/login.component').then(
                m => m.LoginComponent
            ),
        data: { title: 'JobFinder - Login' }
    },
    {
        path: 'register',
        loadComponent: () =>
            import('./features/auth/register/register.component').then(
                m => m.RegisterComponent
            ),
        data: { title: 'JobFinder - Register' }
    },
    {
        path: 'jobs',
        loadComponent: () =>
            import('./features/jobs/job-search/job-search.component').then(
                m => m.JobSearchComponent
            ),
        data: { title: 'JobFinder - Search Jobs' }
    },
    {
        path: 'favorites',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./features/favorites/favorites-list/favorites-list.component').then(
                m => m.FavoritesListComponent
            ),
        data: { title: 'JobFinder - Favorites' }
    },
    {
        path: 'applications',
        canActivate: [authGuard],
        loadComponent: () =>
            import('./features/applications/application-list/application-list.component').then(
                m => m.ApplicationListComponent
            ),
        data: { title: 'JobFinder - Applications' }
    },
    {
        path: '**',
        redirectTo: '/jobs'
    }
];
