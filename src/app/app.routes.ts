import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/characters/characters.component').then((m) => m.CharactersComponent),
  },
  {
    path: 'personajes/:id',
    loadComponent: () =>
      import('./pages/character-detail/character-detail.component').then(
        (m) => m.CharacterDetailComponent
      ),
  },
  {
    path: 'resultados',
    loadComponent: () =>
      import('./pages/results/results.component').then((m) => m.ResultsComponent),
  },
  {
    path: 'estadisticas',
    loadComponent: () => import('./pages/stats/stats.component').then((m) => m.StatsComponent),
  },
  { path: '**', redirectTo: '' },
];