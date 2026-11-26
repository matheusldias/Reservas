// Pixel da Meta por unidade. Carregado por módulo (e não pelo snippet inline
// da Meta) porque a CSP do vercel.json não permite script inline.
// Nunca enviar dados pessoais (nome, telefone, e-mail) — só o evento.

export const PIXEL_BY_RESTAURANT = {
  "5eee7b72-7cdc-4ffc-90fd-2058c51dd0bc": "2083528619103624", // Atlântica (BC)
  "ebbfcb6e-fcd4-401e-8435-4ac3045f4b35": "2083528619103624", // Passeio (BC) — mesmo pixel de BC
  "d0b048a1-23dd-4ba7-9112-49af9497d458": "2270517030125437", // Maringá
};

export function getPixelId(restaurantId) {
  return PIXEL_BY_RESTAURANT[restaurantId] || null;
}

const initialized = new Set();

function ensureFbq() {
  if (window.fbq) return window.fbq;
  const fbq = function (...args) {
    if (fbq.callMethod) fbq.callMethod(...args);
    else fbq.queue.push(args);
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);
  return fbq;
}

// Inicia o pixel da unidade e registra o PageView. Idempotente.
export function initPixel(restaurantId) {
  const pixelId = getPixelId(restaurantId);
  if (!pixelId || typeof window === "undefined") return;
  const fbq = ensureFbq();
  if (!initialized.has(pixelId)) {
    fbq("init", pixelId);
    initialized.add(pixelId);
  }
  fbq("trackSingle", pixelId, "PageView");
}

// Dispara um evento só no pixel da unidade (o app pode ter mais de um pixel).
export function trackPixel(restaurantId, event, params) {
  const pixelId = getPixelId(restaurantId);
  if (!pixelId || typeof window === "undefined" || !window.fbq) return;
  window.fbq("trackSingle", pixelId, event, params);
}
