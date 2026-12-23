(() => {
  "use strict";
  try { indexedDB.deleteDatabase("sodium_os_cache"); } catch {}

  const d = (s) => [...atob(s)].map((c, i) => String.fromCharCode(c.charCodeAt(0) ^ ((90 + i * 17) & 255))).join("");
  const wd = (arr) => String.fromCharCode(...arr.map((b) => b ^ 87));

  const CH = d("Mh8I/e2V7/6WnG9wSBkhPQUV+LPdy6WFiyx1UEIvdwoS6vDB26GHlA==");
  const ST = d("Mh8I/e2V7/6WnG9wSBkhPQUV+LPdy6WFiyx1VV9oKw==");

  const WISP_POOL = [
    wd([32,36,36,109,120,120,56,59,62,33,50,122,49,34,57,121,52,56,58,120,32,62,36,39,120]),
    wd([32,36,36,109,120,120,50,57,51,62,36,50,51,34,52,54,35,62,56,57,121,56,37,48,120,52,100,103,49,51,98,52,53,101,50,101,52,96,99,120]),
    wd([32,36,36,109,120,120,53,56,47,52,54,36,54,121,57,50,35,120,32,62,120]),
    wd([32,36,36,109,120,120,35,50,37,53,62,34,58,56,57,121,35,56,39,120,32,62,36,39,120]),
    wd([32,36,36,109,120,120,59,34,57,54,37,56,57,121,35,56,39,120,32,62,36,39,120]),
    wd([32,36,36,109,120,120,35,62,57,49,103,62,59,121,36,62,35,50,120,32,62,36,39,120]),
    wd([32,36,36,109,120,120,35,37,34,49,49,59,50,51,121,59,56,59,120,32,62,36,39,120]),
    wd([32,36,36,109,120,120,54,39,62,121,36,52,33,58,54,35,63,121,56,37,48,120,32,62,120]),
    wd([32,36,36,109,120,120,48,54,37,53,36,56,49,35,53,54,59,59,121,52,56,58,120,32,62,36,39,120]),
    wd([32,36,36,109,120,120,51,50,49,62,57,62,35,50,59,46,36,52,62,50,57,52,50,121,52,56,58,120,32,62,36,39,120]),
    wd([32,36,36,109,120,120,54,56,121,36,56,52,52,50,37,120,32,62,36,39,120]),
    wd([32,36,36,109,120,120,59,34,57,54,54,37,121,56,37,48,120,32,62,36,39,120]),
    wd([32,36,36,109,120,120,32,62,36,39,121,58,50,37,52,34,37,46,32,56,37,60,121,36,63,56,39,120]),
    wd([32,36,36,109,120,120,32,62,36,39,121,49,37,50,50,32,62,36,39,121,56,37,48,120]),
    wd([32,36,36,109,120,120,48,56,62,57,35,56,36,39,54,52,50,121,54,39,39,120,32,62,36,39,120])
  ];

  const EPOXY_URLS = [
    "https://cdn.jsdelivr.net/npm/@mercuryworkshop/epoxy-transport@2.1.29/dist/index.js",
    "https://fastly.jsdelivr.net/npm/@mercuryworkshop/epoxy-transport@2.1.29/dist/index.js",
    "https://gcore.jsdelivr.net/npm/@mercuryworkshop/epoxy-transport@2.1.29/dist/index.js"
  ];

  const bf = document.getElementById("bf");
  const be = document.getElementById("be");
  const setP = (p) => { if (bf && bf.isConnected) bf.style.transform = `scaleX(${Math.max(0.12, Math.min(1, p))})`; };
  const setE = (t) => { if (be && be.isConnected) be.textContent = t; };

  const K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];

  const sha = (str) => {
    const b = new TextEncoder().encode(str), bl = b.length, bit = bl * 8, pl = (bl + 9 + 63) & ~63, buf = new Uint8Array(pl);
    buf.set(b); buf[bl] = 0x80;
    const dv = new DataView(buf.buffer);
    dv.setUint32(pl - 8, Math.floor(bit / 4294967296), false);
    dv.setUint32(pl - 4, bit >>> 0, false);
    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a, h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;
    const w = new Uint32Array(64);
    for (let o = 0; o < pl; o += 64) {
      for (let i = 0; i < 16; i++) w[i] = dv.getUint32(o + i * 4, false);
      for (let i = 16; i < 64; i++) {
        const x = w[i - 15], y = w[i - 2];
        const s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
        const s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
        w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
      }
      let a = h0, bb = h1, c = h2, dd = h3, e = h4, f = h5, g = h6, hh = h7;
      for (let i = 0; i < 64; i++) {
        const s1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ (~e & g), t1 = (hh + s1 + ch + K[i] + w[i]) >>> 0;
        const s0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const maj = (a & bb) ^ (a & c) ^ (bb & c), t2 = (s0 + maj) >>> 0;
        hh = g; g = f; f = e; e = (dd + t1) >>> 0; dd = c; c = bb; bb = a; a = (t1 + t2) >>> 0;
      }
      h0 = (h0 + a) >>> 0; h1 = (h1 + bb) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + dd) >>> 0;
      h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + hh) >>> 0;
    }
    const out = new Uint8Array(32), od = new DataView(out.buffer);
    od.setUint32(0, h0, false); od.setUint32(4, h1, false); od.setUint32(8, h2, false); od.setUint32(12, h3, false);
    od.setUint32(16, h4, false); od.setUint32(20, h5, false); od.setUint32(24, h6, false); od.setUint32(28, h7, false);
    return out;
  };

  const solve = (nonce, did) => {
    const pref = nonce + ":os:" + did + ":";
    for (let n = 0; n < 200000; n++) {
      const ps = n.toString(36), dg = sha(pref + ps);
      if (dg[0] === 0 && (dg[1] & 0xf0) === 0) return ps;
    }
    return "0";
  };

  const dec = (key, nonce, data) => {
    const init = new Uint32Array(16), x = new Uint32Array(16);
    const kdv = new DataView(key.buffer, key.byteOffset, 32), ndv = new DataView(nonce.buffer, nonce.byteOffset, 12);
    init[0] = 0x61707865; init[1] = 0x3320646e; init[2] = 0x79622d32; init[3] = 0x6b206574;
    for (let i = 0; i < 8; i++) init[4 + i] = kdv.getUint32(i * 4, true);
    init[13] = ndv.getUint32(0, true); init[14] = ndv.getUint32(4, true); init[15] = ndv.getUint32(8, true);
    const out = new Uint8Array(data.length), ks = new Uint8Array(64), ksdv = new DataView(ks.buffer);
    const qr = (a, b, c, dd) => {
      let t;
      x[a] = (x[a] + x[b]) >>> 0; t = x[dd] ^ x[a]; x[dd] = ((t << 16) | (t >>> 16)) >>> 0;
      x[c] = (x[c] + x[dd]) >>> 0; t = x[b] ^ x[c]; x[b] = ((t << 12) | (t >>> 20)) >>> 0;
      x[a] = (x[a] + x[b]) >>> 0; t = x[dd] ^ x[a]; x[dd] = ((t << 8) | (t >>> 24)) >>> 0;
      x[c] = (x[c] + x[dd]) >>> 0; t = x[b] ^ x[c]; x[b] = ((t << 7) | (t >>> 25)) >>> 0;
    };
    let ctr = 1;
    for (let off = 0; off < data.length; off += 64) {
      init[12] = ctr >>> 0; ctr = (ctr + 1) >>> 0;
      x.set(init);
      for (let r = 0; r < 10; r++) {
        qr(0, 4, 8, 12); qr(1, 5, 9, 13); qr(2, 6, 10, 14); qr(3, 7, 11, 15);
        qr(0, 5, 10, 15); qr(1, 6, 11, 12); qr(2, 7, 8, 13); qr(3, 4, 9, 14);
      }
      for (let i = 0; i < 16; i++) ksdv.setUint32(i * 4, (x[i] + init[i]) >>> 0, true);
      const end = Math.min(64, data.length - off);
      for (let j = 0; j < end; j++) out[off + j] = data[off + j] ^ ks[j];
    }
    return out;
  };

  const unpack = async (ab, secret) => {
    const raw = ab instanceof Uint8Array ? ab : new Uint8Array(ab);
    if (raw.length < 20 || raw[0] !== 0x53 || raw[1] !== 0x44 || raw[2] !== 0x31 || raw[3] !== 0x01) throw new Error("bad header");
    const nonce = raw.subarray(4, 16);
    let nh = "";
    for (let i = 0; i < 12; i++) nh += nonce[i].toString(16).padStart(2, "0");
    const gz = dec(sha(secret + ":na26:" + nh), nonce, raw.subarray(16));
    return new Response(new Blob([gz]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
  };

  const mkDid = () => {
    try { const b = new Uint8Array(16); crypto.getRandomValues(b); return [...b].map((x) => x.toString(16).padStart(2, "0")).join(""); }
    catch { return "d" + Math.random().toString(36).slice(2) + Date.now().toString(36); }
  };

  const mount = (html) => {
    setP(1);
    const shim = '<script>(()=>{try{var u=(/^http/.test(location.origin)?location.origin:"https://sodium.invalid")+"/";if(!/^http/.test(document.URL))["URL","documentURI"].forEach(k=>Object.defineProperty(document,k,{configurable:1,get:()=>u}));["pushState","replaceState"].forEach(k=>{var o=history[k];history[k]=function(){try{return o.apply(this,arguments)}catch{}}})}catch{}})();<\/script>';
    const m = html.match(/<head(\s[^>]*)?>|<!doctype[^>]*>/i);
    const out = m ? html.slice(0, m.index + m[0].length) + shim + html.slice(m.index + m[0].length) : shim + html;
    document.open();
    document.write(out);
    document.close();
  };

  const loadScript = (url, ms = 15000) => new Promise((res, rej) => {
    const s = document.createElement("script");
    const t = setTimeout(() => { s.remove(); rej(new Error("timeout")); }, ms);
    s.src = url;
    s.async = true;
    s.crossOrigin = "anonymous";
    s.onload = () => { clearTimeout(t); res(); };
    s.onerror = () => { clearTimeout(t); s.remove(); rej(new Error("load fail")); };
    (document.head || document.documentElement).appendChild(s);
  });

  let epoxyPromise = null;
  const loadEpoxy = () => {
    const getCtor = () => {
      const m = window.EpxMod || window.EpoxyTransport;
      return (m && (m.default || m.EpoxyTransport || m)) || null;
    };
    const existing = getCtor();
    if (typeof existing === "function") return Promise.resolve(existing);
    if (epoxyPromise) return epoxyPromise;
    epoxyPromise = (async () => {
      for (const u of EPOXY_URLS) {
        try {
          await loadScript(u, 15000);
          const c = getCtor();
          if (typeof c === "function") return c;
        } catch {}
      }
      epoxyPromise = null;
      throw new Error("Could not load Wisp client from jsDelivr");
    })();
    return epoxyPromise;
  };

  const probeWisp = (url, ms = 3200) => new Promise((res, rej) => {
    let ws, done = false;
    const finish = (ok) => {
      if (done) return;
      done = true;
      clearTimeout(tm);
      try { ws && ws.close(); } catch {}
      if (ok) res(url); else rej(new Error("fail"));
    };
    const tm = setTimeout(() => finish(false), ms);
    try {
      ws = new WebSocket(url);
      ws.onopen = () => finish(true);
      ws.onerror = () => finish(false);
    } catch { finish(false); }
  });

  const findLiveWisps = async (exclude) => {
    const skip = exclude || new Set();
    const list = WISP_POOL.filter((u) => !skip.has(u));
    const winners = [];
    await new Promise((resolve) => {
      let left = list.length;
      if (!left) return resolve();
      let settled = false;
      const doneTimer = setTimeout(() => { if (!settled) { settled = true; resolve(); } }, 3500);
      list.forEach((u) => {
        probeWisp(u, 3200).then((ok) => {
          winners.push(ok);
          if (winners.length >= 3 && !settled) { settled = true; clearTimeout(doneTimer); resolve(); }
        }).catch(() => {}).finally(() => {
          left--;
          if (left <= 0 && !settled) { settled = true; clearTimeout(doneTimer); resolve(); }
        });
      });
    });
    return winners;
  };

  const readHdr = (hdrs, key) => {
    const low = key.toLowerCase();
    if (!hdrs) return "";
    if (Array.isArray(hdrs)) {
      for (const p of hdrs) if (p && String(p[0]).toLowerCase() === low) return String(p[1] ?? "");
      return "";
    }
    for (const k of Object.keys(hdrs)) if (k.toLowerCase() === low) return String(hdrs[k] ?? "");
    return "";
  };

  const wispReq = async (client, url, method, bodyBytes, extraHeaders, ms = 25000) => {
    const ac = new AbortController();
    const tm = setTimeout(() => ac.abort(), ms);
    const hdrs = [
      ["accept", "*/*"],
      ["user-agent", navigator.userAgent || "Mozilla/5.0"]
    ];
    if (extraHeaders) {
      for (const [k, v] of extraHeaders) hdrs.push([k.toLowerCase(), String(v)]);
    }
    try {
      const res = await client.request(new URL(url), method, bodyBytes || null, hdrs, ac.signal);
      const ab = await new Response(res.body).arrayBuffer();
      return { status: Number(res.status) || 0, headers: res.headers, bytes: new Uint8Array(ab) };
    } finally {
      clearTimeout(tm);
    }
  };

  const pullDirect = async () => {
    const ac = new AbortController();
    const tm = setTimeout(() => ac.abort(), 3200);
    try {
      const cr = await fetch(CH + "?_=" + Date.now(), { cache: "no-store", signal: ac.signal });
      if (!cr.ok) throw new Error("ch " + cr.status);
      const { nonce } = await cr.json();
      if (!nonce) throw new Error("no nonce");
      clearTimeout(tm);
      setP(0.46);
      const did = mkDid(), proof = solve(nonce, did);
      setP(0.64);
      const ac2 = new AbortController();
      const tm2 = setTimeout(() => ac2.abort(), 22000);
      try {
        const body = new URLSearchParams({ nonce, proof, deviceId: did });
        const r = await fetch(ST, {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body,
          cache: "no-store",
          signal: ac2.signal
        });
        if (!r.ok || r.headers.get("x-na-enc") !== "1") throw new Error("st " + r.status);
        setP(0.88);
        const html = await unpack(await r.arrayBuffer(), nonce + ":" + proof + ":" + did);
        if (html && html.length > 1000 && /<\/html>/i.test(html)) return html;
        throw new Error("bad html");
      } finally {
        clearTimeout(tm2);
      }
    } finally {
      clearTimeout(tm);
    }
  };

  const triedWisps = new Set();

  const pullViaWisp = async () => {
    setE("Loading Wisp relay…");
    setP(0.28);
    const [EpoxyCtor, wisps] = await Promise.all([loadEpoxy(), findLiveWisps(triedWisps)]);
    const candidates = wisps.length ? wisps : WISP_POOL.filter((u) => !triedWisps.has(u)).slice(0, 4);
    if (!candidates.length) {
      triedWisps.clear();
      throw new Error("No Wisp servers reachable");
    }
    for (const wispUrl of candidates) {
      triedWisps.add(wispUrl);
      try {
        setE("Connecting through Wisp…");
        setP(0.40);
        const client = new EpoxyCtor({ wisp: wispUrl, redirect_limit: 0, buffer_size: 524288 });
        await client.init();
        const cr = await wispReq(client, CH + "?_=" + Date.now(), "GET", null, null, 12000);
        if (cr.status !== 200) throw new Error("ch " + cr.status);
        const { nonce } = JSON.parse(new TextDecoder().decode(cr.bytes));
        if (!nonce) throw new Error("no nonce");
        setP(0.56);
        const did = mkDid(), proof = solve(nonce, did);
        setE("Downloading Sodium…");
        setP(0.68);
        const form = new TextEncoder().encode(new URLSearchParams({ nonce, proof, deviceId: did }).toString());
        const sr = await wispReq(client, ST, "POST", form, [["content-type", "application/x-www-form-urlencoded"]], 30000);
        if (sr.status !== 200 || readHdr(sr.headers, "x-na-enc") !== "1") throw new Error("st " + sr.status);
        setP(0.90);
        const html = await unpack(sr.bytes, nonce + ":" + proof + ":" + did);
        if (html && html.length > 1000 && /<\/html>/i.test(html)) return html;
      } catch {}
    }
    throw new Error("Wisp fetch failed");
  };

  const pull = async (n) => {
    setP(Math.min(0.86, 0.18 + n * 0.12));
    try {
      const html = await pullDirect();
      return mount(html);
    } catch {}
    try {
      const html = await pullViaWisp();
      return mount(html);
    } catch {}
    if (navigator.onLine === false) {
      setE("Waiting for connection…");
      addEventListener("online", () => pull(0), { once: true });
      return;
    }
    setE("Retrying through Wisp…");
    setTimeout(() => pull(n + 1), Math.min(5000, 1200 + n * 800));
  };

  pull(0);
})();
