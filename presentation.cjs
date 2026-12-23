const fs=require('node:fs'),path=require('node:path');
const replacements=[
["Find guidance for the demo and links to the original project\x27s channels.","Find help for Aurora Trails and links to the Eternal Lands project."],
["Discover the demo\x27s scenes.","Discover the adventure scenes."],
['<b>AURORA TRAILS</b><small>BROWSER ADVENTURE</small>','<b>ETERNAL LANDS</b><small>GAME RESOURCES</small>'],
['Aurora Trails · Browser Adventure','Eternal Lands · Game Resources'],
['Aurora Trails is a browser adventure. Eternal Lands is a separate MMORPG.','Aurora Trails is a separate browser adventure and is not affiliated with Eternal Lands.'],
['<h1>Aurora Trails</h1>','<h1>Eternal Lands</h1>'],
['Explore a fantasy world, collect crystals and discover portals directly in your browser. Aurora Trails is a separate game from Eternal Lands.','Explore Eternal Lands resources, skills and downloads. You can also play Aurora Trails, a separate browser adventure.'],
['Aurora Trails — Browser Adventure','Eternal Lands — Game Resources'],
['Explore Aurora Trails in your browser. Discover scenes, collect crystals and find portals.','Explore Eternal Lands resources, skills and downloads, or play the separate Aurora Trails browser adventure.'],
['Explore Aurora Trails directly in your browser.','Explore Eternal Lands resources and the separate Aurora Trails browser adventure.'],
['What is Aurora Trails?','About Eternal Lands and Aurora Trails'],
['Aurora Trails is a browser exploration game featuring three scenes, collectible crystals and portals. Eternal Lands is a separate MMORPG with its own client.','Eternal Lands is a fantasy MMORPG with its own client. Aurora Trails is a separate browser exploration game featuring three scenes, collectible crystals and portals.'],
['About This Guide — Eternal Lands','About This Site — Eternal Lands'],
['About this guide','About this site'],
['Independent Eternal Lands Guide','Eternal Lands Resources'],
['This site features Aurora Trails and information about Eternal Lands. Aurora Trails is a separate browser adventure. This website is not affiliated with the developers of Eternal Lands.','This site provides information about Eternal Lands and features Aurora Trails, a separate browser adventure. This website is not affiliated with the developers of Eternal Lands.'],
['Eternal Lands Starter Guide — Aurora Trails','Eternal Lands Starter Guide'],
['Aurora Trails runs in your browser and introduces exploration and crystal collection. Eternal Lands is a separate MMORPG with its own client. Consult the project\'s instructions to play the original.','Aurora Trails is a separate browser adventure featuring exploration and crystal collection. Eternal Lands is an MMORPG with its own client. Consult the project\'s instructions to play Eternal Lands.']
];
for(const f of fs.readdirSync(__dirname).filter(f=>f.endsWith('.html'))){
 const p=path.join(__dirname,f);let s=fs.readFileSync(p,'utf8');
 for(const [a,b] of replacements)s=s.split(a).join(b);
 fs.writeFileSync(p,s);
}
