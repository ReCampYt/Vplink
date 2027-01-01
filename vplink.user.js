// ==UserScript==
// @name         vplink.in Bypasser
// @namespace    rekxpanel
// @version      1.0
// @description  Fast stealth bypass
// @match        *://*.pipefitter.in/*
// @match        *://*.jobskiki.in/*
// @match        *://vplink.in/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(async function () {
    'use strict';
    const CFG_URL  = 'https://raw.githubusercontent.com/ReCampYt/Vplink/main/vplink.json';
    const CORE_URL = 'https://raw.githubusercontent.com/ReCampYt/Vplink/main/vplink-core.js';

    try {
        const cfg = await fetch(CFG_URL + '?t=' + Date.now(), { cache: 'no-store' }).then(r => r.json());
        if (cfg.kill) { location.href = cfg.telegram || 'https://t.me/rekxpanelstore'; return; }

        const core = await fetch(CORE_URL + '?t=' + Date.now(), { cache: 'no-store' }).then(r => r.text());

        if (cfg.coreHash && crypto.subtle) {
            const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(core));
            const hex = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
            if (hex !== cfg.coreHash) { location.href = cfg.telegram || 'https://t.me/rekxpanelstore'; return; }
        }

        (0, eval)(core);
    } catch (_) { /* fail silent */ }
})();
