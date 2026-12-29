(() => {
  let modal, timer, started;

  function closeLoading() {
    clearTimeout(timer);
    modal.close();
    modal.remove();
    modal = null;
  }

  window.showloading = window.showLoading = function () {
    if (modal) return;
    modal = document.createElement('dialog');
    modal.setAttribute('aria-label', 'Session check');
    modal.style.cssText = 'position:fixed;inset:0;margin:0;padding:0;border:0;width:100%;height:100%;max-width:none;max-height:none;background:#0a121d;overflow:auto';
    modal.addEventListener('cancel', event => event.preventDefault());
    const host = document.createElement("div");
    host.attachShadow({ mode: "open" }).innerHTML = `<style>
    * { box-sizing: border-box }
    :host { font: 16px/1.6 var(--sans); color: var(--text); box-sizing: border-box; min-height: 100%;
      display: grid;
      place-items: center;
      
      padding: 18px;
      background: radial-gradient(ellipse, #08121e55, #060e19ec),
                  url("world-art.svg") center / cover no-repeat var(--bg);
    }
    main {
      width: min(100%, 430px);
      padding: 38px clamp(20px, 7vw, 46px);
      text-align: center;
      border: 1px solid #ac915e;
      border-radius: 20px;
      outline: 1px solid #e4bf7929;
      outline-offset: -7px;
      background: radial-gradient(circle at 50% 28%, #204451, transparent 48%), #0c1928f7;
      box-shadow: 0 24px 80px #020712b3;
      animation: appear .18s ease-out;
    }
    .seal {
      display: grid;
      place-items: center;
      position: relative;
      width: 94px;
      height: 94px;
      margin: 0 auto 22px;
      border: 1px dashed #e4bf7977;
      border-radius: 50%;
    }
    .seal::before {
      content: "";
      position: absolute;
      inset: 5px;
      border-radius: 50%;
      border: 2px solid #75d6c71f;
      border-block-color: var(--mint);
      animation: orbit 2.4s linear infinite;
    }
    img { filter: drop-shadow(0 0 10px #75d6c766) }
    h1 { margin: 0; color: #f1d397; font: bold clamp(17px, 5vw, 22px)/1.3 var(--serif); letter-spacing: .11em }
    p { margin: 16px 0 20px; color: var(--text); font-size: 16px }
    .track { height: 4px; background: #294054; border-radius: 4px; overflow: hidden }
    .track::after {
      content: "";
      display: block;
      height: 100%;
      width: 50%;
      background: linear-gradient(90deg, transparent, var(--mint), #d4fff2, var(--mint), transparent);
      animation: sweep 1.45s ease-in-out infinite alternate;
    }
    small { display: block; margin-top: 14px; color: var(--muted) }
    @keyframes appear { from { opacity: 0; transform: translateY(5px) } }
    @keyframes orbit { to { transform: rotate(360deg) } }
    @keyframes sweep { to { transform: translateX(100%) } }
    @media (prefers-reduced-motion: reduce) {
      main, .seal::before, .track::after { animation: none }
      .track::after { width: 100% }
    }
  </style>


  <main>
    <div class="seal"><img src="crest.svg" width="48" height="52" alt=""></div>
    <h1>ETERNAL LANDS</h1>
    <p role="status">Checking your session…</p>
    <div class="track" aria-hidden="true"></div>
    <small>This can take up to 12 seconds.</small>
  </main>`;
    modal.append(host);
    document.body.append(modal);
    modal.showModal();
    started = performance.now();
    timer = setTimeout(closeLoading, 12000);
  };

  window.hideloading = window.hideLoading = function () {
    if (!modal) return;
    clearTimeout(timer);
    const remaining = 500 - (performance.now() - started);
    if (remaining > 0) timer = setTimeout(closeLoading, remaining);
    else closeLoading();
  };
})();
