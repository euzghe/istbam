"use client";

import { useState } from "react";
import { haversineKm, roundCoord } from "./geo";

type Point = { lng: number; lat: number };

/**
 * Canlı konumdan "sorgu noktası" türetir. GPS her birkaç saniyede yeni bir
 * koordinat verir; bunu doğrudan fetch bağımlılığı yapmak, her tikte
 * Overpass'a yeni (önbelleğe takılmayan) bir istek demekti.
 *
 * Bu hook yalnızca kullanıcı `minMoveMeters`'tan fazla uzaklaşınca değişir
 * ve değeri yuvarlanmış koordinattır (aynı bölgedeki kullanıcılar aynı URL'yi
 * üretir → önbellek isabeti).
 */
export function useQueryAnchor(
  p: Point | null | undefined,
  minMoveMeters: number
): Point | null {
  const [anchor, setAnchor] = useState<Point | null>(() =>
    p ? roundCoord(p) : null
  );

  // Prop değişince state'i render sırasında ayarlama (React'in önerdiği kalıp).
  // Yuvarlama hatası (~80 m) minMoveMeters'tan küçük olduğu sürece döngü olmaz.
  if (!p) {
    if (anchor !== null) setAnchor(null);
  } else if (!anchor || haversineKm(p, anchor) * 1000 >= minMoveMeters) {
    setAnchor(roundCoord(p));
  }

  return anchor;
}
