// K-Board Service Worker — do scripts/build.mjs sinh, KHÔNG sửa tay. Bản build 20261216062513-28c35b.
// Bản mới KHÔNG tự bật giữa tiết: chờ trang gửi 'kb-skip-waiting' (nút "Cập nhật" ở Thư viện).
'use strict';
const BUILD = "20261216062513-28c35b";
const CACHE = 'kboard-' + BUILD;
const PRECACHE = ["bang.html","manifest.webmanifest","kboard.js?v=a0bd69b7e6","kboard.css?v=a1311ce62c","katex.min.js?v=a29d2961d3","cau-noi.js?v=9b3bcdf819","katex/katex.min.css?v=06f162cd04","katex/fonts/KaTeX_AMS-Regular.woff2","katex/fonts/KaTeX_Caligraphic-Bold.woff2","katex/fonts/KaTeX_Caligraphic-Regular.woff2","katex/fonts/KaTeX_Fraktur-Bold.woff2","katex/fonts/KaTeX_Fraktur-Regular.woff2","katex/fonts/KaTeX_Main-Bold.woff2","katex/fonts/KaTeX_Main-BoldItalic.woff2","katex/fonts/KaTeX_Main-Italic.woff2","katex/fonts/KaTeX_Main-Regular.woff2","katex/fonts/KaTeX_Math-BoldItalic.woff2","katex/fonts/KaTeX_Math-Italic.woff2","katex/fonts/KaTeX_SansSerif-Bold.woff2","katex/fonts/KaTeX_SansSerif-Italic.woff2","katex/fonts/KaTeX_SansSerif-Regular.woff2","katex/fonts/KaTeX_Script-Regular.woff2","katex/fonts/KaTeX_Size1-Regular.woff2","katex/fonts/KaTeX_Size2-Regular.woff2","katex/fonts/KaTeX_Size3-Regular.woff2","katex/fonts/KaTeX_Size4-Regular.woff2","katex/fonts/KaTeX_Typewriter-Regular.woff2","katex/fonts/bvp-400-latin-ext.woff2","katex/fonts/bvp-400-latin.woff2","katex/fonts/bvp-400-vietnamese.woff2","katex/fonts/bvp-500-latin-ext.woff2","katex/fonts/bvp-500-latin.woff2","katex/fonts/bvp-500-vietnamese.woff2","katex/fonts/bvp-600-latin-ext.woff2","katex/fonts/bvp-600-latin.woff2","katex/fonts/bvp-600-vietnamese.woff2","katex/fonts/bvp-700-latin-ext.woff2","katex/fonts/bvp-700-latin.woff2","katex/fonts/bvp-700-vietnamese.woff2","icons/kboard.svg","icons/kboard-192.png","icons/kboard-512.png","icons/kboard-maskable-512.png","kboard-saoluu.js?v=2fbf5343ea","kboard-bbt.js?v=1d6ca8cbbf","kboard-dunghinh.js?v=4e51315d92","kboard-congthuc.js?v=6ce5254586","kboard-tronxoay.js?v=e9e9349fc0"];
const PACKS_NOW = ["kboard-li.js?v=2a33768c0e","kboard-hoa.js?v=90e4cb5614","kboard-sinh.js?v=e94ec5616f","kboard-anh.js?v=5a97f4e962","kboard-maytinh.js?v=0594ce9a67","kboard-word.js?v=952c4e4240","kboard-hinh.js?v=8d94e43313","kboard-saoluu.js?v=2fbf5343ea","kboard-nganhang.js?v=06b0337baa","kboard-bbt.js?v=1d6ca8cbbf","kboard-catpdf.js?v=2c5251da18","kboard-dunghinh.js?v=4e51315d92","kboard-lophoc.js?v=bb871decba","kboard-congthuc.js?v=6ce5254586","kboard-tronxoay.js?v=e9e9349fc0","kboard-ipad.js?v=6f864dcb50","kboard-ipadui.js?v=1c6176bd8d","kboard-kytoan.js?v=513e8cb719","kboard-kieubut.js?v=0ecf046ead","kboard-nhandan.js?v=9a48ee8657","kboard-vietay.js?v=c1dd170e6b","kboard-xuat.js?v=f7a3dd89b3","kboard-dautrang.js?v=40d1468597","kboard-chuade.js?v=abb078e917","kboard-phatlai.js?v=7f78a01c00","pdfjs/pdf.min.mjs?v=9fab0c910b","pdfjs/pdf.worker.min.mjs?v=bc0d1b88ea"];
const DENY = null;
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
