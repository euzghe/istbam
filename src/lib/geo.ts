export function haversineKm(
  a: { lng: number; lat: number },
  b: { lng: number; lat: number }
): number {
  const toRad = (x: number) => (x * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(x));
}

// Koordinatı sabit hassasiyete yuvarlar. 3 basamak ≈ 110 m: yakındaki
// kullanıcılar aynı URL'yi üretir, böylece sunucu/CDN önbelleği gerçekten işe yarar.
export function roundCoord(
  p: { lng: number; lat: number },
  decimals = 3
): { lng: number; lat: number } {
  const f = 10 ** decimals;
  return { lng: Math.round(p.lng * f) / f, lat: Math.round(p.lat * f) / f };
}
