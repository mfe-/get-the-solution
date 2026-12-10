import { Component, OnInit, TemplateRef, Inject, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AnalyticsService } from '../service/analytics.service';

@Component({
    imports: [RouterLink],
    standalone: true,
    selector: 'my-header',
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './header.component.html'
})
export class HeaderComponent {

    constructor() {

    };
    title = 'get-the-solution';

    readonly analytics = inject(AnalyticsService);

    trackNavigation(destination: string): void {
        this.analytics.trackEvent('navigation_click', { destination });
    }
}
