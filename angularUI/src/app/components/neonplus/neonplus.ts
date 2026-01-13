import { Component } from '@angular/core';
import { ActivatedRoute, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
@Component({
  selector: 'app-neonplus',
  standalone: false,
  templateUrl: './neonplus.html',
  styleUrl: './neonplus.scss',
})
export class Neonplus {
  showHeader = true;

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute
  ) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {

        let route = this.activatedRoute;

        // :key: Always go to the deepest active child
        while (route.firstChild) {
          route = route.firstChild;
        }

        this.showHeader = !route.snapshot.data['hideHeader'];
      });
  }

}
