
"use client";
export function buildWA(url:string, extraMsg:string = ""){
  try{
    const usp = new URLSearchParams(window.location.search);
    const utm = ["utm_source","utm_medium","utm_campaign","utm_term","utm_content"].map(k=>usp.get(k)?`${k}=${usp.get(k)}`:null).filter(Boolean).join(", ");
    const city = usp.get("city") || "";
    const parts = [extraMsg, utm ? `UTM: ${utm}` : "", city ? `City: ${city}` : ""];
    const suffix = parts.filter(Boolean).join("%0A");
    return url + (suffix ? ("%0A%0A" + suffix) : "");
  }catch{ return url; }
}
