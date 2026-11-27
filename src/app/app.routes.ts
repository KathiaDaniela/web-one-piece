import { Routes } from '@angular/router';
import { ErrorComponent } from './components/structures/error-component/error-component';
import { EpisodeDetail } from './components/web/episode-detail/episode-detail';
import { EpisodesSeason } from './components/web/episodes-season/episodes-season';
import { Inicio } from './components/web/inicio/inicio';
import { Seasons } from './components/web/seasons/seasons';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    component: Inicio,
  },
  {
    path: 'seasons',
    component: Seasons,
  },
  {
    path: 'season-episodes/:seasonId',
    component: EpisodesSeason
  },
  {
    path: 'episode-detail/:episodeNumber',
    component: EpisodeDetail
  },
  {
    path: '**',
    component: ErrorComponent
  }
];
