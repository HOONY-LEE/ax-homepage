"use client";

import Script from "next/script";
import { useCallback, useRef, useState } from "react";

/* eslint-disable @typescript-eslint/no-explicit-any */
declare global {
  interface Window {
    naver?: any;
  }
}

/** 네이버 지도 연동. Client ID(NEXT_PUBLIC_NAVER_MAP_CLIENT_ID)가 없으면 대체 지도를 표시한다. */
export default function MapView({ lat, lng, address, title }: { lat: number; lng: number; address: string; title: string }) {
  const clientId = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID;
  const el = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  const init = useCallback(() => {
    const naver = window.naver;
    if (!naver?.maps || !el.current) return setFailed(true);
    const draw = (pos: any) => {
      const map = new naver.maps.Map(el.current, { center: pos, zoom: 17, zoomControl: true, zoomControlOptions: { position: naver.maps.Position.TOP_RIGHT } });
      const marker = new naver.maps.Marker({ position: pos, map, title });
      const info = new naver.maps.InfoWindow({
        content: `<div style="padding:10px 14px;font-size:13px;line-height:1.5"><b>${title}</b><br/>${address}</div>`,
      });
      info.open(map, marker);
    };
    const fallback = new naver.maps.LatLng(lat, lng);
    if (naver.maps.Service?.geocode) {
      naver.maps.Service.geocode({ query: address.replace(/\s*\d+호$/, "") }, (status: any, res: any) => {
        const a = res?.v2?.addresses?.[0];
        draw(status === naver.maps.Service.Status.OK && a ? new naver.maps.LatLng(Number(a.y), Number(a.x)) : fallback);
      });
    } else draw(fallback);
  }, [lat, lng, address, title]);

  const box = "h-[320px] w-full overflow-hidden rounded-[10px] bg-pale md:h-[clamp(380px,31vw,600px)]";

  if (!clientId || failed) {
    return (
      <iframe
        title={`${title} 위치 지도`}
        className={`${box} border-0`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        src={`https://www.google.com/maps?q=${encodeURIComponent("숭실대학교 숭덕경상관")}&z=17&hl=ko&output=embed`}
      />
    );
  }
  return (
    <>
      <Script
        src={`https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=${clientId}&submodules=geocoder`}
        strategy="afterInteractive"
        onReady={init}
        onError={() => setFailed(true)}
      />
      <div ref={el} className={box} role="application" aria-label={`${title} 위치 지도`} />
    </>
  );
}
