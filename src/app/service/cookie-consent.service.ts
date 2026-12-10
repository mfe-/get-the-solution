import { Inject, Injectable, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type CookieConsent = 'accepted' | 'rejected' | null;

const CONSENT_STORAGE_KEY = 'get-the-solution-cookie-consent-v1';
const GOOGLE_TAG_MANAGER_ID = 'GTM-NTKD462';

@Injectable({ providedIn: 'root' })
export class CookieConsentService {
  private readonly isBrowser: boolean;
  private readonly consentState = signal<CookieConsent>(null);
  readonly consent = this.consentState.asReadonly();

  constructor(@Inject(PLATFORM_ID) platformId: object) {
    this.isBrowser = isPlatformBrowser(platformId);
    if (!this.isBrowser) return;

    this.updateConsentMode('denied');

    const storedConsent = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (storedConsent === 'accepted' || storedConsent === 'rejected') {
      this.consentState.set(storedConsent);
      if (storedConsent === 'accepted') {
        this.updateConsentMode('granted');
        this.loadGoogleTagManager();
      }
    }
  }

  acceptAnalytics(): void {
    this.saveConsent('accepted');
    this.updateConsentMode('granted');
    this.loadGoogleTagManager();
    this.pushConsentEvent('analytics_consent_accepted');
  }

  rejectAnalytics(): void {
    this.saveConsent('rejected');
    this.updateConsentMode('denied');
    this.pushConsentEvent('analytics_consent_rejected');
  }

  openPreferences(): void {
    if (this.isBrowser) this.consentState.set(null);
  }

  private saveConsent(consent: Exclude<CookieConsent, null>): void {
    this.consentState.set(consent);
    if (this.isBrowser) window.localStorage.setItem(CONSENT_STORAGE_KEY, consent);
  }

  private loadGoogleTagManager(): void {
    if (!this.isBrowser || document.getElementById('consented-google-tag-manager')) return;

    const browserWindow = window as Window & { dataLayer?: unknown[] };
    const dataLayer = browserWindow.dataLayer ?? [];
    dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    browserWindow.dataLayer = dataLayer;

    const script = document.createElement('script');
    script.id = 'consented-google-tag-manager';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_MANAGER_ID}`;
    document.head.appendChild(script);
  }

  private updateConsentMode(mode: 'granted' | 'denied'): void {
    if (!this.isBrowser) return;

    const browserWindow = window as Window & {
      dataLayer?: unknown[];
      gtag?: (...args: unknown[]) => void;
    };
    const dataLayer = browserWindow.dataLayer ?? [];

    if (!browserWindow.gtag) {
      browserWindow.gtag = (...args: unknown[]) => dataLayer.push(args);
    }
    browserWindow.dataLayer = dataLayer;

    if (browserWindow.gtag) {
      browserWindow.gtag('consent', 'update', {
        analytics_storage: mode,
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }

    if (mode === 'denied' && document.getElementById('consented-google-tag-manager') === null) {
      browserWindow.gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
    }
  }

  private pushConsentEvent(eventName: string): void {
    if (!this.isBrowser) return;

    const browserWindow = window as Window & { dataLayer?: unknown[] };
    const dataLayer = browserWindow.dataLayer ?? [];
    dataLayer.push({ event: eventName });
    browserWindow.dataLayer = dataLayer;
  }
}
