import { Injectable } from '@angular/core';
import { NEVER, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GameService {
  public players: string[] = [];

}
