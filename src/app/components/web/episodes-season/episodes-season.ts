import {
  Component,
  computed,
  effect,
  inject,
  input,
  InputSignal,
  linkedSignal,
  signal,
  WritableSignal,
} from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap';
import { OnePieceService } from '../../../services/one-piece-service';

@Component({
  imports: [RouterLink, NgbPagination],
  selector: 'app-episodes-season',
  styleUrl: './episodes-season.css',
  templateUrl: './episodes-season.html',
})
export class EpisodesSeason {
  private readonly onePieceService: OnePieceService = inject(OnePieceService);
  seasonId: InputSignal<string> = input<string>('');
  currentPage: WritableSignal<number> = signal(1);

  resourceSeason = rxResource({
    params: () => ({ id: this.seasonId(), page: this.currentPage() }),
    stream: ({ params }) => this.onePieceService.getSeasonChaptersById(params.id, params.page),
  });

  readonly episodes = computed(() => this.resourceSeason.value()?.data ?? []);
  // total = computed(() => this.resourceSeason.value()?.total ?? 0);

  readonly total = linkedSignal<number | undefined, number>({
    source: () => this.resourceSeason.value()?.total,
    computation: (newTotal, previous) => newTotal ?? previous?.value ?? 0,
  });

  constructor() {
    effect(() => {
      console.log(this.resourceSeason);
      console.log(this.seasonId());
    });
  }

  changePage(event: number) {
    console.log(event);
    this.currentPage.set(event);
  }
}
