const fs=require('node:fs'),path=require('node:path');
const root=__dirname;
const overview='<section class="section guideIntro"><div><span class="eyebrow">Entenda a experiência</span><h2>O que é Eternal Lands?</h2><p>Eternal Lands é um MMORPG de fantasia em que jogadores exploram um mundo online, desenvolvem habilidades e interagem com uma comunidade. O jogo original usa um cliente próprio.</p></div>' +
 '<div class="guideSteps"><div><b>01 · Explore</b><span>Conheça os cenários da demonstração.</span></div><div><b>02 · Jogue</b><span>Mova o personagem e encontre os cristais.</span></div><div><b>03 · Amplie</b><span>Veja as cenas na galeria e escolha outra trilha.</span></div></div></section>';
const game='<section class="section exploreSection" id="jogar" aria-labelledby="gameTitle">'+
 '<div class="sectionHeading"><div><span class="eyebrow">Experiência interativa</span><h2 id="gameTitle">Jogue no navegador</h2></div><p>Uma aventura curta de exploração, sem instalar nada.</p></div>'+
 '<noscript><p class="demoNote">Ative JavaScript para jogar a demonstração. A galeria continua disponível abaixo.</p><style>.gameOverlay,.gameActions{display:none!important}</style></noscript><div class="gameFrame" id="exploreGame"><div class="gameHeader"><div><span class="gameKicker">Demonstração independente</span><h3>Trilhas de Aurora</h3></div>'+
 '<label class="sceneSelect">Cenário <select id="gameScene"><option value="0">Bosque de Aurora</option><option value="1">Costa de Âmbar</option><option value="2">Ruínas Astrais</option></select></label></div>'+
 '<div class="canvasWrap"><canvas id="gameCanvas" tabindex="0" aria-label="Cenário interativo. Use as setas ou WASD para mover o personagem, ou selecione um ponto no cenário."></canvas>'+
 '<div class="gameOverlay" id="gameOverlay"><div><span class="eyebrow">Exploração</span><h3>Entre na trilha</h3><p>Encontre os cristais e visite o portal.</p><button class="button primary" id="gameStart">Iniciar demonstração</button></div></div></div>'+
 '<div class="gameHud"><div class="progressBlock"><b id="gameProgress">0 / 8 cristais</b><progress id="gameBar" max="8" value="0" aria-label="Cristais encontrados"></progress></div>'+
 '<div class="gameActions"><button id="gamePause" class="smallButton">Pausar</button><button id="gameReset" class="smallButton">Reiniciar</button><button id="gameNext" class="smallButton" hidden>Próximo cenário</button></div></div>'+
 '<div class="gameHelp"><p id="gameStatus" role="status">Encontre os cristais e depois visite o portal.</p><p>Use <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>, as setas ou toque no cenário. Trocar de cenário reinicia a trilha.</p>'+
 '<div class="directionPad" aria-label="Controles de movimento"><button data-dir="up" aria-label="Mover para cima">↑</button><button data-dir="left" aria-label="Mover para a esquerda">←</button><button data-dir="down" aria-label="Mover para baixo">↓</button><button data-dir="right" aria-label="Mover para a direita">→</button></div></div></div>'+
 '<p class="demoNote">Trilhas de Aurora é uma demonstração original deste guia. O MMORPG Eternal Lands é disponibilizado pelo projeto original em seus clientes para computador e dispositivos móveis. <a href="downloads.html">Ver orientações</a>.</p></section>';
const scenes=['Bosque de Aurora','Costa de Âmbar','Ruínas Astrais'];
const captions=['Árvores, caminhos e uma lagoa no bosque.','Areia, água e palmeiras na costa.','Pedras e estruturas em tons de violeta.'];
const gallery='<section class="section" id="galeria"><div class="sectionHeading"><div><span class="eyebrow">Galeria</span><h2>Cenas da demonstração</h2></div><p>Selecione uma imagem para ampliar ou explorar o cenário.</p></div>'+
 '<div class="sceneGallery" id="sceneGallery">'+scenes.map((name,i)=>
 '<button class="sceneCard" data-scene="'+i+'"><img src="scene-'+i+'.svg" alt="Cena de '+name+'" width="900" height="510" loading="lazy"><span class="sceneCaption"><b>'+name+'</b><small>'+captions[i]+'</small></span></button>').join('')+'</div>'+
 '<dialog class="sceneViewer" id="sceneViewer" aria-labelledby="viewerTitle"><div class="viewerHead"><h2 id="viewerTitle">Cena</h2><button class="smallButton" data-close>Fechar</button></div>'+
 '<img id="viewerImage" src="scene-0.svg" alt="Cena ampliada da demonstração" width="900" height="510"><div class="viewerFoot"><button class="button primary" data-explore>Explorar este cenário</button></div></dialog></section>';
const archive='<section class="section archive"><div class="sectionHeading"><div><span class="eyebrow">Arquivo</span><h2>O jogo original em imagens</h2></div></div>' +
 '<figure><a href="https://commons.wikimedia.org/wiki/File:Eternal_lands1.jpg" target="_blank" rel="noopener noreferrer"><img src="https://upload.wikimedia.org/wikipedia/commons/4/4b/Eternal_lands1.jpg" alt="Captura histórica de Eternal Lands" width="959" height="716" loading="lazy"></a>' +
 '<figcaption>Captura de 2007 · Desenvolvedores de Eternal Lands, registrada por Sir Lothar. <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> · <a href="https://commons.wikimedia.org/wiki/File:Eternal_lands1.jpg">Fonte</a></figcaption></figure></section>';
const files=fs.readdirSync(root).filter(f=>f.endsWith('.html')&&f!=='jogar.html');
for(const file of files){
 const full=path.join(root,file);let html=fs.readFileSync(full,'utf8');
 html=html.replace(/<nav id="mainNav"[^>]*>[\s\S]*?<\/nav>/,nav=>nav.replace(/(<a href="index.html"[^>]*>Início<\/a>)/,'$1<a href="jogar.html">Jogar</a>'));
 if(file==='index.html'){
  html=html.replace(/<title>.*?<\/title>/,'<title>Eternal Lands — Guia e demonstração no navegador</title>')
   .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="Conheça Eternal Lands e jogue Trilhas de Aurora, uma demonstração de exploração no navegador. Veja a galeria e as orientações do jogo original.">')
   .replace(/<meta property="og:title" content="[^"]*">/,'<meta property="og:title" content="Eternal Lands — Guia e demonstração no navegador">')
   .replace(/<meta property="og:description" content="[^"]*">/,'<meta property="og:description" content="Explore a demonstração no navegador e conheça o jogo original.">');
  html=html.replace('class="button primary" href="downloads.html"','class="button primary" href="#jogar"')
   .replace('Como jogar','Jogar demonstração')
   .replace('class="button secondary" href="mundo.html"','class="button secondary" href="#galeria"')
   .replace('Explorar o mundo','Ver cenas')
   .replace('Um MMORPG de fantasia para explorar, desenvolver habilidades e conhecer uma comunidade de jogadores.','Conheça o MMORPG de fantasia e experimente uma aventura de exploração no navegador. A demonstração é independente do jogo original.')
   .replace('</section>','</section>'+overview+game+gallery+archive);
  html=html.replace('</head>','<link rel="stylesheet" href="explore.css"></head>')
   .replace('</body>','<script src="explore-engine.js" defer></script><script src="explore-ui.js" defer></script></body>');
 }
 fs.writeFileSync(full,html);
}
let play=fs.readFileSync(path.join(root,'index.html'),'utf8');
play=play.replace(/<title>.*?<\/title>/,'<title>Jogar no navegador — Trilhas de Aurora</title>')
 .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="Explore três cenários na demonstração de navegador Trilhas de Aurora. Conheça as cenas e encontre cristais.">')
 .replace(/<meta property="og:title" content="[^"]*">/,'<meta property="og:title" content="Jogar no navegador — Trilhas de Aurora">')
 .replace(/<meta property="og:description" content="[^"]*">/,'<meta property="og:description" content="Explore três cenários na demonstração de navegador Trilhas de Aurora.">')
 .replace('<a href="index.html" aria-current="page">Início</a>','<a href="index.html">Início</a>')
 .replace('<a href="jogar.html">Jogar</a>','<a href="jogar.html" aria-current="page">Jogar</a>')
 .replace(/<main id="conteudo" class="shell">[\s\S]*?<\/main>/,'<main id="conteudo" class="shell"><section class="pageIntro"><span class="eyebrow">Jogo de navegador</span><h1>Trilhas de Aurora</h1><p>Explore três cenários em uma demonstração original, criada para este guia.</p></section>'+game+gallery+archive+'</main>');
fs.writeFileSync(path.join(root,'jogar.html'),play);
