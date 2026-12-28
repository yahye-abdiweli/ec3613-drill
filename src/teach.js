  /* ---------- lessons ---------- */
  /* reads a typed line like ½√w_H + 1/2√wL - 5 >= 0 and works it out at several points, so any correct version passes */
  const GLY = {"½": .5, "¼": .25, "¾": .75, "⅓": 1 / 3, "⅔": 2 / 3, "⅕": .2, "⅖": .4}, flat = v => v.replace(/_/g, "").toLowerCase().replace("λ", "l@").replace("μ", "m@");
  function parse(src, vars) {
    let t = src.toLowerCase().replace(/lambda|λ/g, "l@").replace(/mu(?=_?\d)|μ|µ/g, "m@").replace(/sqrt|root/g, "√").replace(/[\s_]/g, "").replace(/>=|=>|⩾/g, "≥").replace(/<=|=<|⩽/g, "≤").replace(/[−–—]/g, "-").replace(/[·⋅×]/g, "*").replace(/²/g, "^2").replace(/£/g, "").replace(/[₀-₉]/g, c => "0123456789"["₀₁₂₃₄₅₆₇₈₉".indexOf(c)]).replace(/ₕ/g, "h").replace(/ₗ/g, "l").replace(/(\d),(?=\d{3})/g, "$1");
    const V = vars.map(v => [flat(v), v]).sort((a, b) => b[0].length - a[0].length); if (!V.some(v => v[0].includes("x"))) t = t.replace(/x/g, "*");
    const rels = t.match(/[≥≤=<>]/g) || []; if (rels.length > 1) return {err: "Use only one of ≥, ≤ or =."};
    const side = u => { let i = 0; if (!u) throw 1;
      const atom = () => { const c = u[i]; if (c === undefined) throw 1; if (GLY[c]) { i++; const g = GLY[c]; return () => g; } if (c === "√") { i++; const a = atom(); return e => Math.sqrt(a(e)); } if (c === "(") { i++; const a = sum(); if (u[i++] !== ")") throw 1; return a; } const m = u.slice(i).match(/^\d*\.?\d+/); if (m) { i += m[0].length; const n = +m[0]; return () => n; } for (const [k, v] of V) if (u.startsWith(k, i)) { i += k.length; return e => e[v]; } throw 1; };
      const pow = () => { let a = atom(); while (u[i] === "^") { i++; const b = atom(), z = a; a = e => z(e) ** b(e); } return a; };
      const prod = () => { let a = pow(); for (;;) { const c = u[i]; if (c === "*" || c === "/") { i++; const b = pow(), z = a; a = c === "*" ? e => z(e) * b(e) : e => z(e) / b(e); } else if (c !== undefined && !"+-)".includes(c)) { const b = pow(), z = a; a = e => z(e) * b(e); } else return a; } };
      const sum = () => { let s = 1; if (u[i] === "-") { s = -1; i++; } else if (u[i] === "+") i++; const f0 = prod(); let a = e => s * f0(e); while (u[i] === "+" || u[i] === "-") { const g = u[i++] === "+" ? 1 : -1, b = prod(), z = a; a = e => z(e) + g * b(e); } return a; };
      const f = sum(); if (i < u.length) throw 1; return f; };
    try { if (!rels.length) return {rel: "", f: side(t)}; const [a, b] = t.split(/[≥≤=<>]/), A = side(a), B = side(b), up = "≤<".includes(rels[0]); return {rel: rels[0], f: up ? e => B(e) - A(e) : e => A(e) - B(e), lhs: A}; } catch (e) { return {err: "I can't read that yet. Check for a missing piece, or use the buttons."}; }
  }
  const PTS = [[7.3, 2.1, 5.7, 1.3, 2.2, .6], [31.2, 11.9, 3.4, 8.8, 5.1, 3.9], [53.6, 4.7, 17.1, 2.9, .8, 7.7], [90.1, 40.3, 6.6, 12.2, 9.4, 1.9], [14.8, 26.5, 9.2, 33.7, 4.3, 12.6], [2.6, .9, 1.7, .4, 6.2, 5.3]];
  const ratio = (f, g, vars) => { let r = null; for (const p of PTS) { const e = {}; vars.forEach((v, i) => e[v] = p[i]); const a = f(e), b = g(e); if (!isFinite(a) || !isFinite(b)) continue; if (Math.abs(b) < 1e-7) { if (Math.abs(a) > 1e-6) return null; continue; } const k = a / b; if (r === null) r = k; else if (Math.abs(k - r) > 1e-5 * Math.max(1, Math.abs(r))) return null; } return r && Math.abs(r) > 1e-9 ? r : null; };
  /* {ok} or {ok:false, msg} for a typed line against the target and the slips we expect */
  function judge(src, q) {
    const T = parse(q.a, q.v), Y = parse(src, q.v); if (Y.err) return {ok: false, soft: true, msg: Y.err};
    const M$ = (q.w || []).map(([s, m]) => [parse(s, q.v), m]).filter(x => !x[0].err), hit = exact => { for (const [M, m] of M$) { const k = !T.rel ? (Y.rel ? null : ratio(Y.f, M.f, q.v)) : Y.rel ? ratio(Y.f, M.f, q.v) : M.lhs && ratio(Y.f, M.lhs, q.v); if (k && (Math.abs(k - 1) < 1e-6 || (!exact && k > 0 && T.rel && Y.rel))) return m; } };
    if (!T.rel) { if (Y.rel) return {ok: false, msg: "Only write what he's left with here. No ≥ or = this time."}; if (Math.abs((ratio(Y.f, T.f, q.v) || 0) - 1) < 1e-6) return {ok: true}; }
    else if (!Y.rel) { const r = ratio(Y.f, T.lhs, q.v), w = ratio(Y.f, T.f, q.v); if ((r && Math.abs(r - 1) < 1e-6) || (w && Math.abs(w - 1) < 1e-6)) return {ok: false, msg: "That side is right. Now finish it: what does it have to be compared with?"}; }
    else { const r = ratio(Y.f, T.f, q.v); if (r) { if (T.rel === "=") return Y.rel === "=" ? {ok: true} : {ok: false, msg: "Right pieces. This one is exactly equal, so use =."}; if (Y.rel === "=") return {ok: false, msg: `Right pieces, but “=” only covers the case where it's a tie. Being better off counts too, so use ${T.rel}.`}; if (r < 0) return {ok: false, msg: hit(true) || "Right pieces, but the sign points the wrong way."}; if ("<>".includes(Y.rel)) return {ok: false, msg: `Nearly. A tie counts as a yes in this module, so use ${T.rel}.`}; return {ok: true}; } }
    const m = hit(true) || hit(false); if (m) return {ok: false, msg: m};
    if (T.rel && Y.rel) { const d = PTS.map(p => { const e = {}; q.v.forEach((v, i) => e[v] = p[i]); return Y.f(e) - T.f(e); }); if (d.every(x => Math.abs(x - d[0]) < 1e-6)) return {ok: false, msg: "The symbols are all right. Check the plain numbers: is that what it says in the story?"}; }
    if (/√/.test(q.a) && !/√|sqrt|root/i.test(src)) return {ok: false, msg: "There's no √ in it. How the pay <b>feels</b> needs a √."};
    if (T.rel && !Y.rel) return {ok: false, msg: "It isn't finished. It needs a ≥, ≤ or =, and something to compare with."};
    return {ok: false, msg: ""};
  }
  const mention = (q, v) => { if (v.trim().split(/\s+/).length < 5) return {ok: false, miss: ["Write a full sentence, as you would in the exam."]}; const bad = (q.bad || []).find(([re]) => re.test(v)); if (bad) return {ok: false, miss: [bad[1]]}; const miss = q.need.filter(([re]) => !re.test(v)).map(x => x[1]); return {ok: !miss.length, miss}; };

  /* one typed line, with buttons for the symbols and a live preview */
  function lineBox(el, q, title, go, label) {
        const coarse = matchMedia("(pointer:coarse)").matches, rel = /[≥≤]/.test(q.a), keys = [...(q.v.length ? q.v : []), ...(/√/.test(q.a) || /^[wt]/.test(q.v[0]) ? ["√"] : []), ...(/[½¼¾]/.test(q.a) ? (/[¼¾]/.test(q.a) || /^t_[HL]$/.test(q.v[0]) ? ["½", "¼", "¾"] : ["½"]) : []), "+", "−", ...(/\(/.test(q.a) ? ["(", ")"] : []), "≥", "≤", "="], dig = coarse ? [..."1234567890"] : [];
        el.innerHTML = `<h2 class="q">${f(title)}</h2><form class="typed" novalidate><input id="ln" class="tex" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" ${coarse ? 'inputmode="none"' : ""} aria-label="Your line" placeholder="${coarse ? "Tap the pieces" : "Type it or tap the pieces"}"><button class="btn">${label}</button></form><p class="tex live" id="live" aria-hidden="true"></p><div class="keys">${keys.map(k => `<button type="button" data-k="${k}">${f(k)}</button>`).join("")}<button type="button" data-k="del" aria-label="Delete">⌫</button></div>${dig.length ? `<div class="keys">${dig.map(k => `<button type="button" data-k="${k}">${k}</button>`).join("")}</div>` : ""}`;
        const inp = $("#ln"), live = () => { $("#live").innerHTML = inp.value ? f(inp.value.replace(/>=/g, "≥").replace(/<=/g, "≤").replace(/-/g, "−").replace(/sqrt/gi, "√").replace(/\b1\/2/g, "½").replace(/([wtPq])_?([HL])/gi, (_, a, z) => a + "_" + z.toUpperCase())) : ""; };
        if (!coarse) inp.focus({preventScroll: true}); inp.oninput = live;
        el.querySelectorAll("[data-k]").forEach(x => { x.onmousedown = e => e.preventDefault(); x.onclick = () => { if (inp.disabled) return; const a = inp.selectionStart ?? inp.value.length, z = inp.selectionEnd ?? a, k = x.dataset.k; let v = inp.value, c = a; if (k === "del") { const n = a === z ? (/_[HL12]$/.test(v.slice(0, a)) ? 3 : / . $/.test(v.slice(0, a)) ? 3 : 1) : 0; v = v.slice(0, Math.max(0, a - n)) + v.slice(z); c = Math.max(0, a - n); } else { const t = "+−≥≤=".includes(k) ? " " + k + " " : k; v = v.slice(0, a) + t + v.slice(z); c = a + t.length; } inp.value = v; inp.focus({preventScroll: true}); inp.setSelectionRange(c, c); live(); }; });
        el.querySelector("form").onsubmit = e => { e.preventDefault(); go(inp.value); };
  }

