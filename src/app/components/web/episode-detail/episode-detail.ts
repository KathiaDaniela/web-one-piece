import { Component, computed, inject, input, InputSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { OnePieceService } from '../../../services/one-piece-service';

@Component({
  imports: [],
  selector: 'app-episode-detail',
  styleUrl: './episode-detail.css',
  templateUrl: './episode-detail.html',
})
export class EpisodeDetail {
  private readonly onePieceService: OnePieceService = inject(OnePieceService);
  episodeNumber: InputSignal<number> = input<number>(1);

  resourceEpisode = rxResource({
    params: () => ({ number: this.episodeNumber() }),
    stream: ({ params }) => this.onePieceService.getEpisodeByNumber(params.number),
  });

  episode = computed(() =>
    this.resourceEpisode.value()?.data[0]
  );
}
