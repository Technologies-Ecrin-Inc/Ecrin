const $ = (s) => document.querySelector(s),
  app = $("main"),
  mode = $("#mode");
let fr = false,
  light = false,
  hide = false,
  timer;
const T = (a, b) => (fr ? b : a);
const icons = {
  back: "M15 5l-7 7 7 7",
  eye: "M2 12Q12 -2 22 12Q12 26 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0",
  lock: "M6 10h12v10H6zM8 10V7a4 4 0 0 1 8 0v3M12 14v2",
  shield: "M12 2l8 3v6q0 7-8 11-8-4-8-11V5zM9 12l2 2 4-5",
  down: "M12 3v17m-7-7 7 7 7-7",
  plus: "M5 12h14M12 5v14",
  go: "M10 6l6 6-6 6",
  rules:
    "M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0M13 17a2 2 0 1 1 4 0 2 2 0 1 1-4 0",
  key: "M10 14a6 6 0 1 1 4 1l-2 2h-3v3H4v-4l5-5M16 8h.2",
  undo: "M4 10h10a5 5 0 0 1 0 10H9M9 5l-5 5 5 5",
  up: "M6 18 18 6M7 6h11v11",
  heir: "M12 2l9 5-9 5-9-5zM3 12l9 5 9-5M3 17l9 5 9-5",
  clock: "M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",
  closed: "M4 4l16 16M3 12q2-4 5-5M11 5q7 0 11 7l-3 4M3 12q5 8 12 6",
};
function I(k, w = 20) {
  return (
    '<svg width="' +
    w +
    '" height="' +
    w +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
    icons[k] +
    '"/></svg>'
  );
}
const coin = (k) =>
  '<span class="coin">' +
  (k == "eth"
    ? '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="16" fill="#627EEA"></circle><path d="M16 4.5v8.6l7.3 3.3z" fill="#fff" fill-opacity=".6"></path><path d="M16 4.5L8.7 16.4l7.3-3.3z" fill="#fff"></path><path d="M16 21.9v5.6l7.3-10.1z" fill="#fff" fill-opacity=".6"></path><path d="M16 27.5v-5.6l-7.3-4.5z" fill="#fff"></path><path d="M16 20.6l7.3-4.2-7.3-3.3z" fill="#fff" fill-opacity=".2"></path><path d="M8.7 16.4l7.3 4.2v-7.5z" fill="#fff" fill-opacity=".6"></path></svg>'
    : '<svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="16" r="16" fill="#2775CA"></circle><g fill="none" stroke="#fff" stroke-linecap="round"><path stroke-width="1.7" d="M12.6 7.4a9.4 9.4 0 0 0 0 17.2M19.4 7.4a9.4 9.4 0 0 1 0 17.2"></path><path stroke-width="1.9" d="M16 8.6v14.8M19.3 12.6c-.4-1.3-1.6-2.1-3.3-2.1-1.9 0-3.3 1-3.3 2.5 0 3.6 6.8 2 6.8 5.9 0 1.6-1.5 2.7-3.5 2.7-1.9 0-3.3-.9-3.7-2.4"></path></g></svg>') +
  "</span>";
const btn = (s, k = "", p = false) =>
  '<button class="btn ' +
  (p ? "primary" : "") +
  '">' +
  (k ? I(k, 17) : "") +
  s +
  "</button>";
const actions = (s) => '<div class="actions">' + s + "</div>";
const section = (title, info, body, cls = "") =>
  '<section class="' +
  cls +
  '"><div class="pair"><h2>' +
  title +
  '</h2><span class="dim">' +
  info +
  "</span></div>" +
  body +
  "</section>";
function row(k, title, sub = "", value = "", meta = "", cls = "") {
  return (
    '<button class="cell ' +
    cls +
    '">' +
    (k == "eth" || k == "usdc"
      ? coin(k)
      : '<span class="badge">' + I(k, 19) + "</span>") +
    '<span class="stack grow"><b>' +
    title +
    "</b>" +
    (sub ? "<small>" + sub + "</small>" : "") +
    "</span>" +
    (value
      ? '<span class="stack right"><b>' +
        value +
        "</b><small>" +
        meta +
        "</small></span>"
      : '<span class="chev">' + I("go", 16) + "</span>") +
    "</button>"
  );
}
const gem =
  '<svg class="gem" viewBox="0 0 390 270" fill="none"><defs><radialGradient id="bloom"><stop stop-color="var(--fill)" stop-opacity=".21"/><stop offset="1" stop-color="var(--fill)" stop-opacity="0"/></radialGradient><linearGradient id="edge" x2=".9" y2=".7"><stop stop-color="var(--edge)"/><stop offset=".44" stop-color="var(--rim)"/><stop offset=".8" stop-color="var(--edge)"/><stop offset="1" stop-color="var(--rim)"/></linearGradient><path id="d" pathLength="100" d="M195 12Q202 12 210 21L302 120Q315 135 302 150L210 249Q195 267 180 249L88 150Q75 135 88 120L180 21Q188 12 195 12Z"/></defs><ellipse cx="195" cy="135" rx="180" ry="135" fill="url(#bloom)"/><g stroke="url(#edge)"><use href="#d" opacity=".11" transform="translate(-15.6 -10.8) scale(1.08)"/><use href="#d" opacity=".22" transform="translate(-7.8 -5.4) scale(1.04)"/><use href="#d" opacity=".09" stroke-width="4"/><use href="#d" stroke-width="1.15"/><use href="#d" opacity=".21" transform="translate(11.7 8.1) scale(.94)"/></g><use class="edgeTint" href="#d" stroke="var(--accent)" stroke-width="1.15" stroke-dasharray="12 88" stroke-dashoffset="-43" opacity=".9"/><use class="spark" href="#d" stroke="var(--rim)" stroke-linecap="round" stroke-width="2" stroke-dasharray="5 95"/><use class="spark glint" href="#d" stroke-linecap="round"/></svg>';
// All examples are local. Nothing is signed, sent or persisted.
let more = false,
  detail = true,
  expanded = {},
  outcomes = {};
function redraw() {
  const open = [...app.querySelectorAll(".rule button")].map(
    (b) => b.getAttribute("aria-expanded") === "true",
  );
  const oldY = scrollY;
  render();
  app.querySelectorAll(".rule button").forEach((b, i) => {
    if (open[i]) {
      b.nextElementSibling.hidden = false;
      b.setAttribute("aria-expanded", "true");
    }
  });
  scrollTo(0, oldY);
  syncHeader();
}
icons.limit = "M3 18h18M5 14v-3m7 3V7m7 7V3";
icons.contacts =
  "M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M2 20v-2q0-4 6-4t6 4v2M16 5q6 3 0 6M17 14q5 0 5 5";
icons.diamond = "M12 1 21 12 12 23 3 12zM12 8l3 4-3 4-3-4z";
icons.check = "M4 12l5 5L20 6";
function syncHeader() {
  const y = Math.max(
      0,
      -app.getBoundingClientRect().top + $("nav").offsetHeight,
    ),
    clamp = (v) => Math.min(1, Math.max(0, v));
  app.style.setProperty(
    "--q",
    clamp(y / Math.max(155, ($(".stage")?.offsetHeight || 256) * 0.78)),
  );
  app.style.setProperty("--fold", clamp((y - 75) / 85));
}
addEventListener("scroll", syncHeader, { passive: true });
addEventListener("resize", syncHeader);
let cancelledAfterWait = false;
let changing = false;
function move(n) {
  if (changing) return;
  const from = mode.selectedIndex;
  cancelledAfterWait = from === 2 && n === 16;
  const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
  function change() {
    if (mode.selectedIndex !== from) return;
    mode.selectedIndex = n;
    render();
    syncHeader();
  }
  if (document.startViewTransition && !reduce) {
    changing = true;
    const tr = document.startViewTransition(change);
    tr.finished.finally(() => {
      changing = false;
    });
    tr.ready.catch(() => {});
  } else change();
}

function render() {
  const prev = app.dataset.state;
  app.dataset.state = mode.selectedIndex < 0 ? 1 : mode.selectedIndex;
  app.toggleAttribute("data-still", prev === app.dataset.state);

  const n = mode.selectedIndex < 0 ? 1 : mode.selectedIndex;
  mode.innerHTML = T(
    [
      "Protected",
      "Pending",
      "Ready",
      "Frozen",
      "Rescue out",
      "Rescue in",
      "Heir claim",
      "Check-in",
      "Upgrade",
      "Upgrading",
      "No Safe",
      "Empty Safe",
      "Multiple networks",
      "Unavailable",
      "Finish rescue",
      "Finish upgrade",
      "Cancelled",
      "Released",
      "Just protected",
    ],
    [
      "Protégé",
      "En attente",
      "Prêt",
      "Gelé",
      "Sauvetage sortant",
      "Sauvetage entrant",
      "Réclamation",
      "Présence",
      "Mise à niveau",
      "Migration",
      "Sans Safe",
      "Safe vide",
      "Plusieurs réseaux",
      "Indisponible",
      "Terminer le transfert",
      "Terminer la migration",
      "Annulé",
      "Libéré",
      "Dépôt confirmé",
    ],
  )
    .map(
      (s, i) => "<option " + (i == n ? "selected" : "") + ">" + s + "</option>",
    )
    .join("");
  document.documentElement.lang = fr ? "fr" : "en";
  $("#lang").textContent = fr ? "EN" : "FR";
  $("#theme").textContent = light ? T("Dark", "Sombre") : T("Light", "Clair");
  $("aside").textContent = T(
    "Design preview · Sample balances",
    "Aperçu · Soldes fictifs",
  );
  const hidden = "••••",
    mask = (v) => (hide ? hidden : v),
    money = (v) =>
      mask(
        new Intl.NumberFormat(fr ? "fr-CA" : "en-US", {
          style: "currency",
          currency: "USD",
          currencyDisplay: "narrowSymbol",
        }).format(v),
      ),
    pending = n == 1 || n == 2 || n == 12,
    urgent = n === 9 || (n >= 3 && n <= 7) || n === 14 || n === 15,
    empty = n == 10 || n == 11,
    multi = n == 12;
  const ethReleased = n === 17,
    usdcReleased = multi && outcomes.usdc === 17;
  const total = ethReleased ? 4240 : usdcReleased ? 4460 : 4580;
  const amount = n === 13 || empty ? "Safe" : money(total);
  const head =
    '<header><button id="return" aria-label="Back to top">' +
    I("back", 23) +
    '</button><h1>Safe</h1><div class="compact" aria-hidden="true">' +
    I("diamond", 19) +
    amount +
    '</div><button id="privacy" aria-label="' +
    T("Hide or show balances", "Masquer ou afficher les soldes") +
    '">' +
    I(hide ? "closed" : "eye") +
    "</button></header>";
  app.className = [
    light ? "light" : "",
    "",
    n === 3
      ? "ice"
      : pending && n !== 2 && !(multi && outcomes.eth)
        ? "amber"
        : [2, 16, 18].includes(n)
          ? "mint"
          : "",
    hide ? "privacy" : "",
    empty ? "intro" : "",
  ].join(" ");

  function notice(title, b, action = "", info = "", t = "waiting") {
    return (
      '<article class="surface notice"><div class="line"><b>' +
      title +
      '</b><span class="' +
      t +
      '">' +
      info +
      "</span></div><p>" +
      b +
      "</p>" +
      (action ? actions(btn(action, "", true)) : "") +
      "</article>"
    );
  }
  if (n == 13) {
    app.innerHTML =
      head +
      notice(
        T("Safe balance unavailable", "Solde indisponible"),
        T(
          "Check your connection and try again.",
          "Vérifiez votre connexion et réessayez.",
        ),
        T("Retry", "Réessayer"),
      );
    return;
  }
  const delay = multi
    ? T("Delays vary by network", "Délais selon le réseau")
    : T("24 h withdrawal delay", "Délai de retrait de 24 h");
  let status = empty
    ? n == 10
      ? T("No Safe yet", "Aucun Safe")
      : T("Empty Safe", "Safe vide")
    : n == 3
      ? T("Ethereum frozen", "Ethereum gelé")
      : delay;
  let html =
    head +
    '<div class="stage">' +
    gem +
    '<div class="inside"><span class="label">' +
    I("lock", 12) +
    T("In your Safe", "Dans votre Safe") +
    '</span><div class="sum">' +
    (hide
      ? hidden
      : empty
        ? T("$0<small>.00</small>", "0<small>,00 $</small>")
        : usdcReleased
          ? T("$4,460<small>.00</small>", "4 460<small>,00 $</small>")
          : n === 17
            ? T("$4,240<small>.00</small>", "4 240<small>,00 $</small>")
            : T("$4,580<small>.00</small>", "4 580<small>,00 $</small>")) +
    '</div></div></div><div class="mid status">' +
    (empty ? "" : I(n == 3 ? "lock" : "clock", 15)) +
    status +
    "</div>";
  let protect = btn(T("Protect more", "Protéger"), "shield", true),
    withdraw = btn(T("Withdraw", "Retirer"), "down");
  if (!urgent && !empty) html += actions(protect + withdraw);
  if (empty)
    html =
      head +
      '<div class="stage">' +
      gem +
      '<div class="inside">' +
      I("shield", 52) +
      '</div></div><div class="heroText"><h2>' +
      T("Give yourself time to reconsider.", "Prenez le temps de réfléchir.") +
      "</h2><p>" +
      (n === 10
        ? T(
            "Choose a withdrawal delay. Cancel any time before release.",
            "Choisissez un délai de retrait. Annulez avant la libération.",
          )
        : T(
            "Your Safe is open. Move funds here to protect them with a 24 h delay.",
            "Votre Safe est ouvert. Protégez vos fonds avec un délai de 24 h.",
          )) +
      "</p>" +
      actions(
        '<button class="btn primary" data-go="' +
          (n == 10 ? 11 : 18) +
          '">' +
          I("shield", 18) +
          (n == 10
            ? T("Open my Safe", "Ouvrir mon Safe")
            : T("Protect funds", "Protéger des fonds")) +
          "</button>",
      ) +
      "</div>";

  if (n == 3)
    html += notice(
      T("Funds cannot leave", "Fonds bloqués"),
      T(
        "Ethereum is frozen until 24 Dec at 14:00. Check the freeze in Rules.",
        "Ethereum est gelé jusqu’au 24 déc. à 14 h. Consultez les règles.",
      ),
      T("View rules", "Voir les règles"),
      "",
      "flag",
    );
  if (n == 4)
    html += notice(
      T("Your Safe is being moved", "Transfert du Safe"),
      T(
        "To 0x71F2…be01 with your rescue key. Withdrawals and looser rules are blocked. You or your watcher can stop this move.",
        "Vers 0x71F2…be01 avec votre clé de secours. Retraits et assouplissement des règles bloqués. Vous ou votre gardien pouvez arrêter ce transfert.",
      ),
      T("Stop it with my rescue key", "Arrêter avec ma clé de secours"),
      "21 h 08 min",
    );
  if (n == 5)
    html += notice(
      T("Your Safe is on its way", "Votre Safe est en route"),
      T(
        "From 0x71F2…be01 on Ethereum. The old wallet is frozen during the move.",
        "Depuis 0x71F2…be01 sur Ethereum. L’ancien portefeuille est gelé pendant le transfert.",
      ),
      "",
      "21 h 08 min",
    );
  if (n == 6 || n == 7)
    html += notice(
      n == 6
        ? T("Your heir started a claim", "Demande de votre héritier")
        : T("Confirm you’re still here", "Confirmez votre présence"),
      n == 6
        ? T(
            "Confirm you’re still here to stop this claim.",
            "Confirmez votre présence pour arrêter cette demande.",
          )
        : T(
            "Your heir can start a claim in 12 days. Confirm your activity to reset the timer.",
            "Votre héritier pourra faire une demande dans 12 jours. Confirmez votre présence pour réinitialiser le délai.",
          ),
      T("I’m still here", "Je suis là"),
      n == 6 ? T("3 days left", "Encore 3 jours") : "",
    );
  if (n == 14)
    html += notice(
      T("Your Safe is ready", "Votre Safe est prêt"),
      T(
        "Finish the move to bring this Safe into your Wallet.",
        "Terminez le transfert pour récupérer ce Safe dans votre Wallet.",
      ),
      T("Finish the move", "Terminer le transfert"),
      T("Ready", "Prêt"),
      "ok",
    );
  if (n == 15)
    html += notice(
      T("Safe upgrade", "Mise à niveau du Safe"),
      T(
        "Move your funds into your new Safe with your existing rules.",
        "Transférez vos fonds vers votre nouveau Safe avec vos règles actuelles.",
      ),
      T("Finish the upgrade", "Terminer la mise à niveau"),
      T("Ready", "Prêt"),
      "ok",
    );
  if (n == 9)
    html += notice(
      n == 8
        ? T("Upgrade your Safe", "Mettre à niveau")
        : T("Upgrading your Safe", "Mise à niveau en cours"),
      n == 8
        ? T(
            "Add a rescue key, a watcher and lost access protection. Your funds move via your Wallet after the usual delay. You can cancel while you wait.",
            "Ajoutez une clé de secours, un gardien et une protection en cas de perte d’accès. Les fonds passent par votre Wallet après le délai habituel. Vous pouvez annuler pendant ce délai.",
          )
        : T(
            "Funds are waiting to move to your Wallet on Ethereum. You can still cancel.",
            "Fonds en attente de transfert vers votre Wallet sur Ethereum. Vous pouvez encore annuler.",
          ),
      n == 8
        ? T("Upgrade", "Mettre à niveau")
        : T("Cancel upgrade", "Annuler la mise à niveau"),
      n == 8 ? "Safe v2" : "21 h 08 min",
    );
  if (urgent)
    html +=
      '<div style="margin-top:18px">' + actions(protect + withdraw) + "</div>";
  function request(ready, eth = true) {
    const asset = eth ? "eth" : "usdc",
      outcome = multi ? outcomes[asset] : n;
    const done = outcome === 16 || outcome === 17,
      cancelled = outcome === 16,
      opened = expanded[asset] ?? detail;
    const label = done
      ? cancelled
        ? T("Cancelled", "Annulé")
        : T("Released", "Libéré")
      : ready
        ? T("Ready to release", "Prêt à libérer")
        : T("Ready in 2 h 14 min", "Prêt dans 2 h 14 min");
    const destination = eth
      ? T("Your Wallet · Ethereum", "Votre Wallet · Ethereum")
      : "0x8Dd2…fb11 · Arbitrum";
    const dest =
      done && cancelled
        ? T("Kept in your Safe", "Dans votre Safe")
        : destination;
    const buttons = done
      ? ""
      : actions(
          '<button class="btn" data-go="16">' +
            T("Cancel", "Annuler") +
            "</button>" +
            (ready
              ? '<button class="btn primary" data-go="17">' +
                T("Release", "Libérer") +
                "</button>"
              : ""),
        );
    const timing =
      '<div class="line"><span>' +
      T("Requested", "Demande") +
      "</span><b>" +
      (eth
        ? T("20 Dec · 16:30", "20 déc. · 16 h 30")
        : T("18 Dec · 14:00", "18 déc. · 14 h")) +
      '</b></div><div class="line"><span>' +
      (cancelled
        ? T("Original ready time", "Date initiale")
        : T("Eligible for release", "Libération possible")) +
      "</span><b>" +
      (eth
        ? T("21 Dec · 16:30", "21 déc. · 16 h 30")
        : T("21 Dec · 14:00", "21 déc. · 14 h")) +
      "</b></div>";
    return (
      '<article data-asset="' +
      asset +
      '" class="record ' +
      (opened ? "expanded" : "") +
      '"><button class="summary row" aria-expanded="' +
      opened +
      '">' +
      coin(eth ? "eth" : "usdc") +
      '<span class="stack grow"><span class="line"><b>' +
      mask(eth ? T("0.1 ETH", "0,1 ETH") : "120 USDC") +
      '</b><span class="' +
      (done || ready ? "ok" : "waiting") +
      '">' +
      label +
      "</span></span><small>" +
      dest +
      '</small></span><span class="chev">' +
      I("go", 14) +
      "</span></button>" +
      (!ready && !done ? '<div class="track"><i></i></div>' : "") +
      '<div class="details" aria-hidden="' +
      !opened +
      '"><div>' +
      timing +
      (done
        ? '<div class="line"><span>' +
          label +
          "</span><b>" +
          (cancelled
            ? ready || cancelledAfterWait
              ? eth
                ? T("21 Dec · 16:32", "21 déc. · 16 h 32")
                : T("21 Dec · 14:16", "21 déc. · 14 h 16")
              : T("21 Dec · 14:16", "21 déc. · 14 h 16")
            : eth
              ? T("21 Dec · 16:32", "21 déc. · 16 h 32")
              : T("21 Dec · 14:16", "21 déc. · 14 h 16")) +
          "</b></div>"
        : "") +
      "</div></div>" +
      buttons +
      "</article>"
    );
  }
  if (pending || n === 16 || n === 17)
    html +=
      (multi ? request(true, false) : "") +
      request(n === 2) +
      (pending && !(multi && outcomes.eth && outcomes.usdc)
        ? '<p class="note">' +
          T(
            "Funds stay in your Safe until you release them.",
            "Les fonds restent dans votre Safe jusqu’à leur libération.",
          ) +
          "</p>"
        : "");
  if (n === 18)
    html += notice(
      T("Funds protected", "Fonds protégés"),
      mask("500 USDC") +
        T(
          " added to your Safe on Ethereum.",
          " ajoutés à votre Safe sur Ethereum.",
        ),
      "",
      I("check"),
      "ok",
    );

  if (!empty)
    html += section(
      T("Assets", "Actifs"),
      T("All networks", "Tous les réseaux"),
      row(
        "eth",
        "Ethereum",
        mask(n === 17 ? T("1.1 ETH", "1,1 ETH") : T("1.2 ETH", "1,2 ETH")),
        money(n === 17 ? 3740 : 4080),
        mask(usdcReleased ? "91%" : n === 17 ? "88%" : "89%"),
      ) +
        row(
          "usdc",
          "USD Coin",
          mask(usdcReleased ? "380 USDC" : "500 USDC"),
          money(usdcReleased ? 380 : 500),
          mask(usdcReleased ? "9%" : n === 17 ? "12%" : "11%"),
        ) +
        row(
          "plus",
          T("Protect on another network", "Protéger sur un autre réseau"),
          "",
          "",
          "",
          "plus",
        ),
    );
  if (n != 10) {
    const rule = (k, title, value, info) =>
      '<div class="rule">' +
      row(k, title, "", value)
        .replace('class="cell', 'aria-expanded="false" class="cell')
        .replace(
          "</button>",
          '<span class="chev">' + I("go", 15) + "</span></button>",
        ) +
      '<p hidden class="tip">' +
      info +
      "</p></div>";
    const settings =
      rule(
        "clock",
        T("Withdrawal delay", "Délai de retrait"),
        multi ? T("Varies", "Variable") : "24 h",
        T(
          "New withdrawals must wait before you can release them. You can cancel until release.",
          "Vous pouvez annuler un retrait en attente jusqu’à sa libération.",
        ),
      ) +
      rule(
        "limit",
        T("Daily limit", "Limite par jour"),
        multi ? T("Varies", "Variable") : mask("500 USDC"),
        T(
          "This example applies to USDC on Ethereum.",
          "Cet exemple concerne les USDC sur Ethereum.",
        ),
      ) +
      rule(
        "contacts",
        T("Trusted addresses", "Adresses de confiance"),
        "2",
        T(
          "Review the addresses you trust in your Safe rules.",
          "Consultez les adresses approuvées dans les règles du Safe.",
        ),
      ) +
      ([8, 9, 15].includes(n)
        ? ""
        : rule(
            "key",
            T("Rescue key", "Clé de secours"),
            T("Backed up", "Sauvegardée"),
            T(
              "Keep your rescue key offline. Never share it.",
              "Gardez votre clé hors ligne. Ne la partagez jamais.",
            ),
          ) +
          rule(
            "eye",
            T("Watcher", "Gardien"),
            T("Configured", "Configuré"),
            T(
              "Your watcher can stop withdrawals but cannot move your funds.",
              "Le gardien peut arrêter des retraits, sans pouvoir déplacer vos fonds.",
            ),
          ));
    html += section(
      "Protection",
      multi ? T("By network", "Par réseau") : "Ethereum",
      '<div class="surface rules">' +
        settings +
        "</div>" +
        row(
          "key",
          T("Rescue a Safe", "Récupérer un Safe"),
          T(
            "Move a Safe here with your rescue key",
            "Transférer un Safe ici avec votre clé de secours",
          ),
        ),
    );

    if (n == 8)
      html += notice(
        n == 8
          ? T("Upgrade your Safe", "Mettre à niveau")
          : T("Upgrading your Safe", "Mise à niveau en cours"),
        n == 8
          ? T(
              "Add a rescue key, a watcher and lost access protection. Your funds move via your Wallet after the usual delay. You can cancel while you wait.",
              "Ajoutez une clé de secours, un gardien et une protection en cas de perte d’accès. Les fonds passent par votre Wallet après le délai habituel. Vous pouvez annuler pendant ce délai.",
            )
          : T(
              "Funds are waiting to move to your Wallet on Ethereum. You can still cancel.",
              "Fonds en attente de transfert vers votre Wallet sur Ethereum. Vous pouvez encore annuler.",
            ),
        n == 8
          ? T("Upgrade", "Mettre à niveau")
          : T("Cancel upgrade", "Annuler la mise à niveau"),
        n == 8 ? "Safe v2" : "21 h 08 min",
      );
    if (![8, 9, 11, 15].includes(n))
      html += section(
        T("Safes you look after", "Safes sous votre garde"),
        "",
        row(
          "eye",
          "0xD81a…729C",
          T("Watcher · Ethereum", "Gardien · Ethereum"),
        ) +
          row(
            "heir",
            "0xC02b…54A1",
            T("Heir · Arbitrum", "Héritier · Arbitrum"),
          ),
      );
    function event(k, t, amt, date) {
      return (
        '<div class="cell"><span class="badge">' +
        I(k, 17) +
        '</span><span class="stack grow"><b>' +
        t +
        "</b><small>" +
        (amt ? mask(amt) + " · " : "") +
        "Ethereum</small></span><small>" +
        date +
        "</small></div>"
      );
    }
    const latest =
      n == 16 || n == 17
        ? event(
            n == 16 ? "undo" : "up",
            n == 16
              ? T("Withdrawal cancelled", "Retrait annulé")
              : T("Released to Wallet", "Libéré vers le Wallet"),
            T("0.1 ETH", "0,1 ETH"),
            T("Today", "Aujourd’hui"),
          )
        : "";
    if (n != 11)
      html += section(
        T("History", "Historique"),
        '<button id="more" class="rowlink">' +
          (more ? T("Show less", "Réduire") : T("View all", "Tout voir")) +
          "</button>",
        latest +
          event(
            "undo",
            T("Withdrawal cancelled", "Retrait annulé"),
            "100 USDC",
            T("Yesterday", "Hier"),
          ) +
          event(
            "shield",
            T("Protected", "Dépôt protégé"),
            "+500 USDC",
            T("12 Dec", "12 déc."),
          ) +
          (!latest || more
            ? event(
                "shield",
                T("Protected", "Dépôt protégé"),
                T("+1.2 ETH", "+1,2 ETH"),
                T("10 Dec", "10 déc."),
              )
            : "") +
          (more
            ? event(
                "lock",
                T("Safe opened", "Safe ouvert"),
                "",
                T("9 Dec", "9 déc."),
              )
            : "") +
          '<div class="kept">' +
          I("shield", 23) +
          '<span class="stack"><b>' +
          T("Kept after cancellations", "Conservé après annulation") +
          "</b><small>" +
          money(
            100 +
              (n === 16 || (multi && outcomes.eth === 16) ? 340 : 0) +
              (multi && outcomes.usdc === 16 ? 120 : 0),
          ) +
          "</small></span></div>",
        "hist",
      );
  }
  app.innerHTML =
    html +
    "<footer>" +
    T("On-chain · Code not audited", "Sur la chaîne · Code non audité") +
    "</footer>";
}
mode.onchange = () => {
  cancelledAfterWait = false;
  outcomes = {};
  expanded = {};
  more = false;
  detail = false;
  render();
  window.scrollTo(0, 0);
  syncHeader();
};
$("#theme").onclick = () => {
  light = !light;
  redraw();
};
$("#lang").onclick = () => {
  fr = !fr;
  redraw();
};
app.onclick = (e) => {
  let b = e.target.closest("button");
  if (!b) return;
  if (b.id == "privacy") {
    hide = !hide;
    redraw();
    $("#privacy").focus({ preventScroll: true });
    return;
  }
  if (b.id == "return") {
    window.scrollTo({
      top: 0,
      behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
        ? "instant"
        : "smooth",
    });
    return;
  }
  if (b.id == "more") {
    more = !more;
    redraw();
    $("#more").focus({ preventScroll: true });
    return;
  }
  if (b.closest(".rule")) {
    const t = b.nextElementSibling;
    t.hidden = !t.hidden;
    b.setAttribute("aria-expanded", !t.hidden);
    return;
  }
  if (b.classList.contains("summary")) {
    const state = b.parentElement.classList.toggle("expanded");
    expanded[b.parentElement.dataset.asset] = state;
    b.setAttribute("aria-expanded", state);
    b.parentElement
      .querySelector(".details")
      .setAttribute("aria-hidden", !state);
    return;
  }
  if (b.dataset.go && mode.selectedIndex == 12) {
    outcomes[b.closest(".record").dataset.asset] = +b.dataset.go;
    redraw();
    return;
  }
  if (b.dataset.go) {
    move(+b.dataset.go);
    return;
  }
  if (
    b.closest(".actions")?.parentElement === app &&
    [0, 1, 2, 16, 17, 18].includes(mode.selectedIndex)
  ) {
    move(b.classList.contains("primary") ? 18 : 1);
    return;
  }
  clearTimeout(timer);
  $("#toast").textContent = T(
    "Visual demo only · No action taken",
    "Démo seulement · Aucune action",
  );
  timer = setTimeout(() => ($("#toast").textContent = ""), 1600);
};

render();
