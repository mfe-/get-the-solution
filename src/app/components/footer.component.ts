import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { ThemeSwitcherComponent } from './theme-switcher.component';
import { RouterLink } from '@angular/router';
import { CookieConsentService } from '../service/cookie-consent.service';
import { AnalyticsService } from '../service/analytics.service';

@Component({
    selector: 'app-footer',
    standalone: true,
    templateUrl: './footer.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [RouterLink, ThemeSwitcherComponent]
})
export class FooterComponent {
    readonly cookieConsent = inject(CookieConsentService);
    readonly analytics = inject(AnalyticsService);

    openCookiePreferences(): void {
        this.analytics.trackEvent('cookie_preferences_opened');
        this.cookieConsent.openPreferences();
    }
}
