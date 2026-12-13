// K-Board Service Worker — do scripts/build.mjs sinh, KHÔNG sửa tay. Bản build 20261213145841-d978ce.
// Bản mới KHÔNG tự bật giữa tiết: chờ trang gửi 'kb-skip-waiting' (nút "Cập nhật" ở Thư viện).
'use strict';
const BUILD = "20261213145841-d978ce";
const CACHE = 'kboard-' + BUILD;
const PRECACHE = ["bang.html","manifest.webmanifest","kboard.js?v=b44a2f21d2","kboard.css?v=8f13695b04","katex.min.js?v=a29d2961d3","cau-noi.js?v=465b53a33c","katex/katex.min.css?v=06f162cd04","katex/fonts/KaTeX_AMS-Regular.woff2","katex/fonts/KaTeX_Caligraphic-Bold.woff2","katex/fonts/KaTeX_Caligraphic-Regular.woff2","katex/fonts/KaTeX_Fraktur-Bold.woff2","katex/fonts/KaTeX_Fraktur-Regular.woff2","katex/fonts/KaTeX_Main-Bold.woff2","katex/fonts/KaTeX_Main-BoldItalic.woff2","katex/fonts/KaTeX_Main-Italic.woff2","katex/fonts/KaTeX_Main-Regular.woff2","katex/fonts/KaTeX_Math-BoldItalic.woff2","katex/fonts/KaTeX_Math-Italic.woff2","katex/fonts/KaTeX_SansSerif-Bold.woff2","katex/fonts/KaTeX_SansSerif-Italic.woff2","katex/fonts/KaTeX_SansSerif-Regular.woff2","katex/fonts/KaTeX_Script-Regular.woff2","katex/fonts/KaTeX_Size1-Regular.woff2","katex/fonts/KaTeX_Size2-Regular.woff2","katex/fonts/KaTeX_Size3-Regular.woff2","katex/fonts/KaTeX_Size4-Regular.woff2","katex/fonts/KaTeX_Typewriter-Regular.woff2","katex/fonts/bvp-400-latin-ext.woff2","katex/fonts/bvp-400-latin.woff2","katex/fonts/bvp-400-vietnamese.woff2","katex/fonts/bvp-500-latin-ext.woff2","katex/fonts/bvp-500-latin.woff2","katex/fonts/bvp-500-vietnamese.woff2","katex/fonts/bvp-600-latin-ext.woff2","katex/fonts/bvp-600-latin.woff2","katex/fonts/bvp-600-vietnamese.woff2","katex/fonts/bvp-700-latin-ext.woff2","katex/fonts/bvp-700-latin.woff2","katex/fonts/bvp-700-vietnamese.woff2","icons/kboard.svg","icons/kboard-192.png","icons/kboard-512.png","icons/kboard-maskable-512.png","kboard-saoluu.js?v=1681e03b28","kboard-bbt.js?v=5924076909","kboard-dunghinh.js?v=a30a8dd980","kboard-congthuc.js?v=c97230a7b5","kboard-tronxoay.js?v=b67fd46b1f"];
const PACKS_NOW = ["kboard-li.js?v=eca7ae605e","kboard-hoa.js?v=54eeb45111","kboard-sinh.js?v=26a77bbe08","kboard-anh.js?v=97494b6aee","kboard-maytinh.js?v=068bd0a58e","kboard-word.js?v=ca2b8cd3fd","kboard-hinh.js?v=4a9e46c262","kboard-saoluu.js?v=1681e03b28","kboard-nganhang.js?v=91cae60594","kboard-bbt.js?v=5924076909","kboard-catpdf.js?v=8d831ebaef","kboard-dunghinh.js?v=a30a8dd980","kboard-lophoc.js?v=691b2c7765","kboard-congthuc.js?v=c97230a7b5","kboard-tronxoay.js?v=b67fd46b1f","kboard-ipad.js?v=ad5da1ece3","kboard-ipadui.js?v=986f3b06bd","kboard-kytoan.js?v=bf2c275dc3","kboard-kieubut.js?v=3c637001b0","kboard-nhandan.js?v=a1d0ab00f3","kboard-vietay.js?v=a2c59a071f","kboard-xuat.js?v=78ce6b85cb","kboard-dautrang.js?v=4f8758453e","pdfjs/pdf.min.mjs?v=9fab0c910b","pdfjs/pdf.worker.min.mjs?v=bc0d1b88ea"];
const DENY = /(^|\/)boluat\.js(\?|$)/;
const PACK_RE = /(^|\/)(kboard-[a-z0-9]+\.js|pdfjs\/[a-z.]+\.mjs)$/;
const NH_RE = /\/nh\/[^/]+$/;

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // lần lượt từng tệp, có thử lại (addAll bắn cả loạt, 1 tệp đứt là hỏng cả lần cài)
    for (const f of PRECACHE) {
      const req = new Request(new URL(f, self.location.href).href, { cache: 'reload' });
      const { res, copy } = await netGet(req, [0, 500, 1500]);
      if (!copy) throw new Error('precache ' + f + ': ' + res.status);
      await c.put(req, copy);
    }
    // gói phụ thầy ĐÃ DÙNG ở bản cũ => tải sẵn bản mới (không chặn cài đặt nếu mất mạng)
    try {
      const used = new Set();
      for (const k of await caches.keys()) {
        if (!k.startsWith('kboard-') || k === CACHE) continue;
        for (const r of await (await caches.open(k)).keys()) {
          const u = new URL(r.url);
          if (PACK_RE.test(u.pathname)) used.add(u.pathname.split('/').pop());
        }
      }
      const want = PACKS_NOW.filter((f) => used.has(f.split('?')[0].split('/').pop()));
      await Promise.all(want.map((f) => c.add(f).catch(() => undefined)));
    } catch (_) { /* bỏ qua */ }
  })());
});

self.addEventListener('message', (e) => {
  if (e.data === 'kb-skip-waiting') self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('kboard-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

const SCOPE = new URL('./', self.location.href);
const inScope = (u) => u.origin === SCOPE.origin && u.pathname.startsWith(SCOPE.pathname);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// respondWith KHÔNG BAO GIỜ được reject (trình duyệt báo ERR_FAILED) => hết cách thì trả 503
const offline = () => new Response('', { status: 503, statusText: 'Offline' });

/**
 * Lấy từ mạng và ĐỌC HẾT thân (đứt kết nối giữa chừng bị bắt ở đây, không bao giờ trả / lưu tệp cụt).
 * Thử lại theo waits. Trả { res, copy } (copy = bản để lưu đệm, chỉ khi 200 cùng miền).
 */
async function netGet(req, waits) {
  let err;
  for (const w of waits) {
    if (w) await sleep(w);
    try {
      const res = await fetch(req);
      if (res.status !== 200 || res.type !== 'basic') return { res, copy: null };
      const body = await res.arrayBuffer();
      const headers = new Headers(res.headers);
      headers.delete('content-encoding');
      headers.delete('content-length');
      const make = () => new Response(body, { status: 200, headers });
      return { res: make(), copy: make() };
    } catch (e) {
      err = e;
    }
  }
  throw err;
}

// bộ đệm lỗi (đầy ổ, bị xoá…) không được làm hỏng việc tải
async function lookup(req, opts) {
  try {
    return (await (await caches.open(CACHE)).match(req)) || (opts ? await caches.match(req, opts) : undefined);
  } catch (_) {
    return undefined;
  }
}
async function keep(req, copy) {
  if (!copy) return;
  try {
    await (await caches.open(CACHE)).put(req, copy);
  } catch (_) { /* không lưu được thì thôi */ }
}

async function cacheFirst(req) {
  const hit = await lookup(req);
  if (hit) return hit;
  try {
    const { res, copy } = await netGet(req, [0, 300, 1200]);
    await keep(req, copy);
    return res;
  } catch (_) {
    // gói phụ KHÔNG lấy bản cũ khác mã băm (lõi sẽ từ chối); phông / biểu tượng thì được
    const pack = PACK_RE.test(new URL(req.url).pathname);
    return (pack ? undefined : await lookup(req, { ignoreSearch: true })) || offline();
  }
}

async function networkFirst(req) {
  try {
    const { res, copy } = await netGet(req, [0]);
    await keep(req, copy);
    return res;
  } catch (_) {
    return (await lookup(req, { ignoreSearch: true })) || offline();
  }
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (!inScope(u)) return;
  if (DENY && DENY.test(u.pathname)) return; // bản công khai: không bao giờ lưu đệm bộ luật
  if (u.pathname.endsWith('/sw.js')) return;
  if (NH_RE.test(u.pathname)) return; // ngân hàng: K-Board tự lưu bản mã hoá vào IndexedDB (không lưu 2 lần)
  const hashed = u.searchParams.has('v') || /\/(katex|icons)\//.test(u.pathname);
  e.respondWith(hashed ? cacheFirst(req) : networkFirst(req));
});
