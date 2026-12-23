const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const official = 'https://www.eternal-lands.com/';
const links = {
  features: official+'page/features.php',
  skills: official+'page/skills.php',
  download: official+'page/download.php',
  manual: official+'page/manual.php',
  forum: official+'index.php'
};
const icons = {
  compass:'<circle cx="12" cy="12" r="9"/><path d="m15.8 8.2-2.4 5.2-5.2 2.4 2.4-5.2Z"/>',
  leaf:'<path d="M20 4C10 3 4 8 5 15c1 5 8 6 12 1 3-4 3-8 3-12Z"/><path d="M4 21c3-6 7-9 13-13"/>',
  people:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5"/>',
  book:'<path d="M12 6c-3-3-7-3-10-2v14c4-1 7 0 10 3 3-3 6-4 10-3V4c-3-1-7-1-10 2Zm0 0v15"/>',
  download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
  spark:'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5Z"/>',
  shop:'<path d="M3 10h18l-2-6H5Zm2 1v9h14v-9M9 20v-6h6v6"/>',
  map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Zm6-3v15m6-12v15"/>',
  flask:'<path d="M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10"/>',
  arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>'
};

icons.windows='<path fill="currentColor" stroke="none" d="M2 4l9-1v8H2Zm11-1 9-1v9h-9ZM2 13h9v8l-9-1Zm11 0h9v9l-9-1Z"/>';
icons.apple='<path fill="currentColor" stroke="none" d="M16.3 2c.2 2-1.4 4-3.3 4.3-.3-2 1.5-4 3.3-4.3ZM19.8 16.6c-.7 1.6-2.2 4.8-4.2 4.8-1.2 0-1.8-.8-3.4-.8s-2.2.8-3.4.8c-2 0-4.9-5-4.9-9 0-3.7 2.4-5.5 4.8-5.5 1.5 0 2.7.9 3.6.9s2.3-1 4-1c1.3 0 2.8.6 3.7 1.9-3.2 1.9-3.1 5.8-.2 7.9Z"/>';
icons.linux='<path d="M8 10c0-5 1-8 4-8s4 3 4 8l4 7-3 4H7l-3-4Z"/><ellipse cx="12" cy="15" rx="4" ry="5"/><path d="m10 9 2 2 2-2Z"/><circle cx="10.5" cy="7" r=".7"/><circle cx="13.5" cy="7" r=".7"/>';
icons.android='<path d="M5 10a7 7 0 0 1 14 0ZM5 12h14v7H5Zm3 7v3m8-3v3M2 12v6m20-6v6M8 5 6 2m10 3 2-3"/><circle cx="9" cy="8" r=".6"/><circle cx="15" cy="8" r=".6"/>';

function icon(name, cls='icon') {
  return '<svg class="'+cls+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>';
}
const crest = '<svg class="crest" viewBox="0 0 48 52" aria-hidden="true"><path d="m24 2 21 12v24L24 50 3 38V14Z" fill="#12283a" stroke="#e8c17b" stroke-width="2"/><path d="m24 7 14 19-14 19-14-19Z" fill="#58cdbd" stroke="#b5f1dc"/><path d="M24 7v38l-9-19Z" fill="#267c85"/></svg>';
const pages = {
  index: ['Eternal Lands — Guia para começar no MMORPG','Conheça Eternal Lands, explore o mundo do MMORPG e encontre orientações para dar seus primeiros passos.','Início'],
  mundo: ['Mundo de Eternal Lands — Guia de exploração','Conheça a exploração, as missões e os caminhos disponíveis no mundo de Eternal Lands.','Mundo'],
  habilidades: ['Habilidades de Eternal Lands — Guia de início','Entenda como desenvolver habilidades de coleta, alquimia e criação em Eternal Lands.','Habilidades'],
  comunidade: ['Comunidade de Eternal Lands — Guia de interação','Saiba como conhecer a comunidade de Eternal Lands e encontrar recursos de ajuda.','Comunidade'],
  marketplace: ['Marketplace — Guia de Eternal Lands','Acompanhe a preparação do guia de comércio de Eternal Lands e consulte recursos do jogo.','Marketplace'],
  downloads: ['Downloads de Eternal Lands — Onde obter o jogo','Encontre a página de downloads de Eternal Lands e orientações para começar a jogar.','Downloads'],
  sobre: ['Sobre este guia — Eternal Lands','Conheça a proposta, as fontes e os limites deste guia independente de Eternal Lands.','Sobre']
};
const navKeys = ['index','mundo','habilidades','comunidade','marketplace','downloads'];
function nav(key) {
  return navKeys.map(k=>'<a href="'+k+'.html"'+(key===k?' aria-current="page"':'')+'>'+pages[k][2]+'</a>').join('');
}
function button(href,label,style='primary',external=false) {
  return '<a class="button '+style+'" href="'+href+'"'+(external?' target="_blank" rel="noopener noreferrer"':'')+'>'+label+icon('arrow')+'</a>';
}
function card(symbol,title,copy,href,label,tag='') {
  return '<article class="card"><div class="cardArt art-'+symbol+'">'+icon(symbol,'cardSymbol')+'</div><div class="cardBody">'+(tag?'<span class="eyebrow">'+tag+'</span>':'')+'<h3>'+title+'</h3><p>'+copy+'</p><a class="textLink" href="'+href+'">'+label+icon('arrow')+'</a></div></article>';
}
function intro(kicker,title,copy,symbol) {
  return '<section class="pageIntro"><div class="introIcon">'+icon(symbol)+'</div><span class="eyebrow">'+kicker+'</span><h1>'+title+'</h1><p>'+copy+'</p></section>';
}
const body = {};
body.index = '<section class="hero"><img class="heroArt" src="world-art.svg" alt="" fetchpriority="high"><div class="heroShade"></div><div class="heroContent"><span class="eyebrow"><i></i> Guia de aventura</span><h1>Eternal Lands</h1><p>Um MMORPG de fantasia para explorar, desenvolver habilidades e conhecer uma comunidade de jogadores.</p><div class="actions">'+button('downloads.html','Como jogar')+button('mundo.html','Explorar o mundo','secondary')+'</div></div><span class="artCredit">Arte conceitual</span></section>'+
  '<section class="section"><div class="sectionHeading"><div><span class="eyebrow">Primeiros passos</span><h2>Conheça o mundo</h2></div><p>Encontre um caminho para começar sua jornada.</p></div><div class="cards">'+
  card('map','Exploração','Conheça áreas, missões e caminhos pelo mundo de fantasia.','mundo.html','Conhecer o mundo','01 · Mundo')+
  card('flask','Habilidades','Desenvolva atividades como coleta, alquimia e criação.','habilidades.html','Ver habilidades','02 · Progressão')+
  card('people','Comunidade','Descubra como interagir com outros jogadores e buscar ajuda.','comunidade.html','Conhecer a comunidade','03 · Conexões')+'</div></section>'+
  '<section class="callout"><div class="callIcon">'+icon('shop')+'</div><div><span class="eyebrow">Em preparação</span><h2>Marketplace</h2><p>Estamos preparando uma página de orientação sobre o comércio no jogo.</p></div>'+button('marketplace.html','Ver detalhes','secondary')+'</section>'+
  '<section class="section faq"><div class="sectionHeading"><div><span class="eyebrow">Dúvidas iniciais</span><h2>Antes de começar</h2></div></div><details><summary>Eternal Lands é gratuito?</summary><p>O site do jogo apresenta Eternal Lands como um MMORPG gratuito. Consulte a página oficial para conhecer os detalhes e as condições.</p></details><details><summary>Onde encontro o jogo?</summary><p>Use a página de downloads do site oficial. Nosso guia reúne o caminho para as plataformas disponíveis.</p></details><details><summary>Preciso escolher uma classe?</summary><p>O jogo não exige uma classe fixa. Você pode desenvolver diferentes habilidades com o mesmo personagem.</p></details></section>';
body.mundo = intro('Exploração','O mundo de Eternal Lands','Explore um universo de fantasia com mapas, missões e espaços para descobrir no seu próprio ritmo.','map')+
  '<section class="section cards two">'+card('compass','Mapas e regiões','A exploração passa por regiões, construções, cavernas e áreas que vale a pena conhecer.',''+links.features,'Consultar recursos','Exploração')+
  card('book','Missões','As missões oferecem objetivos para orientar a jornada. O jogo também descreve atividades diárias.',''+links.manual,'Consultar o manual','Jornada')+'</section><div class="callout"><div class="callIcon">'+icon('compass')+'</div><div><h2>Comece pelo tutorial</h2><p>O tutorial inicial ajuda a conhecer os comandos básicos.</p></div>'+button('downloads.html','Como jogar','secondary')+'</div>';
body.habilidades = intro('Progressão','Habilidades e criação','Eternal Lands permite desenvolver habilidades sem escolher uma classe fixa.','flask')+
  '<section class="section cards">'+card('leaf','Coleta','Reúna recursos no mundo para usar em outras atividades.',links.skills,'Guia oficial','Recursos')+
  card('flask','Alquimia','Combine recursos para produzir essências e outros materiais.',links.skills,'Guia oficial','Produção')+
  card('spark','Criação','Explore atividades como fabricação, artesanato e costura.',links.skills,'Guia oficial','Ofícios')+'</section>';
body.comunidade = intro('Conexões','Comunidade','Conheça as formas de interação descritas pelo jogo e encontre caminhos para pedir ajuda.','people')+
  '<section class="section cards two">'+card('people','Grupos e guildas','Jogadores podem conversar, formar guildas e colaborar em atividades.',''+links.features,'Recursos do jogo','Conexões')+
  card('book','Ajuda e orientações','O site oficial reúne manual, guias e acesso aos espaços de ajuda da comunidade.',''+official+'index.php','Abrir site oficial','Suporte')+'</section>';
body.marketplace = intro('Em preparação','Marketplace','Esta seção do guia está em preparação. Ainda não há catálogo ou ofertas disponíveis nesta página.','shop')+
  '<section class="callout"><div class="callIcon">'+icon('book')+'</div><div><h2>Enquanto isso</h2><p>Consulte o manual do jogo para conhecer as interfaces e orientações disponíveis.</p></div>'+button(links.manual,'Abrir manual','secondary',true)+'</section>';
body.downloads = intro('Como jogar','Downloads de Eternal Lands','Acesse a página oficial para consultar os instaladores e as instruções da sua plataforma.','download')+
  '<section class="section"><div class="platforms">'+['Windows','macOS','Linux','Android'].map((p,i)=>'<article class="platform"><span class="platformLetter" aria-hidden="true">'+icon(['windows','apple','linux','android'][i])+'</span><h3>'+p+'</h3><p>Consulte a versão e as instruções na página oficial.</p>'+button(links.download,'Ver downloads','secondary',true)+'</article>').join('')+'</div></section>'+
  '<section class="section faq"><h2>Antes de instalar</h2><p>Confira os requisitos e leia a licença apresentada pelo site oficial. Os arquivos são fornecidos diretamente pela página do jogo.</p></section>';
body.sobre = intro('Transparência','Sobre este guia','Um guia independente em português para conhecer Eternal Lands e encontrar os recursos do jogo.','book')+
  '<section class="section prose"><h2>Proposta</h2><p>Este site organiza informações públicas para ajudar novos jogadores. Não é o site oficial do jogo e não representa seus desenvolvedores.</p><h2>Fontes</h2><ul><li><a href="'+official+'index.php">Apresentação oficial de Eternal Lands</a></li><li><a href="'+links.features+'">Recursos do jogo</a></li><li><a href="'+links.skills+'">Guia de habilidades</a></li><li><a href="'+links.download+'">Página oficial de downloads</a></li></ul><h2>Arte e disponibilidade</h2><p>A arte da capa é conceitual e não é uma captura do jogo. A seção Marketplace está em preparação.</p></section>';
function render(key) {
  const [title,description] = pages[key];
  return '<!doctype html>\n<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'+
    '<title>'+title+'</title><meta name="description" content="'+description+'"><meta name="theme-color" content="#101b28">'+
    '<meta property="og:type" content="website"><meta property="og:title" content="'+title+'"><meta property="og:description" content="'+description+'">'+
    '<link rel="icon" href="crest.svg" type="image/svg+xml"><link rel="stylesheet" href="site.css"></head><body>'+
    '<a class="skip" href="#conteudo">Pular para o conteúdo</a><header class="header"><div class="shell headerInner"><a class="brand" href="index.html">'+crest+'<span><b>ETERNAL LANDS</b><small>GUIA INDEPENDENTE</small></span></a>'+
    '<button class="menuToggle" aria-expanded="false" aria-controls="mainNav">Menu</button><nav id="mainNav" aria-label="Navegação principal">'+nav(key)+'</nav></div></header>'+
    '<main id="conteudo" class="shell">'+body[key]+'</main><footer class="footer"><div class="shell footerInner"><div><b>Eternal Lands</b><p>Guia independente em português.</p></div><div><a href="sobre.html">Sobre e fontes</a><a href="'+official+'" target="_blank" rel="noopener noreferrer">Site do jogo ↗</a></div></div></footer>'+
    '<script src="site.js" defer></script></body></html>\n';
}
for(const key of Object.keys(pages)) fs.writeFileSync(path.join(root,key+'.html'),render(key));
fs.writeFileSync(path.join(root,'crest.svg'),'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 52">'+crest.replace(' class="crest"','')+'</svg>');
fs.writeFileSync(path.join(root,'robots.txt'),'User-agent: *\nAllow: /\n');
console.log('Páginas geradas:',Object.keys(pages).length);
require('./enhance.cjs');
require('./render-gallery.cjs');
require('./improve.cjs');
require('./translate-pages.cjs');
require('./branding.cjs');
require('./presentation.cjs');
require('./remove-downloads.cjs');
require('./export.cjs');




