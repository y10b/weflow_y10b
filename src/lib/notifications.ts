/**
 * 브라우저 사이드 알림 헬퍼.
 *   - playDing()      : Web Audio API 로 짧은 알림음 한 번 (오디오 파일 의존성 없음)
 *   - requestDesktop(): Notification.requestPermission 한 번 호출
 *   - pushDesktop()   : 권한 있으면 OS 알림 팝업 표시
 *
 * Web Audio 는 사용자가 페이지와 한 번이라도 상호작용한 뒤에만 동작한다.
 * (Chrome autoplay policy) — 관리자가 로그인 버튼을 누른 시점부터는 항상 OK.
 */

const STORAGE_KEY_SOUND = "weflow_admin_sound";

export function isSoundEnabled(): boolean {
  if (typeof window === "undefined") return true;
  const raw = window.localStorage.getItem(STORAGE_KEY_SOUND);
  // 기본값: true
  return raw !== "false";
}

export function setSoundEnabled(v: boolean) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY_SOUND, v ? "true" : "false");
}

let audioCtx: AudioContext | null = null;

type AudioWindow = Window & {
  AudioContext?: typeof AudioContext;
  webkitAudioContext?: typeof AudioContext;
};

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (audioCtx) return audioCtx;
  const w = window as AudioWindow;
  const Ctor = w.AudioContext || w.webkitAudioContext;
  if (!Ctor) return null;
  audioCtx = new Ctor();
  return audioCtx;
}

/** 짧은 두 음 알림음 ("딩-동" 느낌). 약 220ms. */
export function playDing(): void {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const playTone = (freq: number, start: number, duration: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, now + start);
    gain.gain.exponentialRampToValueAtTime(0.18, now + start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + start + duration);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now + start);
    osc.stop(now + start + duration + 0.05);
  };
  playTone(880, 0, 0.15); // A5
  playTone(1175, 0.12, 0.2); // D6 살짝 늦게
}

/** 데스크탑 알림 권한 요청. 이미 결정된 상태면 그대로 반환. */
export async function requestDesktop(): Promise<NotificationPermission | "unsupported"> {
  if (typeof window === "undefined" || !("Notification" in window)) {
    return "unsupported";
  }
  if (Notification.permission === "granted" || Notification.permission === "denied") {
    return Notification.permission;
  }
  try {
    return await Notification.requestPermission();
  } catch {
    return "denied";
  }
}

/** 권한이 허용된 경우에만 OS 알림 표시. 실패해도 절대 throw 하지 않는다. */
export function pushDesktop(title: string, body?: string): void {
  if (typeof window === "undefined" || !("Notification" in window)) return;
  if (Notification.permission !== "granted") return;
  try {
    const n = new Notification(title, {
      body,
      icon: "/logo.webp",
      tag: "weflow-admin",
      // 같은 tag 로 빠르게 들어오는 알림은 합쳐서 한 번만 표시
    });
    // 5초 후 자동 닫힘
    setTimeout(() => n.close(), 5000);
  } catch {
    /* noop */
  }
}
