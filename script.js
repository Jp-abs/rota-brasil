/* ==========================================================
   Rota Brasil – Scripts
   0. Conteúdo: cartões, galeria e janela de detalhes (dados em destinos.js)
   1. Acessibilidade (painel retrátil, tema, contraste, fonte, animações)
   2. Abas de pesquisa + filtro de cartões
   3. Carrossel
   4. Validação do formulário de contato
   5. Login e criação de conta (simulados)
   ========================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* Armazenamento seguro (pode falhar em modo privado) */
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function drop(k) { try { localStorage.removeItem(k); } catch (e) {} }

  /* Cria elementos sem usar innerHTML (mais seguro). attrs.text vira textContent. */
  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) {
      if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }

  function prefereMenosMovimento() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
           root.getAttribute("data-motion") === "reduced";
  }

  /* ---------- 0. CONTEÚDO (cartões, galeria, detalhes) ---------- */
  var DESTINOS = window.DESTINOS || [];
  var FAIXAS = window.FAIXAS || {};
  var cardsEl = $("#cards");
  var slidesEl = $("#slides");

  if (cardsEl) {
    DESTINOS.forEach(function (d) {
      cardsEl.appendChild(el("article", {
        "class": "card",
        "data-nome": d.busca || d.nome,
        "data-regiao": d.regiao,
        "data-exp": d.exp,
        "data-orc": d.orc
      }, [
        el("img", { src: d.img, alt: d.alt, loading: "lazy" }),
        el("div", { "class": "card-body" }, [
          el("span", { "class": "tag", text: d.regiao + " • " + d.expRotulo }),
          el("h3", { text: d.nome }),
          el("p", { text: d.resumo }),
          el("p", { "class": "card-meta", text: "Melhor época: " + d.epocaCurta }),
          el("button", {
            "class": "btn btn-primary",
            type: "button",
            "data-detalhes": d.id,
            "aria-haspopup": "dialog",
            "aria-label": "Ver detalhes e hotéis de " + d.nome,
            text: "Ver detalhes e hotéis"
          })
        ])
      ]));
    });
  }

  if (slidesEl) {
    DESTINOS.forEach(function (d, i) {
      slidesEl.appendChild(el("figure", {
        "class": "slide",
        role: "group",
        "aria-roledescription": "slide",
        "aria-label": (i + 1) + " de " + DESTINOS.length
      }, [
        el("img", { src: d.img, alt: d.alt }),
        el("figcaption", {}, [
          el("h3", { text: d.nome }),
          el("p", { text: d.legenda })
        ])
      ]));
    });
  }

  /* Janela de detalhes (<dialog>): foco preso, Esc fecha e o foco volta ao botão */
  var dlg = $("#dialogo-destino");
  var dlgCorpo = $("#dialogo-corpo");

  function montarHotel(h) {
    var faixa = FAIXAS[h.faixa] || h.faixa;
    return el("article", { "class": "hotel" }, [
      el("h4", { text: h.nome }),
      el("p", { "class": "hotel-meta", text: h.tipo + " • " + faixa }),
      el("p", { text: h.desc }),
      el("ul", { "aria-label": "Comodidades de " + h.nome }, (h.itens || []).map(function (t) {
        return el("li", { text: t });
      }))
    ]);
  }

  function montarDetalhes(d) {
    var info = [
      ["Estado", d.local],
      ["Melhor época", d.epoca],
      ["Como chegar", d.chegar],
      ["Duração sugerida", d.duracao],
      ["Clima", d.clima],
      ["Custo médio", FAIXAS[d.orc] || d.orc]
    ];
    return [
      el("img", { "class": "dialogo-img", src: d.img, alt: d.alt }),
      el("div", { "class": "dialogo-conteudo" }, [
        el("span", { "class": "tag", text: d.regiao + " • " + d.expRotulo }),
        el("h2", { id: "dialogo-titulo", text: d.nome }),
        el("p", { text: d.sobre }),
        el("dl", { "class": "info-lista" }, info.map(function (par) {
          return el("div", {}, [el("dt", { text: par[0] }), el("dd", { text: par[1] })]);
        })),
        el("h3", { text: "O que fazer" }),
        el("ul", { "class": "lista-fazer" }, d.fazer.map(function (t) { return el("li", { text: t }); })),
        el("p", { "class": "dica" }, [el("strong", { text: "Dica: " }), d.dica]),
        el("h3", { text: "Onde ficar" }),
        el("p", { "class": "hint", text: "Faixas de preço aproximadas. Confira valores e disponibilidade no site oficial de cada hospedagem." }),
        el("div", { "class": "hoteis" }, d.hoteis.map(montarHotel)),
        el("p", { "class": "dialogo-acoes" }, [
          el("a", { "class": "btn btn-accent", href: "#contato", "data-fechar": "1", text: "Falar com a gente sobre este destino" })
        ])
      ])
    ];
  }

  function abrirDetalhes(id) {
    var d = DESTINOS.filter(function (x) { return x.id === id; })[0];
    if (!d || !dlg) return;
    dlgCorpo.textContent = "";
    montarDetalhes(d).forEach(function (n) { dlgCorpo.appendChild(n); });
    if (typeof dlg.showModal === "function") dlg.showModal(); else dlg.setAttribute("open", "");
    dlg.scrollTop = 0;
  }
  function fecharDetalhes() {
    if (!dlg) return;
    if (typeof dlg.close === "function") dlg.close(); else dlg.removeAttribute("open");
  }

  if (cardsEl && dlg) {
    cardsEl.addEventListener("click", function (e) {
      var b = e.target.closest("[data-detalhes]");
      if (b) abrirDetalhes(b.getAttribute("data-detalhes"));
    });
    $("#dialogo-fechar").addEventListener("click", fecharDetalhes);
    /* clique fora da janela (no fundo escuro) também fecha */
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) fecharDetalhes();
    });
    /* o link "Falar com a gente" fecha a janela antes de rolar até o contato */
    dlgCorpo.addEventListener("click", function (e) {
      if (e.target.closest("[data-fechar]")) fecharDetalhes();
    });
  }

  /* ---------- 1. ACESSIBILIDADE ---------- */
  var FONT_MIN = 80, FONT_MAX = 150, FONT_STEP = 10;
  var fontSize = parseInt(load("rb-font"), 10) || 100;

  /* Painel retrátil: começa escondido e só aparece ao clicar em "Acessibilidade" */
  var btnA11y = $("#btn-a11y");
  var painelA11y = $("#painel-a11y");
  function mostrarPainel(abrir) {
    painelA11y.hidden = !abrir;
    btnA11y.setAttribute("aria-expanded", String(abrir));
  }
  if (btnA11y && painelA11y) {
    btnA11y.addEventListener("click", function () { mostrarPainel(painelA11y.hidden); });
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || painelA11y.hidden) return;
      if (dlg && dlg.open) return;
      mostrarPainel(false);
      btnA11y.focus();
    });
  }

  function syncButtons() {
    var dark = root.getAttribute("data-theme") === "dark";
    var bt = $("#btn-theme");
    if (bt) {
      bt.setAttribute("aria-pressed", String(dark));
      bt.firstElementChild.textContent = dark ? "☀️" : "🌙";
      bt.lastElementChild.textContent = dark ? "Modo claro" : "Modo escuro";
    }
    var bc = $("#btn-contrast");
    if (bc) bc.setAttribute("aria-pressed", String(root.getAttribute("data-contrast") === "high"));
    var bm = $("#btn-motion");
    if (bm) bm.setAttribute("aria-pressed", String(root.getAttribute("data-motion") === "reduced"));
  }

  function setFont(v) {
    fontSize = Math.max(FONT_MIN, Math.min(FONT_MAX, v));
    root.style.setProperty("--font-size-base", fontSize + "%");
    save("rb-font", String(fontSize));
  }

  var btnTheme = $("#btn-theme");
  if (btnTheme) btnTheme.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    save("rb-theme", next);
    syncButtons();
  });

  var btnContrast = $("#btn-contrast");
  if (btnContrast) btnContrast.addEventListener("click", function () {
    if (root.getAttribute("data-contrast") === "high") {
      root.removeAttribute("data-contrast"); drop("rb-contrast");
    } else {
      root.setAttribute("data-contrast", "high"); save("rb-contrast", "high");
    }
    syncButtons();
  });

  var btnMotion = $("#btn-motion");
  if (btnMotion) btnMotion.addEventListener("click", function () {
    if (root.getAttribute("data-motion") === "reduced") {
      root.removeAttribute("data-motion"); drop("rb-motion");
    } else {
      root.setAttribute("data-motion", "reduced"); save("rb-motion", "reduced");
      pauseCarousel(true);
    }
    syncButtons();
  });

  var fUp = $("#btn-font-up"), fDown = $("#btn-font-down");
  if (fUp) fUp.addEventListener("click", function () { setFont(fontSize + FONT_STEP); });
  if (fDown) fDown.addEventListener("click", function () { setFont(fontSize - FONT_STEP); });

  var btnReset = $("#btn-reset");
  if (btnReset) btnReset.addEventListener("click", function () {
    ["rb-theme", "rb-contrast", "rb-motion", "rb-font"].forEach(drop);
    root.removeAttribute("data-theme");
    root.removeAttribute("data-contrast");
    root.removeAttribute("data-motion");
    fontSize = 100; root.style.removeProperty("--font-size-base");
    syncButtons();
  });

  syncButtons();

  /* ---------- 2. ABAS + FILTRO ---------- */
  var tabs = $$('[role="tab"]');
  function activateTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      $("#" + t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { activateTab(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") n = tabs[0];
      if (e.key === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); activateTab(n, true); }
    });
  });

  function normalize(s) {
    /* NFD separa as letras dos acentos; ̀-ͯ é a faixa dos acentos */
    return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").trim();
  }

  var cards = $$("#cards .card");
  $$(".search-form").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = normalize(form.q && form.q.value);
      var regiao = form.regiao ? form.regiao.value : "";
      var exp = form.exp ? form.exp.value : "";
      var orc = form.orc ? form.orc.value : "";
      var shown = 0;
      cards.forEach(function (c) {
        var ok = (!q || normalize(c.dataset.nome).indexOf(q) > -1) &&
                 (!regiao || c.dataset.regiao === regiao) &&
                 (!exp || c.dataset.exp === exp) &&
                 (!orc || c.dataset.orc === orc);
        c.hidden = !ok;
        if (ok) shown++;
      });
      $("#sem-resultados").hidden = shown !== 0;
      $("#status-busca").textContent = shown + (shown === 1 ? " destino encontrado." : " destinos encontrados.");
      $("#destinos").scrollIntoView({ behavior: prefereMenosMovimento() ? "auto" : "smooth" });
    });
  });

  /* ---------- 3. CARROSSEL ---------- */
  var current = 0, timer = null, paused = false;
  var slideCount = slidesEl ? slidesEl.children.length : 0;
  var dotsEl = $("#car-dots");
  var pauseBtn = $("#car-pause");

  function goTo(i) {
    current = (i + slideCount) % slideCount;
    slidesEl.style.transform = "translateX(-" + (current * 100) + "%)";
    $$(".car-dot").forEach(function (d, k) {
      if (k === current) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
    });
  }
  function startTimer() {
    stopTimer();
    if (!paused) timer = setInterval(function () { goTo(current + 1); }, 5000);
  }
  function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
  function pauseCarousel(p) {
    paused = p;
    if (pauseBtn) {
      pauseBtn.setAttribute("aria-pressed", String(p));
      pauseBtn.textContent = p ? "▶ Reproduzir" : "⏸ Pausar";
    }
    if (slidesEl) slidesEl.setAttribute("aria-live", p ? "polite" : "off");
    if (p) stopTimer(); else startTimer();
  }

  if (slidesEl && slideCount > 0) {
    for (var i = 0; i < slideCount; i++) {
      (function (k) {
        var d = document.createElement("button");
        d.type = "button"; d.className = "car-dot";
        d.setAttribute("aria-label", "Ir para o slide " + (k + 1));
        d.addEventListener("click", function () { goTo(k); startTimer(); });
        dotsEl.appendChild(d);
      })(i);
    }
    $("#car-prev").addEventListener("click", function () { goTo(current - 1); startTimer(); });
    $("#car-next").addEventListener("click", function () { goTo(current + 1); startTimer(); });
    pauseBtn.addEventListener("click", function () { pauseCarousel(!paused); });
    var car = slidesEl.parentElement;
    car.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { goTo(current - 1); startTimer(); }
      if (e.key === "ArrowRight") { goTo(current + 1); startTimer(); }
    });
    car.addEventListener("mouseenter", stopTimer);
    car.addEventListener("mouseleave", startTimer);
    car.addEventListener("focusin", stopTimer);
    car.addEventListener("focusout", startTimer);
    goTo(0);
    pauseCarousel(prefereMenosMovimento());
  }

  /* ---------- 4. FORMULÁRIO DE CONTATO ---------- */
  function setError(input, msgEl, msg) {
    msgEl.textContent = msg;
    if (msg) input.setAttribute("aria-invalid", "true"); else input.removeAttribute("aria-invalid");
    return !msg;
  }
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var formC = $("#form-contato");
  if (formC) {
    formC.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = formC.elements;
      var results = [
        setError(f.nome, $("#e-nome"), f.nome.value.trim().length < 3 ? "Informe seu nome completo (mínimo 3 letras)." : ""),
        setError(f.email, $("#e-email"), !emailRe.test(f.email.value.trim()) ? "Informe um e-mail válido, como nome@exemplo.com." : ""),
        setError(f.msg, $("#e-msg"), f.msg.value.trim().length < 10 ? "Escreva uma mensagem com pelo menos 10 caracteres." : ""),
        setError(f.aceite, $("#e-aceite"), !f.aceite.checked ? "É necessário concordar para enviar." : "")
      ];
      var st = $("#form-status");
      if (results.every(Boolean)) {
        st.textContent = "Mensagem enviada com sucesso! Responderemos em breve.";
        st.className = "form-status ok";
        formC.reset();
      } else {
        st.className = "form-status"; st.textContent = "";
        var firstBad = formC.querySelector('[aria-invalid="true"]');
        if (firstBad) firstBad.focus();
      }
    });
  }

  /* ---------- 5. LOGIN E CRIAÇÃO DE CONTA (SIMULADOS) ---------- */
  /* Botões "Mostrar/Ocultar" de todos os campos de senha */
  $$(".pw-wrap").forEach(function (wrap) {
    var input = $("input", wrap), btn = $("button", wrap);
    if (!input || !btn) return;
    var nome = btn.getAttribute("data-nome") || "senha";
    btn.addEventListener("click", function () {
      var mostrar = input.type === "password";
      input.type = mostrar ? "text" : "password";
      btn.textContent = mostrar ? "Ocultar" : "Mostrar";
      btn.setAttribute("aria-label", (mostrar ? "Ocultar " : "Mostrar ") + nome);
    });
  });

  var formL = $("#form-login");
  if (formL) {
    formL.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = formL.elements;
      var a = setError(f.email, $("#le-email"), !emailRe.test(f.email.value.trim()) ? "Informe um e-mail válido." : "");
      var b = setError(f.senha, $("#le-senha"), f.senha.value.length < 6 ? "A senha deve ter pelo menos 6 caracteres." : "");
      var st = $("#login-status");
      if (a && b) {
        /* Simulação: em um sistema real a autenticação ocorreria no servidor. */
        st.textContent = "Login realizado! Redirecionando para a página inicial…";
        st.className = "form-status ok";
        setTimeout(function () { window.location.href = "index.html"; }, 1500);
      } else {
        st.className = "form-status"; st.textContent = "";
        var bad = formL.querySelector('[aria-invalid="true"]');
        if (bad) bad.focus();
      }
    });
  }

  /* Senha forte o bastante para o cadastro: 8+ caracteres, com letras e números */
  function senhaValida(s) {
    return s.length >= 8 && /[a-zA-ZÀ-ÿ]/.test(s) && /\d/.test(s);
  }

  var formR = $("#form-cadastro");
  if (formR) {
    formR.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = formR.elements;
      var senha = f.senha.value;
      var confirma = f.confirma.value;
      var msgConfirma = "";
      if (!confirma) msgConfirma = "Repita a senha para confirmar.";
      else if (confirma !== senha) msgConfirma = "As senhas não são iguais.";
      var results = [
        setError(f.nome, $("#re-nome"), f.nome.value.trim().length < 3 ? "Informe seu nome completo (mínimo 3 letras)." : ""),
        setError(f.email, $("#re-email"), !emailRe.test(f.email.value.trim()) ? "Informe um e-mail válido, como nome@exemplo.com." : ""),
        setError(f.senha, $("#re-senha"), !senhaValida(senha) ? "A senha deve ter pelo menos 8 caracteres, com letras e números." : ""),
        setError(f.confirma, $("#re-confirma"), msgConfirma),
        setError(f.aceite, $("#re-aceite"), !f.aceite.checked ? "É necessário aceitar os termos para criar a conta." : "")
      ];
      var st = $("#cadastro-status");
      if (results.every(Boolean)) {
        /* Simulação: nada é enviado nem guardado (a senha nunca é armazenada). */
        st.textContent = "Conta criada com sucesso! Redirecionando para o login…";
        st.className = "form-status ok";
        formR.reset();
        setTimeout(function () { window.location.href = "login.html"; }, 1800);
      } else {
        st.className = "form-status"; st.textContent = "";
        var bad = formR.querySelector('[aria-invalid="true"]');
        if (bad) bad.focus();
      }
    });
  }
})();
