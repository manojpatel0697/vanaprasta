'use client';

import Link from 'next/link';
import Script from 'next/script';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import { ANALYTICS_ID, PIXEL_ID, asksForCookies, chooseCookies, cookieChoice, isReopened, reopenCookieChoice, subscribe } from '@/lib/consent';

/** Asks before loading the Meta Pixel and Google Analytics. Neither is contacted until the visitor accepts. */
export function CookieConsent() {
  const choice = useSyncExternalStore(subscribe, cookieChoice, () => undefined); // undefined: not known on the server
  const reopened = useSyncExternalStore(subscribe, isReopened, () => false);
  const banner = useRef<HTMLElement>(null);
  useEffect(() => { if (reopened) banner.current?.focus(); }, [reopened]);

  if (!asksForCookies()) return null;
  return (
    <>
      {choice === 'accepted' && PIXEL_ID && (
        <Script id="meta-pixel">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
      {choice === 'accepted' && ANALYTICS_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`} />
          <Script id="google-analytics">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ANALYTICS_ID}');`}
          </Script>
        </>
      )}
      {(choice === null || reopened) && (
        <section className="cookie-bar" aria-label="Cookie choice" tabIndex={-1} ref={banner}>
          <h2>We use cookies</h2>
          <p>We use cookies to understand how visitors use our website and to measure our advertising. Read our <Link href="/cookies">Cookie policy</Link>.</p>
          <div>
            <button className="btn btn-primary" type="button" onClick={() => chooseCookies('accepted')}>Accept all</button>
            <button className="btn btn-line" type="button" onClick={() => chooseCookies('rejected')}>Reject</button>
          </div>
        </section>
      )}
    </>
  );
}

export function CookieSettings() {
  return asksForCookies() ? <button className="link-button" type="button" onClick={reopenCookieChoice}>Cookie settings</button> : null;
}
