"use client";

import Script from "next/script";

export function HubSpotTracking() {
  const portalId = process.env.NEXT_PUBLIC_HUBSPOT_KEY;
  if (!portalId) return null;

  return (
    <Script
      id="hubspot-tracking"
      strategy="afterInteractive"
      dangerouslySetInnerHTML={{
        __html: `!function(h,o,b,n,t,s){if(h.hubspot) return; s=h.hubspot=function(){s.h=h.hubspot._.apply(null,arguments)};s._=[];s.load=function(t){var a=arguments;h._h=h._h||[];h._h.push({h:portalId});h._h.push(a);};var e=o.createElement(b);e.async=1;e.src='https://js.hs-scripts.com/${portalId}.js';o.head.appendChild(e)}(window,document,'script');`
      }}
    />
  );
}