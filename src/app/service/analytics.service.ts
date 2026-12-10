import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { CookieConsentService } from './cookie-consent.service';

interface AnalyticsWindow extends Window {
  dataLayer?: unknown[];
}

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly isBrowser: boolean;

  constructor(
    @Inject(PLATFORM_ID) platformId: object,
    private readonly cookieConsent: CookieConsentService
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
  }

  trackPageView(pageTitle: string, pagePath: string): void {
    this.pushEvent('virtual_page_view', {
      page_title: pageTitle,
      page_location: pagePath,
      page_referrer: this.isBrowser ? document.referrer : ''
    });
  }

  trackEvent(eventName: string, parameters: Record<string, string | number | boolean> = {}): void {
    this.pushEvent(eventName, parameters);
  }

  private pushEvent(eventName: string, parameters: Record<string, string | number | boolean>): void {
    if (!this.isBrowser || this.cookieConsent.consent() !== 'accepted') return;

    const browserWindow = window as AnalyticsWindow;
    const dataLayer = browserWindow.dataLayer ?? [];
    dataLayer.push({ event: eventName, ...parameters });
    browserWindow.dataLayer = dataLayer;
  }
}
