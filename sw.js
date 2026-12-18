// K-Board Service Worker — do scripts/build.mjs sinh, KHÔNG sửa tay. Bản build 20261218112142-ee9667.
// Bản mới KHÔNG tự bật giữa tiết: chờ trang gửi 'kb-skip-waiting' (nút "Cập nhật" ở Thư viện).
'use strict';
const BUILD = "20261218112142-ee9667";
const CACHE = 'kboard-' + BUILD;
const PRECACHE = ["bang.html","manifest.webmanifest","kboard.js?v=679e865030","kboard.css?v=aa34ebe630","katex.min.js?v=a29d2961d3","cau-noi.js?v=d4df908085","katex/katex.min.css?v=06f162cd04","katex/fonts/KaTeX_AMS-Regular.woff2","katex/fonts/KaTeX_Caligraphic-Bold.woff2","katex/fonts/KaTeX_Caligraphic-Regular.woff2","katex/fonts/KaTeX_Fraktur-Bold.woff2","katex/fonts/KaTeX_Fraktur-Regular.woff2","katex/fonts/KaTeX_Main-Bold.woff2","katex/fonts/KaTeX_Main-BoldItalic.woff2","katex/fonts/KaTeX_Main-Italic.woff2","katex/fonts/KaTeX_Main-Regular.woff2","katex/fonts/KaTeX_Math-BoldItalic.woff2","katex/fonts/KaTeX_Math-Italic.woff2","katex/fonts/KaTeX_SansSerif-Bold.woff2","katex/fonts/KaTeX_SansSerif-Italic.woff2","katex/fonts/KaTeX_SansSerif-Regular.woff2","katex/fonts/KaTeX_Script-Regular.woff2","katex/fonts/KaTeX_Size1-Regular.woff2","katex/fonts/KaTeX_Size2-Regular.woff2","katex/fonts/KaTeX_Size3-Regular.woff2","katex/fonts/KaTeX_Size4-Regular.woff2","katex/fonts/KaTeX_Typewriter-Regular.woff2","katex/fonts/bvp-400-latin-ext.woff2","katex/fonts/bvp-400-latin.woff2","katex/fonts/bvp-400-vietnamese.woff2","katex/fonts/bvp-500-latin-ext.woff2","katex/fonts/bvp-500-latin.woff2","katex/fonts/bvp-500-vietnamese.woff2","katex/fonts/bvp-600-latin-ext.woff2","katex/fonts/bvp-600-latin.woff2","katex/fonts/bvp-600-vietnamese.woff2","katex/fonts/bvp-700-latin-ext.woff2","katex/fonts/bvp-700-latin.woff2","katex/fonts/bvp-700-vietnamese.woff2","icons/kboard.svg","icons/kboard-192.png","icons/kboard-512.png","icons/kboard-maskable-512.png","kboard-saoluu.js?v=51bc0898f2","kboard-bbt.js?v=09bfd44814","kboard-dunghinh.js?v=0dbd0bb838","kboard-congthuc.js?v=336bec23c8","kboard-tronxoay.js?v=ce0b31926b"];
const PACKS_NOW = ["kboard-li.js?v=4119f875a8","kboard-hoa.js?v=e03898ece2","kboard-sinh.js?v=2d3f73c397","kboard-anh.js?v=64f3abf57a","kboard-maytinh.js?v=20f0453d68","kboard-word.js?v=ae51593bbf","kboard-hinh.js?v=bcdb533d87","kboard-saoluu.js?v=51bc0898f2","kboard-nganhang.js?v=f8fbd6eac9","kboard-bbt.js?v=09bfd44814","kboard-catpdf.js?v=a2ddbdf505","kboard-dunghinh.js?v=0dbd0bb838","kboard-lophoc.js?v=9de86142c8","kboard-congthuc.js?v=336bec23c8","kboard-tronxoay.js?v=ce0b31926b","kboard-ipad.js?v=d822dce124","kboard-ipadui.js?v=21b3a18a01","kboard-kytoan.js?v=4c9243dc75","kboard-kieubut.js?v=a3943ccfa3","kboard-nhandan.js?v=f23c1d06ec","kboard-vietay.js?v=44f5282c77","kboard-xuat.js?v=1c3b30865e","kboard-dautrang.js?v=af23448fb7","kboard-chuade.js?v=cd681d8983","kboard-phatlai.js?v=7a70f13ef1","kboard-suapdf.js?v=b45f20fbfa","pdfjs/pdf.min.mjs?v=9fab0c910b","pdfjs/pdf.worker.min.mjs?v=bc0d1b88ea"];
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
