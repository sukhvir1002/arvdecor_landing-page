
"use client";
import { useEffect } from "react";
declare global { interface Window { dataLayer: any[]; gtag?: (...args:any[])=>void } }
export default function Analytics(){
  const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
  useEffect(()=>{
    if(!GA_ID) return;
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments as any); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', GA_ID, { send_page_view: true });
  }, [GA_ID]);
  if(!GA_ID) return null;
  return <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}></script>;
}
export const track = (event: string, params: Record<string, any> = {}) => { if (!window.gtag) return; window.gtag('event', event, params); };
export const trackLead = (label = 'lead') => {
  track('generate_lead', { lead_label: label });
  const ADS_ID = process.env.NEXT_PUBLIC_ADS_CONVERSION_ID;
  const ADS_LABEL = process.env.NEXT_PUBLIC_ADS_CONVERSION_LABEL;
  if (window.gtag && ADS_ID && ADS_LABEL) window.gtag('event', 'conversion', { 'send_to': `${ADS_ID}/${ADS_LABEL}` });
};
