const fs=require('node:fs'),path=require('node:path');
const root=__dirname,config=JSON.parse(fs.readFileSync(path.join(root,'site-config.json'),'utf8').replace(/^\uFEFF/,''));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const official='https://www.eternal-lands.com/';
const manual=official+'page/manual.php',skills=official+'page/skills.php',downloads=official+'page/download.php';
const publisher=config.publisherName?esc(config.publisherName):null;
const contact=config.contactEmail?esc(config.contactEmail):null;
const crest='<svg class="crest" viewBox="0 0 48 52" aria-hidden="true"><path d="m24 2 21 12v24L24 50 3 38V14Z" fill="#12283a" stroke="#e8c17b" stroke-width="2"/><path d="m24 7 14 19-14 19-14-19Z" fill="#58cdbd" stroke="#b5f1dc"/><path d="M24 7v38l-9-19Z" fill="#267c85"/></svg>';
const header='<a class="skip" href="#conteudo">Pular para o conteúdo</a><header class="header"><div class="shell headerInner"><a class="brand" href="index.html">'+crest+'<span><b>ETERNAL LANDS</b><small>GUIA INDEPENDENTE</small></span></a><button class="menuToggle" aria-expanded="false" aria-controls="mainNav">Menu</button><nav id="mainNav" aria-label="Navegação principal">'+
 [['index','Início'],['jogar','Jogar'],['mundo','Mundo'],['habilidades','Habilidades'],['comunidade','Comunidade'],['marketplace','Marketplace'],['downloads','Downloads']].map(([k,n])=>'<a href="'+k+'.html">'+n+'</a>').join('')+'</nav></div></header>';
const footer='<footer class="footer"><div class="shell footerInner"><div><b>Eternal Lands · Guia independente</b><p>Trilhas de Aurora é uma demonstração criada para este guia.'+
 (publisher?' Publicação por '+publisher+'.':'')+'</p></div><div class="footerLinks"><a href="sobre.html">Sobre e fontes</a><a href="guia-inicial.html">Guia inicial</a><a href="ajuda.html">Ajuda</a><a href="privacidade.html">Privacidade</a><a href="'+official+'">Site do jogo ↗</a></div></div></footer>';
function intro(k,title,copy){return '<section class="pageIntro"><span class="eyebrow">'+k+'</span><h1>'+title+'</h1><p>'+copy+'</p></section>'}
function link(url,label){return '<a href="'+url+'">'+label+'</a>'}
function section(title,content){return '<section class="section prose editorial"><h2>'+title+'</h2>'+content+'</section>'}
function page(title,description,body,script=''){
 return '<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'+
 '<title>'+title+'</title><meta name="description" content="'+description+'"><meta name="theme-color" content="#101b28">'+
 '<link rel="icon" href="crest.svg" type="image/svg+xml"><link rel="stylesheet" href="site.css"><link rel="stylesheet" href="editorial.css"></head><body>'+
 header+'<main id="conteudo" class="shell">'+body+'</main>'+footer+'<script src="site.js" defer></script>'+script+'</body></html>\n';
}
const guide=intro('Primeiros passos','Guia inicial de Eternal Lands','Um roteiro para conhecer o jogo original e organizar suas primeiras atividades.')+
 section('1 · Conheça as duas experiências','<p>Trilhas de Aurora funciona nesta página pelo navegador e ensina a explorar e coletar cristais. Eternal Lands é um MMORPG separado, com cliente próprio. Para jogar o original, consulte as instruções do projeto.</p><div class="editorActions">'+link('jogar.html','Jogar a demonstração')+link('downloads.html','Orientações de instalação')+'</div>')+
 section('2 · Entre no mundo do jogo original','<ol><li>Escolha a plataforma na página oficial de downloads e leia as instruções e a licença apresentadas.</li><li>Ao entrar no jogo, procure o personagem de tutorial indicado pelo projeto para conhecer a interface.</li><li>Consulte o manual para entender os ícones de interação e a janela de inventário.</li></ol><p>'+link(downloads,'Downloads oficiais')+' · '+link(manual,'Manual do jogo')+'</p>')+
 section('3 · Experimente a coleta','<p>O guia oficial sugere começar a coleta com flores. Ao se aproximar de um recurso coletável, o cursor indica a interação. Consulte o inventário para acompanhar o que foi obtido. Alguns recursos exigem mais experiência.</p><p>'+link(skills,'Consultar o guia oficial de habilidades')+'</p>')+
 section('4 · Organize uma sessão','<p>Use esta lista como lembrete pessoal. As marcações permanecem apenas enquanto a página está aberta.</p><div class="checklist" data-checklist><p class="checkProgress" role="status">0 de 4 etapas concluídas</p>'+
 ['Consultar os controles e a interface','Conhecer o inventário','Escolher uma habilidade para explorar','Encontrar os canais de ajuda'].map(t=>'<label><input type="checkbox"> <span>'+t+'</span></label>').join('')+'</div>')+
 section('Onde continuar','<div class="editorActions">'+link('habilidades.html','Conhecer habilidades')+link('comunidade.html','Conhecer a comunidade')+link('ajuda.html','Consultar ajuda')+'</div>');
const market=intro('Guia de recursos','Marketplace de Eternal Lands','Entenda como organizar materiais e consultar os recursos do jogo. Esta página não exibe ofertas ao vivo nem realiza trocas.')+
 section('Planejador de materiais','<p>Escolha um exemplo e informe quantas tentativas pretende fazer. A lista calcula os materiais para planejamento pessoal, sem conexão com o jogo.</p>'+
 '<div class="planner" data-planner><label>Exemplo <select id="planRecipe"><option value="thread">Linha a partir de algodão</option><option value="rope">Corda a partir de linha</option></select></label>'+
 '<label>Tentativas <input id="planCount" type="number" min="1" max="99" value="1" inputmode="numeric"></label>'+
 '<div id="planMaterials"></div><p id="planStatus" role="status"></p><button class="smallButton" id="planReset" type="button">Limpar planejamento</button></div>'+
 '<p class="sourceNote">Exemplos baseados no '+link(skills,'guia oficial de habilidades')+'. A produção pode falhar no jogo. Confira os requisitos na enciclopédia do cliente.</p>')+
 section('Como usar o planejamento','<ol><li>Escolha o material que pretende produzir.</li><li>Informe as tentativas e a quantidade de materiais que já possui.</li><li>Confira o que ainda falta antes de iniciar sua atividade no jogo.</li></ol>')+
 section('Comércio e inventário','<p>O projeto original descreve a possibilidade de obter materiais com outros jogadores e em lojas do jogo. Consulte a documentação para verificar os requisitos de cada item e as opções disponíveis no cliente.</p><div class="editorActions">'+link(manual,'Consultar o manual')+link('guia-inicial.html','Voltar aos primeiros passos')+'</div>');
const help=intro('Suporte','Ajuda e contato','Encontre orientações para a demonstração e os canais do projeto original.')+
 section('Dúvidas sobre a demonstração','<details><summary>Como começo a jogar?</summary><p>Abra a página Jogar e selecione Iniciar demonstração. Use as setas, WASD, clique ou toque no cenário. O objetivo é encontrar os cristais e chegar ao portal.</p></details>'+
 '<details><summary>O personagem não se move</summary><p>Selecione a área do jogo para dar foco aos controles. Se estiver em um dispositivo de toque, use as setas na tela ou selecione um ponto livre no cenário.</p></details>'+
 '<details><summary>O que acontece ao trocar de cenário?</summary><p>A trilha é reiniciada no cenário escolhido. Você pode voltar aos outros cenários pelo seletor.</p></details>'+
 '<details><summary>A galeria não mostra a imagem histórica</summary><p>Essa imagem vem do Wikimedia Commons e precisa de conexão. A fonte e os créditos aparecem junto à galeria.</p></details>'+
 '<div class="editorActions">'+link('jogar.html','Abrir demonstração')+link('guia-inicial.html','Ler guia inicial')+'</div>')+
 section('Suporte ao jogo original','<p>Para dúvidas sobre o cliente, a conta ou o mundo de Eternal Lands, consulte a página de contato do próprio projeto. Ela indica o fórum de ajuda.</p><div class="editorActions">'+link(official+'page/contact.php','Contato do projeto original')+link(downloads,'Downloads oficiais')+'</div>')+
 (contact?section('Contato do guia','<p>Para assuntos editoriais deste guia, escreva para <a href="mailto:'+contact+'">'+contact+'</a>.</p>'):'');
const privacy=intro('Transparência','Privacidade','Informações sobre o funcionamento desta versão do guia e os recursos externos utilizados.')+
 section('Dados na demonstração','<p>A demonstração e o planejador funcionam no navegador. O código desta versão não envia suas escolhas de jogo ou de planejamento a um servidor e não exige cadastro. As alterações da sessão são descartadas ao recarregar a página.</p>')+
 section('Cookies e medição','<p>Esta versão não inclui ferramentas de análise de audiência, pixels de publicidade ou cookies próprios. Se esses recursos forem adicionados na publicação, esta página deverá ser atualizada para explicar o tratamento e as escolhas disponíveis.</p>')+
 section('Hospedagem e serviços externos','<p>O provedor de hospedagem pode registrar dados técnicos de acesso conforme suas próprias práticas. A imagem histórica da galeria é carregada do Wikimedia Commons, que recebe a solicitação do navegador. Links para o site do jogo e outros serviços levam a páginas com políticas próprias.</p>'+
 '<p>'+link('https://foundation.wikimedia.org/wiki/Policy:Privacy_policy','Política de privacidade da Wikimedia')+'</p>')+
 section('Contato','<p>'+(contact?'Para questões sobre este guia, escreva para <a href="mailto:'+contact+'">'+contact+'</a>.':'Para informações sobre o projeto original, consulte a '+link(official+'page/contact.php','página de contato do jogo')+'.')+'</p>');
const extras={
 'guia-inicial.html':page('Guia inicial de Eternal Lands — Trilhas de Aurora','Roteiro de primeiros passos, coleta e orientações para conhecer Eternal Lands.',guide,'<script src="editorial.js" defer></script>'),
 'ajuda.html':page('Ajuda — Guia independente de Eternal Lands','Respostas sobre a demonstração e links para os canais do jogo original.',help),
 'privacidade.html':page('Privacidade — Guia de Eternal Lands','Saiba como esta versão do guia funciona e quais serviços externos são utilizados.',privacy)
};
for(const [file,html] of Object.entries(extras))fs.writeFileSync(path.join(root,file),html);
const editorialPages={
'mundo.html':section('Como se orientar','<p>Os mapas conectam regiões diferentes. O manual explica que placas de estrada e bandeiras de embarcações ajudam a identificar destinos. Ao encontrar uma entrada, observe o cursor para saber se há uma interação disponível.</p><p>Nem toda construção pode ser visitada. Se um local não responder, procure uma entrada indicada no mapa ou consulte o manual.</p><div class="editorActions">'+link(manual,'Consultar o manual')+link('guia-inicial.html','Abrir roteiro inicial')+'</div>'),
'habilidades.html':section('Uma sequência para experimentar','<ol><li>Escolha uma atividade de coleta e acompanhe os recursos no inventário.</li><li>Abra o guia de habilidades para conferir os materiais usados na criação escolhida.</li><li>Organize os materiais antes de começar e observe o resultado de cada tentativa.</li></ol><p>O jogo permite desenvolver diferentes habilidades com o mesmo personagem. Confira os requisitos no cliente, pois algumas atividades dependem de experiência ou conhecimento.</p><div class="editorActions">'+link('marketplace.html','Abrir planejador de materiais')+link(skills,'Guia oficial de habilidades')+'</div>'),
'comunidade.html':section('Como encontrar ajuda no jogo','<p>O manual diferencia a conversa local, a mensagem privada e os canais de conversa. A conversa local é voltada a quem está próximo; os canais reúnem participantes mesmo quando estão em locais diferentes.</p><p>Para aprender os comandos e acompanhar dúvidas da comunidade, consulte o manual e o canal de ajuda indicado pelo projeto. Guildas também são uma forma de organizar atividades em grupo.</p><div class="editorActions">'+link(manual,'Entender a conversa')+link('ajuda.html','Ver opções de ajuda')+'</div>'),
'downloads.html':section('Antes de iniciar','<ol><li>Na página oficial, escolha a versão indicada para seu sistema.</li><li>Leia as instruções e a licença disponibilizadas pelo projeto.</li><li>Depois de instalar o cliente, consulte o tutorial e o manual para conhecer a interface.</li></ol><p>A demonstração Trilhas de Aurora roda nesta página pelo navegador. Ela não instala nem substitui o cliente do MMORPG.</p><div class="editorActions">'+link('jogar.html','Jogar a demonstração')+link('guia-inicial.html','Ler o guia inicial')+'</div>')
};
const baseFiles=['index.html','jogar.html','mundo.html','habilidades.html','comunidade.html','marketplace.html','downloads.html','sobre.html'];
for(const file of baseFiles){
 const full=path.join(root,file);let html=fs.readFileSync(full,'utf8');
 html=html.replace('</head>','<link rel="stylesheet" href="editorial.css"></head>')
   .replace(/<footer class="footer">[\s\S]*?<\/footer>/,footer);
 if(file==='marketplace.html'){
  html=html.replace(/<title>.*?<\/title>/,'<title>Marketplace — Guia de recursos de Eternal Lands</title>')
   .replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="Planeje materiais e consulte orientações de comércio no jogo Eternal Lands.">')
   .replace(/<meta property="og:title" content="[^"]*">/,'<meta property="og:title" content="Guia de recursos de Eternal Lands">')
   .replace(/<meta property="og:description" content="[^"]*">/,'<meta property="og:description" content="Planejador de materiais e orientações de comércio no jogo.">')
   .replace(/<main id="conteudo" class="shell">[\s\S]*?<\/main>/,'<main id="conteudo" class="shell">'+market+'</main>')
   .replace('</body>','<script src="editorial.js" defer></script></body>');
 }
 if(file==='index.html'){
  html=html.replace('Guia de aventura','Guia independente · Demonstração')
   .replace('Em preparação','Guia de recursos')
   .replace('Estamos preparando uma página de orientação sobre o comércio no jogo.','Consulte o guia de comércio e experimente o planejador de materiais.')
   .replace('<section class="section exploreSection"','<section class="section quickGuide"><div><span class="eyebrow">Roteiro para iniciantes</span><h2>Seu primeiro passo</h2><p>Veja um caminho para conhecer o jogo original.</p></div>'+link('guia-inicial.html','Abrir guia inicial →')+'</section><section class="section exploreSection"');
 }
 if(file==='sobre.html'){
  html=html.replace('A seção Marketplace está em preparação.','O guia de recursos oferece um planejamento local de materiais.')
   .replace('</main>','<section class="section prose editorial"><h2>Créditos e independência</h2><p>Trilhas de Aurora é uma demonstração original deste guia. Eternal Lands e seus materiais pertencem aos respectivos titulares. A captura histórica é creditada na galeria.</p>'+
   (publisher?'<p>Publicação por '+publisher+'.</p>':'')+'<div class="editorActions">'+link('privacidade.html','Privacidade')+link('ajuda.html','Ajuda')+'</div></section></main>');
 }
 if(editorialPages[file])html=html.replace('</main>',editorialPages[file]+'</main>');
 fs.writeFileSync(full,html);
}
const all=[...baseFiles,...Object.keys(extras)];
if(config.siteUrl){
 const u=new URL(config.siteUrl);
 if(!['https:','http:'].includes(u.protocol)||u.search||u.hash)throw Error('Informe uma URL pública sem parâmetros em siteUrl.');
 if(!u.pathname.endsWith('/'))u.pathname+='/';
 const urls=all.map(f=>new URL(f==='index.html'?'./':f,u).href);
 for(let i=0;i<all.length;i++){
  const full=path.join(root,all[i]);let html=fs.readFileSync(full,'utf8');
  html=html.replace('</head>','<link rel="canonical" href="'+esc(urls[i])+'"><meta property="og:url" content="'+esc(urls[i])+'"></head>');
  fs.writeFileSync(full,html);
 }
 fs.writeFileSync(path.join(root,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+esc(url)+'</loc></url>').join('')+'</urlset>\n');
 fs.writeFileSync(path.join(root,'robots.txt'),'User-agent: *\nAllow: /\nSitemap: '+new URL('sitemap.xml',u).href+'\n');
}
console.log('Conteúdo editorial, privacidade e páginas de ajuda atualizados.');
