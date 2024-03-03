import {AfterContentChecked, Component, OnDestroy, OnInit} from '@angular/core';
import {Router, RouterModule} from "@angular/router";
import {RoutePaths} from "../../app.routes";
import {Subject, takeUntil} from "rxjs";


@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [RouterModule],
  styleUrl: 'not-found-page.component.scss',
  template: `<div class="page-container">
    <div class="lds-hourglass"></div>
</div>`,
})
export class NotFoundPageComponent implements OnDestroy {
  private destroy$ = new Subject<void>();
  constructor(router: Router) {
    setTimeout(() => {
      this.destroy$.pipe(
          takeUntil(this.destroy$)
      ).subscribe(() => {
        router.navigateByUrl(RoutePaths.joinRoom);
      });
    }, 5000)
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}