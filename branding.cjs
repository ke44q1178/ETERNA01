const fs=require('node:fs'),path=require('node:path');
const root=__dirname;
const replacements=[
['<b>ETERNAL LANDS</b><small>INDEPENDENT GUIDE</small>','<b>AURORA TRAILS</b><small>BROWSER ADVENTURE</small>'],
['Eternal Lands · Independent guide','Aurora Trails · Browser Adventure'],
['Aurora Trails is a demo created for this guide.','Aurora Trails is a browser adventure. Eternal Lands is a separate MMORPG.'],
['Independent guide · Demo','Browser Adventure'],
['Eternal Lands — Guide and Browser Demo','Aurora Trails — Browser Adventure'],
['Discover the fantasy MMORPG and try an exploration adventure in your browser. The demo is independent of the original game.','Explore a fantasy world, collect crystals and discover portals directly in your browser. Aurora Trails is a separate game from Eternal Lands.'],
['What is Eternal Lands?','What is Aurora Trails?'],
['Eternal Lands is a fantasy MMORPG where players explore an online world, develop skills and interact with a community. The original game uses its own client.','Aurora Trails is a browser exploration game featuring three scenes, collectible crystals and portals. Eternal Lands is a separate MMORPG with its own client.'],
['Independent demo','Browser adventure'],['Play the demo','Play Aurora Trails'],['Start demo','Start adventure'],
['Demo scenes','Adventure scenes'],['Enlarged demo scene','Enlarged adventure scene'],
['Enable JavaScript to play the demo.','Enable JavaScript to play Aurora Trails.'],
['Aurora Trails is an original demo created for this guide. The Eternal Lands MMORPG is provided by its original project through desktop and mobile clients.','Aurora Trails is a browser adventure. Eternal Lands is a separate MMORPG provided by its own project through desktop and mobile clients.'],
['Play in Your Browser — Aurora Trails','Aurora Trails — Browser Adventure'],
['Explore three scenes in the Aurora Trails browser demo.','Explore three scenes in the Aurora Trails browser adventure.'],
['Explore three scenes in an original demo created for this guide.','Explore three scenes in Aurora Trails, a browser adventure.'],
['<h1>Eternal Lands</h1>','<h1>Aurora Trails</h1>'],
['Demo questions','Adventure questions'],['Open demo','Open adventure'],
['The Aurora Trails demo runs in your browser.','Aurora Trails runs in your browser.'],
['The demo and planner run in your browser.','The adventure and planner run in your browser.'],
['Demo data','Adventure data'],
['This site organizes public information to help new players. It is not the official game website and does not represent its developers.','This site features Aurora Trails and information about Eternal Lands. Aurora Trails is a separate browser adventure. This website is not affiliated with the developers of Eternal Lands.'],
['An independent guide to discovering Eternal Lands and finding game resources.','Explore Aurora Trails and find resources about Eternal Lands.'],
['Aurora Trails is an original demo for this guide.','Aurora Trails is a separate browser adventure.'],
['Aurora Trails is a demo created for this guide.','Aurora Trails is a browser adventure.'],
['Aurora Trails is an original demo created for this guide.','Aurora Trails is a separate browser adventure.'],
['Aurora Trails is an original demo created for this guide. The Eternal Lands MMORPG is provided by its original project through desktop and mobile clients.','Aurora Trails is a separate browser adventure. Eternal Lands uses its own desktop and mobile clients.'],
['The Aurora Trails browser demo','The Aurora Trails browser adventure'],
['This version does not send your game or planning choices','This version does not send your game or planning choices']
];
const titlePattern=new RegExp('<title>.*?</title>');
for(const f of fs.readdirSync(root).filter(f=>f.endsWith('.html'))){
 const p=path.join(root,f);let s=fs.readFileSync(p,'utf8');
 for(const [a,b] of replacements)s=s.split(a).join(b);
 if(f==='jogar.html')s=s.replace(titlePattern,'<title>Play Aurora Trails — Browser Adventure</title>');
 if(f==='index.html'){
  s=s.replace('<h1>Eternal Lands</h1>','<h1>Aurora Trails</h1>').replace(titlePattern,'<title>Aurora Trails — Browser Adventure</title>');
  s=s.replace(new RegExp('<meta name="description" content="[^"]*">'),'<meta name="description" content="Explore Aurora Trails in your browser. Discover scenes, collect crystals and find portals.">');
  s=s.replace(new RegExp('<meta property="og:title" content="[^"]*">'),'<meta property="og:title" content="Aurora Trails — Browser Adventure">');
  s=s.replace(new RegExp('<meta property="og:description" content="[^"]*">'),'<meta property="og:description" content="Explore Aurora Trails directly in your browser.">');
 }
 fs.writeFileSync(p,s);
}