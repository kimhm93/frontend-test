"use client";

import { Container as MapDiv, Marker, NaverMap, NavermapsProvider, useNavermaps } from "react-naver-maps";

export type NaverMapLocation = {
  address?: string;
  lat: number;
  lng: number;
  name: string;
};

const defaultLocations: NaverMapLocation[] = [
  {
    name: "황소건설기계 양주 본점",
    address: "경기 양주시 평화로 1800",
    lat: 37.849632751638,
    lng: 127.0550152849,
  },
  {
    name: "황소건설기계 포천 지점",
    address: "경기 포천시 소흘읍 호국로 564",
    lat: 37.8225432,
    lng: 127.1394184,
  },
];

type NaverMapContentProps = {
  center?: Pick<NaverMapLocation, "lat" | "lng">;
  locations: NaverMapLocation[];
  zoom: number;
};

function NaverMapContent({ center, locations, zoom }: NaverMapContentProps) {
  const navermaps = useNavermaps();
  const mapCenter = center ?? locations[0];

  return (
    <MapDiv style={{ width: "100%", height: "100%" }}>
      <NaverMap
        
        defaultCenter={new navermaps.LatLng(mapCenter.lat, mapCenter.lng)}
        defaultZoom={zoom}
        logoControl
        mapDataControl
        scaleControl={false}
        zoomControl
      >
        {locations.map((location) => (
          <Marker
            key={location.name}
            position={new navermaps.LatLng(location.lat, location.lng)}
            title={location.address ? `${location.name} - ${location.address}` : location.name}
          />
        ))}
      </NaverMap>
    </MapDiv>
  );
}

type NaverMapViewProps = {
  center?: Pick<NaverMapLocation, "lat" | "lng">;
  className?: string;
  height?: number | string;
  locations?: NaverMapLocation[];
  zoom?: number;
};

export function NaverMapView({
  center,
  className,
  height = 420,
  locations = defaultLocations,
  zoom = 12,
}: NaverMapViewProps) {
  const ncpKeyId = process.env.NEXT_PUBLIC_NAVER_MAP_CLIENT_ID;

  
  if (!ncpKeyId) {
    return (
      <div className="flex h-full min-h-[420px] items-center justify-center bg-slate-100 px-6 text-center text-sm leading-6 text-slate-500 dark:bg-slate-900 dark:text-slate-400">
        네이버 지도 Client ID가 설정되지 않았습니다.
        <br />
        `.env.local`에 `NEXT_PUBLIC_NAVER_MAP_CLIENT_ID`를 추가해 주세요.
      </div>
    );
  }

  return (
    <div className={className} style={{ height, minHeight: height, width: "100%" }}>
      <NavermapsProvider ncpClientId={ncpKeyId}>
        <NaverMapContent center={center} locations={locations} zoom={zoom} />
      </NavermapsProvider>
    </div>
  );
}

export function NaverLocationMap() {
  return <NaverMapView locations={defaultLocations} />;
}
