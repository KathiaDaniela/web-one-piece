import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { catchError, Observable, of } from 'rxjs';
import { ApiResponseChapterBySeason, Season } from '../common/models/one-piece-model';
import { environment } from '../environment/environment';

@Service()
export class OnePieceService {
  private readonly http = inject(HttpClient);

  getSeasons(): Observable<Season[]> {
    return this.http.get<Season[]>(environment.URLBase + '/seasons').pipe(
      catchError(error => {
        console.error(error);
        return of([]);
      }),
    );
  }

  getSeasonChaptersById(id: string, page: number): Observable<ApiResponseChapterBySeason | null>{
    return this.http.get<ApiResponseChapterBySeason>(
      environment.URLBase + '/season/' + id + '/?page=' + page,
    ).pipe(
      catchError(err  => {
      console.error(err);
      return of(null);
    })
  )
  }

  getEpisodeByNumber(number: number): Observable<ApiResponseChapterBySeason | null>{
    return this.http.get<ApiResponseChapterBySeason>(
      environment.URLBase + '/number/' + number
    ).pipe(
      catchError(err => {
      console.error(err);
      return of(null);
    })
  )
  }
}
