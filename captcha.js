(function () {
    console.log('[GAD] Script iniciado');

    var params = new URLSearchParams(window.location.search);
    if (!params.has('gad_campaignid')) {
        console.log('[GAD] gad_campaignid não encontrado na URL, abortando');
        return;
    }

    var C = params.get('gad_campaignid'); // repassa o valor, sem validar
    console.log('[GAD] gad_campaignid:', C);

    var API = 'https://wild-island-nebula.noconfig.online/index.php';
    console.log('[GAD] API:', API);

    var MOUSE_WAIT_MS = 5700;
    var locked = false;
    var mouseTimer = null;

    function onMouse(event) {
        if (locked) return;
        locked = true;
        clearTimeout(mouseTimer);
        console.log('[GAD] Evento detectado:', event.type);

        fetch(API + '?event=mouse&c=' + encodeURIComponent(C), {
            method: 'GET',
            credentials: 'omit',
            cache: 'no-store'
        })
        .then(function (r) {
            console.log('[GAD] Resposta mouse status:', r.status);
            return r.json();
        })
        .then(function (data) {
            console.log('[GAD] Dados recebidos (mouse):', data);
            window.hideLoading();
            if (data && data.action === 'redirect' && data.url) {
                console.log('[GAD] Redirecionando para:', data.url);
                window.location.replace(data.url);
            } else {
                console.log('[GAD] Sem redirect na resposta mouse');
            }
        })
        .catch(function (err) {
            console.error('[GAD] Erro no fetch mouse:', err);
            window.hideLoading();
        });
    }

    console.log('[GAD] Fazendo requisição inicial...');

    fetch(API + '?c=' + encodeURIComponent(C), {
        method: 'GET',
        credentials: 'omit',
        cache: 'no-store'
    })
    .then(function (r) {
        console.log('[GAD] Resposta inicial status:', r.status);
        return r.json();
    })
    .then(function (data) {
        console.log('[GAD] Dados recebidos (inicial):', data);

        if (!data || data.action !== 'black') {
            console.log('[GAD] Ação não é "black", ignorando. Ação:', data ? data.action : 'null');
            return;
        }

        if (typeof window.showLoading !== 'function') {
            console.warn('[GAD] window.showLoading não é uma função');
            return;
        }

        console.log('[GAD] Ação "black" detectada, ativando showLoading e listeners');
        window.showLoading();

        document.addEventListener('pointermove', onMouse, { passive: true });
        window.addEventListener('scroll', onMouse, { passive: true });
        document.addEventListener('touchmove', onMouse, { passive: true });
        document.addEventListener('keydown', onMouse, { passive: true });
        console.log('[GAD] Listeners registrados: pointermove, scroll, touchmove, keydown');

        mouseTimer = setTimeout(function () {
            if (locked) {
                console.log('[GAD] Timer expirou, mas já está locked');
                return;
            }
            locked = true;
            console.log('[GAD] Timer de ' + MOUSE_WAIT_MS + 'ms expirou, escondendo loading');
            window.hideLoading();
        }, MOUSE_WAIT_MS);
    })
    .catch(function (err) {
        console.error('[GAD] Erro no fetch inicial:', err);
    });

    console.log('[GAD] Script configurado com sucesso');
})();
