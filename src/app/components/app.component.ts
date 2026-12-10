import { Component, Inject, ChangeDetectionStrategy } from '@angular/core';
import { FooterComponent } from './footer.component';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from './header.component';
import { StickHeaderDirective } from '../stick-header.directive';
import { Title } from '@angular/platform-browser';
import { CookieBannerComponent } from './cookie-banner.component';
import { AnalyticsService } from '../service/analytics.service';

@Component({
    selector: 'app-root',
    standalone: true,
    templateUrl: './app.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [
        HeaderComponent,
        RouterOutlet,
        FooterComponent,
        StickHeaderDirective,
        CookieBannerComponent
    ]
})
export class AppComponent {
  constructor(@Inject(Router) private router: Router, @Inject(Title) private titleService: Title, private analytics: AnalyticsService) {
    //set default page title using the url
    this.router.events.subscribe((ev) => {
      if (ev instanceof NavigationEnd) { /* Your code goes here on every router change */
        if (ev.url.indexOf("blog") == -1)
          this.titleService.setTitle("get-the-solution.net" + " - " + ev.url.replace("/", ""));

        this.analytics.trackPageView(this.titleService.getTitle(), ev.urlAfterRedirects);
      }
    });
  }
}
