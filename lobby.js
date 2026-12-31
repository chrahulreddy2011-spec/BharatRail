const fs = require('fs');
const p = 'www/index.html';
let s = fs.readFileSync(p, 'utf8');

const start = s.indexOf('<div id="menu"');
const end = s.indexOf('<div id="hud"', start);
if (start < 0 || end < 0) throw Error('Lobby section not found');

const html = `<div id="menu" class="lobby">
<header><b class="logo">BR</b><div><h1>BHARAT RAIL</h1><small>INDIAN RAILWAY SIMULATOR</small></div></header>
<main>
<section class="welcome"><small>RAILWAY SIMULATION</small><h2>Your journey<br>starts here.</h2><p>Choose your locomotive and prepare for your next journey.</p><h3>🇮🇳 NEW DELHI　━━▶　JHANSI</h3></section>
<section class="setup"><h2>SESSION SETUP</h2>
<div class="fields">
<label>PLAYER ROLE<select id="role"><option>Loco Pilot</option><option>Guard</option><option>TTE</option><option>Passenger</option></select></label>
<label>LOCOMOTIVE<select id="loco"></select></label>
<label>GAME MODE<select id="gameMode"><option>Single Player</option><option>Multiplayer</option></select></label>
<label>PLAYERS<select id="playerCount"><option>1 Player</option><option>2 Players</option><option>4 Players</option></select></label>
<label>ROUTE<select id="route"><option>New Delhi - Jhansi</option></select></label>
<label>WEATHER<select id="weather"><option>Clear Sky</option><option>Rain</option><option>Fog</option><option>Cloudy</option></select></label>
</div>
<div class="difficulty">DIFFICULTY <b id="difficultyValue">5 / 10</b><input id="difficulty" type="range" min="1" max="10" value="5"></div>
<div class="toggles"><label><input id="traffic" type="checkbox" checked> Railway Traffic</label><label><input id="fps" type="checkbox" checked> FPS Counter</label></div>
<button class="launch" id="start">▶ START GAME</button>
<div class="multiplayer"><button id="host">CREATE ROOM</button><input id="code" placeholder="ROOM CODE"><button id="join">JOIN</button></div>
<div id="net"></div></section></main>
<footer>BHARAT RAIL • BUILD YOUR JOURNEY</footer></div>`;

s = s.slice(0,start) + html + s.slice(end);
const css = `
#menu.lobby{inset:0;z-index:5;overflow:auto;box-sizing:border-box;padding:12px 4vw;background:linear-gradient(110deg,#061426,#173957);color:white}
.lobby header{display:flex;align-items:center;gap:12px}.logo{background:#efbd42;color:#14243a;padding:12px;border-radius:9px;font-size:23px}.lobby h1{font-size:20px;letter-spacing:3px;margin:0}.lobby header small{color:#a9bdd2;font-size:9px;letter-spacing:2px}
.lobby main{display:grid;grid-template-columns:.8fr 1.2fr;gap:20px;max-width:1050px;margin:auto;align-items:center;min-height:72vh}
.welcome{padding:15px}.welcome>small{color:#efbd42;letter-spacing:3px}.welcome h2{font-size:clamp(28px,5vw,48px);line-height:1.05}.welcome p{color:#c1d0df;max-width:280px}.welcome h3{font-size:12px;color:#efbd42;margin-top:30px}
.setup{background:#102b48;border:1px solid #45617d;border-radius:14px;padding:16px}.setup h2{font-size:15px;color:#efbd42;letter-spacing:2px}
.fields{display:grid;grid-template-columns:1fr 1fr;gap:9px}.fields label{font-size:10px;color:#bdccda}.fields select{display:block;width:100%;box-sizing:border-box;padding:9px;margin-top:4px;background:#244562;color:white;border:1px solid #56718b;border-radius:6px}
.difficulty{font-size:11px;margin-top:12px;color:#cbd8e4}.difficulty b{float:right;color:#efbd42}.difficulty input{width:100%;accent-color:#efbd42}.toggles{display:flex;gap:15px;flex-wrap:wrap;font-size:11px}.toggles input{width:auto;accent-color:#efbd42}
.launch{width:100%;padding:13px;margin-top:12px;background:#efbd42;color:#14243a;font-weight:bold}.multiplayer{display:flex;gap:5px;margin-top:8px}.multiplayer button{background:#315574;color:white;font-size:10px}.multiplayer input{min-width:0;flex:1;width:60px;background:#244562;color:white}#net{font-size:11px;color:#efbd42;margin-top:6px}
.lobby footer{text-align:center;color:#8da5bc;font-size:9px;letter-spacing:2px;margin-top:8px}
@media(max-width:600px){.lobby main{gap:5px}.welcome{padding:5px}.welcome p{font-size:11px}.setup{padding:9px}.fields{gap:5px}.fields select{padding:7px}}
`;
s = s.replace('</style>',css+'</style>');
s = s.replace("$('start').onclick=begin;", "$('difficulty').oninput=()=> $('difficultyValue').textContent=$('difficulty').value+' / 10';\n$('start').onclick=begin;");
fs.writeFileSync(p,s);
console.log('Lobby installed');
