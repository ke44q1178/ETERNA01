const fs=require('node:fs'),path=require('node:path');
const root=__dirname;
const stripAnchor=(s,href)=>s.replace(new RegExp('<a\\b[^>]*href="'+href+'"[^>]*>[\\s\\S]*?</a>','gi'),'');
for(const f of fs.readdirSync(root).filter(f=>f.endsWith('.html')&&f!=='downloads.html')){
 const p=path.join(root,f);let s=fs.readFileSync(p,'utf8');
 s=stripAnchor(s,'downloads\\.html');
 s=stripAnchor(s,'https://www\\.eternal-lands\\.com/page/download\\.php');
 s=s.replace(/<details><summary>Where can I find the game\?<\/summary>[\s\S]*?<\/details>/g,'');
 s=s.replace(/<section class="section prose editorial"><h2>2 · Enter the original game<\/h2>[\s\S]*?<\/section>/g,
 '<section class="section prose editorial"><h2>2 · Learn the interface</h2><p>Use the tutorial and game manual to learn the basic controls and inventory interface.</p><p><a href="https://www.eternal-lands.com/page/manual.php">Game manual</a></p></section>');
 s=s.replace(/<section class="section prose editorial"><h2>Before you start<\/h2>[\s\S]*?<\/section>/g,'');
 s=s.replace(/<section class="section faq"><h2>Before installing<\/h2>[\s\S]*?<\/section>/g,'');
 s=s.replace(/<li><\/li>/g,'').replace(/<a[^>]*href="[^"]*"[^>]*>Official downloads page<\/a>/g,'');
 s=s.replace(/<li><\/li>/g,'');
 s=s.replaceAll('Explore Eternal Lands resources, skills and downloads, or play the separate Aurora Trails browser adventure.','Explore Eternal Lands resources and skills, or play the separate Aurora Trails browser adventure.');
 s=s.replaceAll('Explore Eternal Lands resources, skills and downloads. You can also play Aurora Trails, a separate browser adventure.','Explore Eternal Lands resources and skills. You can also play Aurora Trails, a separate browser adventure.');
 s=s.replaceAll("Use the official website's downloads page. Our guide directs you to the available platforms.","Consult the official Eternal Lands website for information about the game.");
 s=s.replace(/<p class="demoNote">([\s\S]*?)<a[^>]*>View guidance<\/a>\.?<\/p>/g,'<p class="demoNote">$1</p>');
 s=s.replaceAll('Choose your platform on the official downloads page and read the instructions and license.','Read the game manual to understand the available controls.');
 s=s.replaceAll('Official downloads page','Official game website');
 s=s.replace(/<li><a[^>]*>Official game website<\/a><\/li>/g,'');
 s=s.replaceAll('It does not install or replace the MMORPG client.','Eternal Lands is a separate MMORPG.');
 s=s.replaceAll('A short exploration adventure, no installation needed.','A short exploration adventure in your browser.');
 fs.writeFileSync(p,s);
}
for(const f of [path.join(root,'downloads.html'),path.join(root,'public','downloads.html')]){
 if(fs.existsSync(f))fs.unlinkSync(f);
}

const sitemap=path.join(root,'sitemap.xml');
if(fs.existsSync(sitemap)){let xml=fs.readFileSync(sitemap,'utf8').replace(/<url>[^<]*<loc>[^<]*downloads\.html<\/loc><\/url>/g,'');fs.writeFileSync(sitemap,xml)}
