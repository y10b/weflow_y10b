"use client";

import { useEffect } from "react";
import { captureUtm } from "@/lib/tracking";

/**
 * 페이지 첫 진입 시 1회 UTM 파라미터를 sessionStorage 에 캡쳐.
 * 화면에는 아무것도 렌더하지 않는다.
 */
export default function UtmCapture() {
  useEffect(() => {
    captureUtm();
  }, []);
  return null;
}
