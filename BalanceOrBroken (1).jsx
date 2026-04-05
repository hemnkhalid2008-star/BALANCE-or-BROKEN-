import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════
   🎵  CHIPTUNE ENGINE  — 3 procedural tracks via Web Audio API
═══════════════════════════════════════════════════════════════ */
function makeChiptune() {
  let ac=null,gn=null,on=false,tid=null,ni=0,tk=0;
  const tracks=[
    {name:"LOBBY 🌙",n:[[440,400],[0,100],[523,200],[587,200],[659,400],[0,200],[659,200],[587,200],[523,200],[440,500],[0,200],[392,200],[440,200],[523,200],[440,600],[0,400],[523,200],[587,200],[659,200],[523,600],[0,500]]},
    {name:"BATTLE ⚔️",n:[[523,150],[659,150],[784,150],[880,150],[784,150],[659,150],[523,300],[0,100],[587,150],[784,150],[880,300],[0,100],[784,150],[659,150],[523,300],[0,150],[659,150],[784,150],[880,200],[784,150],[659,150],[523,600],[0,200]]},
    {name:"CHAOS ⚡",n:[[880,100],[784,100],[698,100],[784,100],[880,100],[932,200],[880,100],[784,100],[698,100],[659,100],[698,200],[784,100],[880,100],[932,100],[1046,200],[932,100],[880,100],[784,200],[698,100],[523,300],[0,150]]},
  ];
  function pn(f,d){
    if(!ac||!gn||f===0)return;
    const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;
    o.type='square';o.frequency.value=f;
    g.gain.setValueAtTime(0.07,t);
    g.gain.exponentialRampToValueAtTime(0.001,t+d/1000*0.75);
    o.connect(g);g.connect(gn);o.start(t);o.stop(t+d/1000+0.05);
  }
  function loop(){if(!on)return;const[f,d]=tracks[tk].n[ni++%tracks[tk].n.length];pn(f,d);tid=setTimeout(loop,d);}
  function stop(){on=false;clearTimeout(tid);try{ac?.close();}catch(e){}ac=null;gn=null;}
  function start(t=0,vol=0.25){stop();tk=t;ni=0;on=true;try{ac=new(window.AudioContext||window.webkitAudioContext)();gn=ac.createGain();gn.gain.value=vol;gn.connect(ac.destination);loop();}catch(e){on=false;}}
  return{start,stop,setVol:v=>{if(gn)gn.gain.value=Math.max(0,Math.min(1,v));},tracks};
}

/* ═══════════════════════════════════════════════════════════════
   📋  QUESTION BANK  — 107 questions across 9 categories
═══════════════════════════════════════════════════════════════ */
const QB = [
  // ── ORIGINALS ──
  {text:"Pet gives ×1000 gold/sec with no drawback",correct:"broken",cat:"pets",d:1},
  {text:"Strong sword — but 5-second cooldown between swings",correct:"balanced",cat:"weapons",d:1},
  {text:"More chickens = more money. No cap. Ever.",correct:"broken",cat:"economy",d:1},
  {text:"Speed potion: 3 sec boost, 60 sec cooldown",correct:"balanced",cat:"abilities",d:1},
  {text:"One-shot pistol with 0.1 second reload time",correct:"broken",cat:"weapons",d:1},
  {text:"Rare item that's only 10% stronger than common items",correct:"balanced",cat:"items",d:2},
  {text:"Shield blocks 100% damage — shatters after exactly 3 hits",correct:"balanced",cat:"items",d:2},
  {text:"The best weapon in the game requires a 100-hour grind",correct:"balanced",cat:"progression",d:2},
  {text:"Healer fully revives any ally — 10s cast, zero other abilities",correct:"balanced",cat:"abilities",d:2},
  {text:"Pay $1 real money → invincibility for 1 match",correct:"broken",cat:"monetization",d:2},
  {text:"AFK players earn exactly half the resources of active players",correct:"balanced",cat:"economy",d:2},
  {text:"Magic spell: 9999 damage, costs 9999 mana",correct:"balanced",cat:"abilities",d:2},
  {text:"New players get 2× XP boost — permanently",correct:"broken",cat:"progression",d:2},
  {text:"1000 common items can be crafted into 1 legendary item",correct:"balanced",cat:"crafting",d:2},
  {text:"Perfect-timed jump cancels ALL incoming damage — learnable in 2 hours",correct:"broken",cat:"mechanics",d:3},
  {text:"Losing matches gives slightly better loot drops",correct:"balanced",cat:"pvp",d:3},
  {text:"Best character is locked behind the highest competitive rank",correct:"balanced",cat:"progression",d:3},
  {text:"Final boss has 10× the HP of the second-hardest boss",correct:"balanced",cat:"pve",d:3},
  {text:"Free cosmetic item gives +1% permanent attack speed",correct:"broken",cat:"monetization",d:3},
  {text:"A speedrun exploit exists that skips 30% of the game",correct:"balanced",cat:"mechanics",d:3},
  // ── WEAPONS ──
  {text:"Sniper: instant kill, but 10-second reload and makes loud noise",correct:"balanced",cat:"weapons",d:2},
  {text:"Knife attacks 500× per second, each hit deals 1 damage",correct:"broken",cat:"weapons",d:2},
  {text:"Every kill permanently increases your damage by 1%, no cap",correct:"broken",cat:"weapons",d:2},
  {text:"Axe crits for 3× damage — but only 5% of the time",correct:"balanced",cat:"weapons",d:2},
  {text:"Flamethrower: continuous damage, but slowly melts your own armor",correct:"balanced",cat:"weapons",d:3},
  {text:"Pistol loses 10% damage each shot. Resets fully on reload.",correct:"balanced",cat:"weapons",d:3},
  {text:"Legendary sword is free and available at game start",correct:"broken",cat:"weapons",d:1},
  {text:"Bow: 3× damage but requires 2 full seconds to aim and draw",correct:"balanced",cat:"weapons",d:1},
  {text:"Chainsaw ignores all armor AND poisons enemies for 60 seconds",correct:"broken",cat:"weapons",d:2},
  {text:"Sword permanently absorbs 5% of each victim's max HP",correct:"broken",cat:"weapons",d:3},
  {text:"Magic staff fires free shots but drains 3% HP per second while held",correct:"balanced",cat:"weapons",d:3},
  {text:"Grenade: huge damage, 15-second cooldown, small ammo pool",correct:"balanced",cat:"weapons",d:1},
  {text:"Critical hits deal 1.5× damage at 20% chance, ignore 10% defense",correct:"balanced",cat:"weapons",d:3},
  // ── PETS ──
  {text:"Pet tanks exactly 1 hit for you, vanishes for 30 seconds after",correct:"balanced",cat:"pets",d:1},
  {text:"Each pet gives +10% loot. Players can own unlimited pets.",correct:"broken",cat:"pets",d:2},
  {text:"Pet attacks for 8% of your max damage. Strict cap: 1 pet per player.",correct:"balanced",cat:"pets",d:2},
  {text:"Pet revives you at 10% HP once per dungeon, then permanently leaves",correct:"balanced",cat:"pets",d:2},
  {text:"Pet generates 1 gold/sec passively. No cap on number of pets.",correct:"broken",cat:"pets",d:2},
  {text:"Rare pet doubles XP — but permanently dies after you lose 3 fights",correct:"balanced",cat:"pets",d:3},
  {text:"Baby dragon: weak now, becomes powerful after 200 real-world hours",correct:"broken",cat:"pets",d:3},
  {text:"Pet that copies your current weapon stats and fights alongside you",correct:"broken",cat:"pets",d:3},
  {text:"Each pet adds +1 to ALL your stats. Hard cap at 10 pets.",correct:"broken",cat:"pets",d:3},
  {text:"Pet heals 1% max HP/sec. But costs 50% of all gold you ever earn.",correct:"balanced",cat:"pets",d:3},
  // ── ECONOMY ──
  {text:"Crafting mats sell for 10% of the finished item's value",correct:"balanced",cat:"economy",d:1},
  {text:"Auction house charges 0% fee. Items can be relisted infinitely.",correct:"broken",cat:"economy",d:2},
  {text:"Dying costs 10% of your carried gold. Bank storage is free.",correct:"balanced",cat:"economy",d:2},
  {text:"New players start with 10× the starting gold of veteran players",correct:"broken",cat:"economy",d:2},
  {text:"Game economy has 1% inflation per real-world week",correct:"balanced",cat:"economy",d:3},
  {text:"Selling duplicate items gives double the normal sell price",correct:"broken",cat:"economy",d:2},
  {text:"Premium currency earns 0.1% compound interest per hour in the bank",correct:"broken",cat:"economy",d:3},
  {text:"Black market sells rare items for 5× the normal shop price",correct:"balanced",cat:"economy",d:2},
  {text:"Dungeon loot scales to player level, with a hard max cap",correct:"balanced",cat:"economy",d:2},
  {text:"Players can loan gold to others at self-set interest rates",correct:"balanced",cat:"economy",d:3},
  {text:"Daily login bonus: exactly 100 gold, same amount every day",correct:"balanced",cat:"economy",d:2},
  // ── ABILITIES ──
  {text:"Dash: covers 3 meters, 4-second cooldown",correct:"balanced",cat:"abilities",d:1},
  {text:"Teleport: instant, no cooldown, no mana cost",correct:"broken",cat:"abilities",d:1},
  {text:"Invisibility: 10 sec, 60 sec cooldown. Can't attack while invisible.",correct:"balanced",cat:"abilities",d:2},
  {text:"Time stop: everything freezes for 3s. You can still attack. 120s cd.",correct:"balanced",cat:"abilities",d:2},
  {text:"Passive: 1% chance to instantly kill any enemy, including final bosses",correct:"broken",cat:"abilities",d:3},
  {text:"Area heal: 30% HP to all nearby allies. 45-second cooldown.",correct:"balanced",cat:"abilities",d:2},
  {text:"Clone: 50% of your stats, lasts 8 seconds, 30-second cooldown",correct:"balanced",cat:"abilities",d:2},
  {text:"Passive: permanently copies a random enemy ability every 10 kills",correct:"broken",cat:"abilities",d:3},
  {text:"Fire blast: 150 dmg, 8s cd, costs 40 mana. Your max mana is 100.",correct:"balanced",cat:"abilities",d:2},
  {text:"Passive: +1% permanent lifesteal per kill. No cap.",correct:"broken",cat:"abilities",d:2},
  {text:"Ground slam: 200 AoE damage, 20s cooldown, 1-second wind-up",correct:"balanced",cat:"abilities",d:3},
  {text:"Buff: double all damage if untouched for 10 seconds. Always available.",correct:"broken",cat:"abilities",d:3},
  {text:"Ability costs 50% of current HP. Deals 10× HP spent as damage.",correct:"balanced",cat:"abilities",d:3},
  // ── MULTIPLAYER / PVP ──
  {text:"Top-ranked players earn double rewards in all modes — permanently",correct:"broken",cat:"pvp",d:2},
  {text:"New players are matched directly with veterans in ranked mode",correct:"broken",cat:"pvp",d:1},
  {text:"Losing a ranked match gives you 75% of the winner's XP",correct:"balanced",cat:"pvp",d:2},
  {text:"Griefers get forcefully PvP-flagged for 30 minutes as punishment",correct:"balanced",cat:"pvp",d:2},
  {text:"Teaming in battle royale: server detects it → both players instantly die",correct:"balanced",cat:"pvp",d:2},
  {text:"PvP kill: +10 gold. PvP death: -50 gold. Always.",correct:"balanced",cat:"pvp",d:3},
  {text:"Safe zones exist where nothing can enter. Ever. At all.",correct:"broken",cat:"pvp",d:3},
  {text:"Guilds can only declare war on guilds that agree to the war",correct:"balanced",cat:"pvp",d:2},
  // ── CRAFTING / PROGRESSION ──
  {text:"Crafting failures destroy materials but still grant crafting XP",correct:"balanced",cat:"crafting",d:2},
  {text:"Disenchanting any item returns exactly 100% of its materials",correct:"broken",cat:"crafting",d:2},
  {text:"Max-level players convert surplus XP to gold at a fixed rate",correct:"balanced",cat:"crafting",d:2},
  {text:"Crafting the same item past 3 copies gives heavily diminishing returns",correct:"balanced",cat:"crafting",d:3},
  {text:"Gear durability degrades each use. Repair costs are fixed.",correct:"balanced",cat:"crafting",d:2},
  {text:"Legendary crafting: 1% success. Complete material loss on failure.",correct:"balanced",cat:"crafting",d:3},
  {text:"Any gear can be upgraded unlimited times for the exact same cost",correct:"broken",cat:"crafting",d:2},
  // ── STATS / RPG ──
  {text:"Intelligence adds 0.5% XP gain per point. Completely uncapped.",correct:"broken",cat:"stats",d:3},
  {text:"Speed reduces cooldowns by 0.1% per point. Hard cap at 50 points.",correct:"balanced",cat:"stats",d:2},
  {text:"Luck stat: +1% loot quality per point. Hard cap at 20 points.",correct:"balanced",cat:"stats",d:2},
  {text:"Warriors start with 50 more Strength than all other classes",correct:"broken",cat:"stats",d:2},
  {text:"Defense reduces damage taken by 1% per point. Max: 75% reduction.",correct:"balanced",cat:"stats",d:2},
  {text:"Agility adds 0.5% dodge chance per point. No upper limit.",correct:"broken",cat:"stats",d:3},
  {text:"Passive: +1 permanent max HP per kill. No cap ever.",correct:"broken",cat:"stats",d:3},
  {text:"+1 damage per 10 Strength. Hard capped at 500 Strength.",correct:"balanced",cat:"stats",d:2},
  // ── TRAP QUESTIONS (designed to trick you) ──
  {text:"Ability uses 100% of your mana. Deals exactly 10× mana spent as damage.",correct:"balanced",cat:"trap",d:3},
  {text:"+1% damage for every 1% of HP missing. Full effect at 1 HP.",correct:"broken",cat:"trap",d:3},
  {text:"Item: +50% gold earned. Permanent downside: always visible on enemy maps.",correct:"balanced",cat:"trap",d:3},
  {text:"Boss splits into 2 copies on death. Each copy has 30% of original HP.",correct:"balanced",cat:"trap",d:3},
  {text:"Healing potion: 500 gold, 50% HP restored, max 1 in inventory",correct:"balanced",cat:"trap",d:3},
  {text:"Each death makes your next respawn 5 seconds faster. No floor.",correct:"broken",cat:"trap",d:3},
  {text:"Passive: +5% speed when below 50% HP. Triggers once per fight only.",correct:"balanced",cat:"trap",d:3},
  {text:"Tower defense: each wave has exactly 5 more enemies than the last. Forever.",correct:"broken",cat:"trap",d:3},
  {text:"Armor reduces all damage by 90%. Melts instantly in fire zones.",correct:"balanced",cat:"trap",d:3},
  {text:"Spell costs 100% of YOUR current HP to deal 50× your max HP in AoE",correct:"broken",cat:"trap",d:3},
  // ── WILD ──
  {text:"Dancing emote gives +2% damage for 5 seconds. 10s cooldown.",correct:"balanced",cat:"wild",d:2},
  {text:"Eating food gives random buffs AND random debuffs at the same time",correct:"balanced",cat:"wild",d:2},
  {text:"Rain weather: fire spells deal 0. Ice spells deal 2× damage.",correct:"balanced",cat:"wild",d:2},
  {text:"Dying in lava permanently destroys every item you were carrying",correct:"broken",cat:"wild",d:2},
  {text:"Enemies that kill a player become 10% stronger — server-wide, forever",correct:"broken",cat:"wild",d:3},
  {text:"Catching butterflies gives 0.001% XP. Limited to once per day.",correct:"balanced",cat:"wild",d:1},
  {text:"Guild that defeats the world boss gets exclusive cosmetics for 1 week",correct:"balanced",cat:"wild",d:2},
  {text:"Server-wide event: everyone gets 2× XP for 1 hour, once per month",correct:"balanced",cat:"wild",d:1},
  {text:"Saying 'please' in chat lets other players buff you voluntarily",correct:"balanced",cat:"wild",d:1},
  {text:"Falling damage replaced by a bounce that heals you on impact",correct:"broken",cat:"wild",d:2},
];

/* ═══════════════════════════════════════════════════════════════
   🎮  GAME MODES
═══════════════════════════════════════════════════════════════ */
const MODES = [
  {id:"classic",   name:"Classic",        emoji:"🎮", color:"#00e5ff", desc:"15 rounds. The original.",                  unlocked:true},
  {id:"speed",     name:"Speed Mode",     emoji:"⚡", color:"#ff6b00", desc:"3 seconds per answer. Pure instinct.",       unlocked:true},
  {id:"onelife",   name:"One Life",       emoji:"💀", color:"#ff1744", desc:"One mistake = game over. No exceptions.",    unlocked:true},
  {id:"random",    name:"Random Mode",    emoji:"🎲", color:"#9c6bff", desc:"20 random questions. All categories.",       unlocked:true},
  {id:"explain",   name:"Explain Mode",   emoji:"🧠", color:"#7c4dff", desc:"Explain every answer or lose the point.",    unlocked:false, coming:"PART 2"},
  {id:"trap",      name:"Trap Mode",      emoji:"😈", color:"#e040fb", desc:"Tricky scenarios. Nothing is obvious.",      unlocked:false, coming:"PART 2"},
  {id:"fixonly",   name:"Fix Only",       emoji:"🔧", color:"#ffc400", desc:"Everything is broken. You must fix it all.", unlocked:false, coming:"PART 2"},
  {id:"build",     name:"Build Mode",     emoji:"🧩", color:"#00e676", desc:"Build a balanced system from scratch.",      unlocked:false, coming:"PART 2"},
  {id:"1v1",       name:"1v1 Mode",       emoji:"🆚", color:"#40c4ff", desc:"You vs someone. Someone judges.",            unlocked:false, coming:"PART 2"},
  {id:"nerf",      name:"Nerf/Buff",      emoji:"📉", color:"#ff5722", desc:"Round 1 nerf only. Round 2 buff only.",     unlocked:false, coming:"PART 3"},
  {id:"hidden",    name:"Hidden Problem", emoji:"🕵️", color:"#29b6f6", desc:"Sounds fine. Find the secret exploit.",     unlocked:false, coming:"PART 3"},
  {id:"exploit",   name:"Exploit Mode",   emoji:"💣", color:"#ff6090", desc:"Find how to completely break this system.",  unlocked:false, coming:"PART 3"},
  {id:"limit",     name:"Limit Mode",     emoji:"⛔", color:"#b2ff59", desc:"Must add a limit, cooldown or downside.",   unlocked:false, coming:"PART 3"},
  {id:"meta",      name:"Meta Killer",    emoji:"👑", color:"#ffd740", desc:"Everyone's abusing one thing. Fix the meta.",unlocked:false, coming:"PART 3"},
  {id:"tournament",name:"Tournament",     emoji:"🏆", color:"#ffab40", desc:"Multi-round elimination. Final boss round.", unlocked:false, coming:"PART 3"},
];

/* ─── RESPONSES ─────────────────────────────────────────────── */
const ROAST_W = [
  "My little sister would've gotten that.",
  "Were you even reading the scenario?",
  "Game devs worldwide just cried a little.",
  "That's... impressively wrong.",
  "Bro. BRO.",
  "You just broke game design itself.",
  "The only thing broken here is your game sense.",
  "Even button-mashing would've done better.",
  "Sir this is a Wendy's.",
  "I've seen better calls from a Magic 8-Ball.",
  "That's not how any of this works.",
  "I physically cringed.",
  "New record: worst call of the day.",
  "Did you confuse balanced with broken again? Yes. Yes you did.",
  "Next time try reading the scenario first. Wild idea, I know.",
];
const ROAST_T = [
  "You froze like a new player in PvP.",
  "The timer ran out. And so did my faith in you.",
  "5-second cooldown? More like 0 brain cells.",
  "Even your grandma decides faster.",
  "Clock said nope. And honestly, mood.",
  "Speed Mode is gonna destroy you 💀",
];
const PRAISE = [
  "Not bad. Not bad at all.",
  "Correct! You might survive beta testing.",
  "Finally, someone who gets it.",
  "Game designer energy detected.",
  "Chef's kiss. Actually balanced.",
  "Based response. Much respect.",
  "The devs would be proud.",
  "Certified game balance enjoyer.",
  "Galaxy brain. Correct.",
  "You passed. Barely. But still.",
  "That's the right call. Big brain activated.",
];
const STREAK_MSG = {3:"🔥 ON FIRE",5:"🔥🔥 UNSTOPPABLE",10:"🔥🔥🔥 LEGENDARY"};
const TITLES = [
  {min:20,label:"GAME DESIGN GOD",emoji:"👑"},
  {min:15,label:"SENIOR DEVELOPER",emoji:"💼"},
  {min:10,label:"JUNIOR TESTER",emoji:"🧪"},
  {min:6, label:"INTERN",emoji:"📋"},
  {min:0, label:"CONFIRMED CHAOS AGENT",emoji:"💀"},
];

/* ─── THEME ──────────────────────────────────────────────────── */
const T={bg:"#08080f",card:"#0f0f1e",border:"#1a1a30",
  green:"#00e676",red:"#ff1744",amber:"#ffc400",
  cyan:"#00e5ff",white:"#e8e8ff",muted:"#4a4a70",purple:"#9c6bff"};

const ANIM=`
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.5}}
@keyframes pop{0%{transform:scale(1)}50%{transform:scale(1.07)}100%{transform:scale(1)}}
@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-8px)}40%{transform:translateX(8px)}60%{transform:translateX(-5px)}80%{transform:translateX(5px)}}
@keyframes fadein{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes glow{0%,100%{box-shadow:0 0 8px #00e5ff30}50%{box-shadow:0 0 22px #00e5ff70}}
@keyframes scanline{0%{background-position:0 0}100%{background-position:0 100%}}
@keyframes blink{0%,100%{opacity:1}49%{opacity:1}50%,98%{opacity:0}}
`;

const card=(x={})=>({background:T.card,border:`1px solid ${T.border}`,borderRadius:"12px",padding:"18px",animation:"fadein 0.22s ease",...x});
const btn=(c,x={})=>({background:"transparent",border:`2px solid ${c}`,color:c,borderRadius:"8px",padding:"13px 10px",fontSize:"12px",fontWeight:"bold",letterSpacing:"1.5px",cursor:"pointer",fontFamily:"'Courier New',Courier,monospace",transition:"all 0.15s",...x});
const rand=a=>a[Math.floor(Math.random()*a.length)];
const DIFF={1:{label:"EASY",color:T.green},2:{label:"MEDIUM",color:T.amber},3:{label:"HARD",color:T.red}};

/* ═══════════════════════════════════════════════════════════════
   🕹  MAIN COMPONENT
═══════════════════════════════════════════════════════════════ */
export default function BalanceOrBroken(){
  const [phase,setPhase]=useState("intro");
  const [mode,setMode]=useState(null);
  const [questions,setQuestions]=useState([]);
  const [qi,setQi]=useState(0);
  const [score,setScore]=useState(0);
  const [streak,setStreak]=useState(0);
  const [maxStreak,setMaxStreak]=useState(0);
  const [timeLeft,setTimeLeft]=useState(8);
  const [fixText,setFixText]=useState("");
  const [lastResult,setLastResult]=useState(null);
  const [history,setHistory]=useState([]);
  const [loadingFix,setLoadingFix]=useState(false);
  const [shake,setShake]=useState(false);
  const [showSettings,setShowSettings]=useState(false);
  const [musicOn,setMusicOn]=useState(true);
  const [musicVol,setMusicVol]=useState(0.22);
  const [musicTrack,setMusicTrack]=useState(1);
  const [toast,setToast]=useState(null);

  const inputRef=useRef(null);
  const musicRef=useRef(null);
  const musicStarted=useRef(false);

  /* ── music setup ── */
  useEffect(()=>{musicRef.current=makeChiptune();return()=>musicRef.current?.stop();},[]);

  function startMusic(track=musicTrack){
    if(!musicOn)return;
    musicStarted.current=true;
    musicRef.current?.start(track,musicVol);
  }
  useEffect(()=>{
    if(!musicStarted.current)return;
    if(!musicOn){musicRef.current?.stop();return;}
    musicRef.current?.start(musicTrack,musicVol);
  },[musicOn,musicTrack]);
  useEffect(()=>{if(musicStarted.current)musicRef.current?.setVol(musicVol);},[musicVol]);

  /* ── timer ── */
  const TIMER=mode?.id==="speed"?3:8;
  useEffect(()=>{
    if(phase!=="playing")return;
    if(timeLeft<=0){doTimeout();return;}
    const t=setTimeout(()=>setTimeLeft(p=>p-1),1000);
    return()=>clearTimeout(t);
  },[timeLeft,phase]);

  /* ── show toast ── */
  function showToast(msg){setToast(msg);setTimeout(()=>setToast(null),2200);}

  /* ── start game ── */
  function startGame(m){
    const rounds=m.id==="onelife"?QB.length:m.id==="speed"?20:m.id==="random"?20:15;
    const pool=[...QB].sort(()=>Math.random()-.5).slice(0,Math.min(rounds,QB.length));
    setMode(m);setQuestions(pool);setQi(0);setScore(0);setStreak(0);setMaxStreak(0);
    setHistory([]);setFixText("");setLastResult(null);
    setTimeLeft(m.id==="speed"?3:8);setPhase("playing");
    startMusic(m.id==="speed"?2:1);
  }

  /* ── timeout ── */
  function doTimeout(){
    const sc=questions[qi];
    const isOL=mode?.id==="onelife";
    setLastResult({type:"timeout",roast:rand(ROAST_T),correct:sc.correct,fatal:isOL});
    setScore(p=>Math.max(0,p-1));setStreak(0);
    setHistory(p=>[...p,{sc,answer:"timeout",correct:false,points:-1}]);
    setShake(true);setTimeout(()=>setShake(false),600);
    setPhase("result");
  }

  /* ── answer ── */
  function answer(a){
    if(phase!=="playing")return;
    setPhase("__lock__");
    if(a==="fix"){setPhase("fixMode");setTimeout(()=>inputRef.current?.focus(),80);return;}
    const sc=questions[qi];
    const ok=a===sc.correct;
    const isOL=mode?.id==="onelife";
    if(ok){
      const ns=streak+1;
      setStreak(ns);setMaxStreak(p=>Math.max(p,ns));
      // streak bonus
      const bonus=ns>=10?3:ns>=5?2:ns>=3?1:0;
      setScore(p=>p+1+bonus);
      setLastResult({type:"correct",points:1+bonus,bonus,praise:rand(PRAISE),streak:ns});
    } else {
      setStreak(0);
      setLastResult({type:"wrong",points:0,roast:rand(ROAST_W),correct:sc.correct,given:a,fatal:isOL});
      setShake(true);setTimeout(()=>setShake(false),600);
    }
    setHistory(p=>[...p,{sc,answer:a,correct:ok,points:ok?1:0}]);
    setPhase("result");
  }

  /* ── submit fix ── */
  async function submitFix(){
    if(!fixText.trim()||loadingFix)return;
    setLoadingFix(true);
    const sc=questions[qi];
    try{
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:200,
          system:"You are a game balance judge. Respond ONLY with valid JSON, no markdown, no backticks.",
          messages:[{role:"user",content:`Broken game mechanic: "${sc.text}"\nPlayer's fix: "${fixText}"\nJudge strictly. Does this fix actually solve the core balance issue?\nJSON: {"score":0 or 2,"verdict":"one punchy sentence","roast":"8-word max roast if score 0, else null"}`}]})});
      const data=await res.json();
      const raw=data.content.find(c=>c.type==="text")?.text??"{}";
      const p=JSON.parse(raw);
      const pts=p.score??0;
      if(pts>0){const ns=streak+1;setStreak(ns);setMaxStreak(prev=>Math.max(prev,ns));}
      else setStreak(0);
      setScore(prev=>prev+pts);
      setLastResult({type:"fix",points:pts,verdict:p.verdict,roast:p.roast,fixText});
      setHistory(prev=>[...prev,{sc,answer:"fix",fixText,correct:pts>0,points:pts}]);
    }catch{
      setLastResult({type:"fix",points:0,verdict:"Couldn't evaluate that. Rough.",roast:"Even the internet judged your fix.",fixText});
      setHistory(prev=>[...prev,{sc:questions[qi],answer:"fix",fixText,correct:false,points:0}]);
    }
    setLoadingFix(false);setFixText("");setPhase("result");
  }

  /* ── next round ── */
  function nextRound(){
    const isOL=mode?.id==="onelife";
    if(isOL&&lastResult?.fatal){setPhase("gameover");return;}
    if(qi+1>=questions.length){setPhase("gameover");startMusic(0);return;}
    setQi(p=>p+1);setTimeLeft(mode?.id==="speed"?3:8);setPhase("playing");
  }

  const sc=questions[qi];
  const timerPct=(timeLeft/TIMER)*100;
  const timerColor=timerPct>50?T.green:timerPct>25?T.amber:T.red;
  const title=TITLES.find(s=>score>=s.min)??TITLES.at(-1);
  const isOL=mode?.id==="onelife";
  const totalRounds=questions.length;

  /* ════════════════════════════════════════════════════════════
     RENDER
  ════════════════════════════════════════════════════════════ */
  return(
    <div style={{background:T.bg,minHeight:"100vh",padding:"16px",fontFamily:"'Courier New',Courier,monospace",color:T.white,position:"relative"}}>
      <style>{ANIM}</style>

      {/* ── TOAST ── */}
      {toast&&(
        <div style={{position:"fixed",top:"16px",left:"50%",transform:"translateX(-50%)",background:T.card,border:`1px solid ${T.border}`,padding:"10px 20px",borderRadius:"8px",fontSize:"12px",zIndex:200,animation:"fadein 0.2s ease",color:T.amber,letterSpacing:"1px",whiteSpace:"nowrap"}}>
          {toast}
        </div>
      )}

      {/* ── SETTINGS OVERLAY ── */}
      {showSettings&&(
        <div onClick={()=>setShowSettings(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.85)",zIndex:100,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div onClick={e=>e.stopPropagation()} style={{...card({padding:"24px",width:"min(340px,88vw)",animation:"pop 0.2s ease"})}}>
            <div style={{fontSize:"13px",fontWeight:"bold",letterSpacing:"3px",color:T.cyan,marginBottom:"20px"}}>⚙ SETTINGS</div>

            {/* Music toggle */}
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"16px"}}>
              <span style={{fontSize:"11px",color:T.muted,letterSpacing:"1.5px"}}>🎵 MUSIC</span>
              <button onClick={()=>setMusicOn(p=>!p)} style={{...btn(musicOn?T.green:T.muted,{padding:"6px 16px",fontSize:"11px"})}}>
                {musicOn?"ON":"OFF"}
              </button>
            </div>

            {/* Volume */}
            <div style={{marginBottom:"16px"}}>
              <div style={{fontSize:"11px",color:T.muted,letterSpacing:"1.5px",marginBottom:"8px"}}>🔊 VOLUME — {Math.round(musicVol*100)}%</div>
              <input type="range" min="0" max="1" step="0.05" value={musicVol}
                onChange={e=>{const v=parseFloat(e.target.value);setMusicVol(v);musicRef.current?.setVol(v);}}
                style={{width:"100%",accentColor:T.cyan,cursor:"pointer"}}/>
            </div>

            {/* Track */}
            <div style={{marginBottom:"20px"}}>
              <div style={{fontSize:"11px",color:T.muted,letterSpacing:"1.5px",marginBottom:"8px"}}>🎼 TRACK</div>
              <div style={{display:"flex",gap:"6px"}}>
                {musicRef.current?.tracks.map((t,i)=>(
                  <button key={i} onClick={()=>{setMusicTrack(i);if(musicOn&&musicStarted.current)musicRef.current?.start(i,musicVol);}}
                    style={{...btn(musicTrack===i?T.cyan:T.muted,{flex:1,padding:"8px 4px",fontSize:"10px",letterSpacing:"0.5px",background:musicTrack===i?T.cyan+"20":"transparent"})}}>
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={()=>setShowSettings(false)} style={{...btn(T.muted,{width:"100%",fontSize:"11px",letterSpacing:"2px"})}}>
              CLOSE ✕
            </button>
          </div>
        </div>
      )}

      {/* ── HEADER ── */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"16px",maxWidth:"480px",margin:"0 auto 16px"}}>
        <div>
          <div style={{fontSize:"15px",fontWeight:"bold",letterSpacing:"4px",color:T.cyan}}>⚖ BALANCE OR BROKEN</div>
          {phase!=="intro"&&phase!=="modeSelect"&&phase!=="gameover"&&(
            <div style={{fontSize:"10px",color:T.muted,letterSpacing:"2px",marginTop:"3px"}}>
              {mode?.emoji} {mode?.name?.toUpperCase()} &nbsp;·&nbsp;
              RD {qi+1}/{isOL?"∞":totalRounds} &nbsp;·&nbsp;
              <span style={{color:T.amber}}>★ {score}</span>
              {streak>=3&&<span style={{color:T.green,marginLeft:"8px",animation:"pulse 1s infinite"}}>🔥×{streak}</span>}
              {isOL&&<span style={{color:T.red,marginLeft:"8px",animation:"blink 1s infinite"}}>💀ONE LIFE</span>}
            </div>
          )}
        </div>
        <button onClick={()=>setShowSettings(true)} style={{...btn(T.muted,{padding:"8px 12px",fontSize:"14px",letterSpacing:"0"})} } title="Settings">⚙</button>
      </div>

      <div style={{maxWidth:"480px",margin:"0 auto"}}>

        {/* ═══ INTRO ═══ */}
        {phase==="intro"&&(
          <div style={{...card({textAlign:"center",padding:"32px 24px"})}}>
            <div style={{fontSize:"52px",marginBottom:"12px"}}>🎮</div>
            <div style={{fontSize:"17px",fontWeight:"bold",letterSpacing:"4px",marginBottom:"8px"}}>YOU'RE THE JUDGE</div>
            <div style={{fontSize:"11px",color:T.muted,lineHeight:"2",marginBottom:"24px"}}>
              I throw game mechanics at you.<br/>
              You say: <span style={{color:T.green}}>BALANCED</span> or <span style={{color:T.red}}>BROKEN</span><br/>
              Or <span style={{color:T.amber}}>🔧 FIX IT</span> for double points — judged by AI.<br/>
              <span style={{color:T.purple}}>107 scenarios. 15 game modes. No mercy.</span>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"6px",fontSize:"10px",color:T.muted,background:T.bg,padding:"12px",borderRadius:"8px",textAlign:"left",marginBottom:"24px"}}>
              <div>✅ Correct → <span style={{color:T.white}}>+1 pt</span></div>
              <div>🔧 Good fix → <span style={{color:T.white}}>+2 pts</span></div>
              <div>🔥 3× streak → <span style={{color:T.white}}>+1 bonus</span></div>
              <div>🔥 5× streak → <span style={{color:T.white}}>+2 bonus</span></div>
              <div>❌ Wrong → <span style={{color:T.white}}>+0 pts</span></div>
              <div>⏱️ Timeout → <span style={{color:T.red}}>-1 pt</span></div>
            </div>
            <button onClick={()=>setPhase("modeSelect")} style={{...btn(T.cyan,{background:T.cyan,color:T.bg,padding:"14px 48px",fontSize:"14px",letterSpacing:"4px",border:"none",animation:"glow 2s infinite"})}}>
              ▶ SELECT MODE
            </button>
          </div>
        )}

        {/* ═══ MODE SELECT ═══ */}
        {phase==="modeSelect"&&(
          <div style={{animation:"fadein 0.25s ease"}}>
            <div style={{fontSize:"11px",color:T.muted,letterSpacing:"3px",textAlign:"center",marginBottom:"14px"}}>CHOOSE YOUR MODE</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"8px"}}>
              {MODES.map(m=>(
                <button key={m.id} onClick={()=>{
                  if(!m.unlocked){showToast(`🔒 ${m.coming} — say "go" to unlock`);return;}
                  startMusic(m.id==="speed"?2:1);
                  startGame(m);
                }} style={{
                  background:m.unlocked?T.card:"#0a0a18",
                  border:`1px solid ${m.unlocked?m.color+"50":T.border}`,
                  borderRadius:"10px",padding:"12px 8px",cursor:"pointer",
                  fontFamily:"'Courier New',Courier,monospace",
                  textAlign:"center",transition:"all 0.15s",
                  opacity:m.unlocked?1:0.45,
                  position:"relative",
                }} onMouseEnter={e=>{if(m.unlocked)e.currentTarget.style.background=m.color+"18";}}
                   onMouseLeave={e=>{e.currentTarget.style.background=m.unlocked?T.card:"#0a0a18";}}>
                  {!m.unlocked&&(
                    <div style={{position:"absolute",top:"4px",right:"4px",fontSize:"8px",color:T.muted,letterSpacing:"0.5px",background:T.bg,padding:"2px 4px",borderRadius:"3px"}}>
                      {m.coming}
                    </div>
                  )}
                  <div style={{fontSize:"20px",marginBottom:"5px"}}>{m.emoji}</div>
                  <div style={{fontSize:"9px",fontWeight:"bold",letterSpacing:"1px",color:m.unlocked?m.color:T.muted,marginBottom:"4px"}}>{m.name.toUpperCase()}</div>
                  <div style={{fontSize:"8px",color:T.muted,lineHeight:"1.4"}}>{m.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ═══ PLAYING ═══ */}
        {phase==="playing"&&sc&&(
          <div style={{animation:shake?"shake 0.5s":"fadein 0.2s"}}>
            {/* Timer bar */}
            <div style={{height:"4px",background:T.border,borderRadius:"3px",marginBottom:"10px",overflow:"hidden"}}>
              <div style={{height:"100%",width:`${timerPct}%`,background:timerColor,transition:"width 1s linear, background 0.4s",borderRadius:"3px"}}/>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:"10px",fontSize:"10px"}}>
              <span style={{color:timerColor,fontWeight:"bold",...(timerPct<30?{animation:"pulse 0.6s infinite"}:{})}}>{timerColor===T.red?"⚠":"⏱"} {timeLeft}s</span>
              <span style={{color:DIFF[sc.d].color,letterSpacing:"1px"}}>{DIFF[sc.d].label}</span>
              <span style={{color:T.muted}}>{sc.cat.toUpperCase()}</span>
            </div>
            <div style={{...card({borderColor:T.cyan+"20",marginBottom:"14px",textAlign:"center",minHeight:"88px",display:"flex",alignItems:"center",justifyContent:"center"})}}>
              <p style={{fontSize:"15px",fontWeight:"bold",lineHeight:"1.55",margin:0}}>{sc.text}</p>
            </div>
            <div style={{display:"flex",gap:"10px",marginBottom:"8px"}}>
              <button onClick={()=>answer("balanced")} style={{...btn(T.green,{flex:1})}} onMouseEnter={e=>e.currentTarget.style.background=T.green+"20"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>✅ BALANCED</button>
              <button onClick={()=>answer("broken")} style={{...btn(T.red,{flex:1})}} onMouseEnter={e=>e.currentTarget.style.background=T.red+"20"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>❌ BROKEN</button>
            </div>
            {mode?.id!=="speed"&&(
              <button onClick={()=>answer("fix")} style={{...btn(T.amber,{width:"100%",fontSize:"11px",letterSpacing:"2px"})}} onMouseEnter={e=>e.currentTarget.style.background=T.amber+"18"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                🔧 FIX IT — risky +2 pts, AI judged
              </button>
            )}
          </div>
        )}

        {/* ═══ FIX MODE ═══ */}
        {phase==="fixMode"&&sc&&(
          <div style={{animation:"fadein 0.2s"}}>
            <div style={{...card({borderColor:T.amber+"30",marginBottom:"10px"})}}>
              <div style={{fontSize:"9px",color:T.muted,letterSpacing:"2px",marginBottom:"6px"}}>THE BROKEN MECHANIC</div>
              <p style={{fontSize:"14px",fontWeight:"bold",margin:0}}>{sc.text}</p>
            </div>
            <div style={{...card({borderColor:T.amber+"50"})}}>
              <div style={{fontSize:"10px",color:T.amber,letterSpacing:"2px",marginBottom:"10px"}}>🔧 HOW WOULD YOU FIX IT?</div>
              <textarea ref={inputRef} value={fixText} onChange={e=>setFixText(e.target.value)}
                onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();submitFix();}}}
                placeholder="Type your fix... (Enter to submit)"
                style={{width:"100%",background:T.bg,border:`1px solid ${T.border}`,color:T.white,padding:"10px",borderRadius:"8px",fontSize:"13px",fontFamily:"'Courier New',Courier,monospace",resize:"vertical",minHeight:"72px",boxSizing:"border-box",outline:"none"}}/>
              <button onClick={submitFix} disabled={loadingFix||!fixText.trim()}
                style={{...btn(loadingFix?T.muted:T.amber,{width:"100%",marginTop:"10px",background:loadingFix?"transparent":T.amber+"18",...(loadingFix?{animation:"pulse 1s infinite"}:{})})}}>{loadingFix?"AI IS JUDGING YOUR FIX...":"SUBMIT FIX →"}</button>
            </div>
          </div>
        )}

        {/* ═══ RESULT ═══ */}
        {phase==="result"&&lastResult&&(
          <div style={{animation:"fadein 0.2s"}}>
            {lastResult.type==="correct"&&(
              <div style={{...card({borderColor:T.green+"50",textAlign:"center",marginBottom:"10px",animation:"pop 0.3s ease"})}}>
                <div style={{fontSize:"30px"}}>✅</div>
                <div style={{color:T.green,fontWeight:"bold",letterSpacing:"2px"}}>CORRECT</div>
                <div style={{color:T.green,fontSize:"22px",fontWeight:"bold"}}>+{lastResult.points} pt{lastResult.points!==1?"s":""}</div>
                {lastResult.bonus>0&&<div style={{color:T.amber,fontSize:"10px",marginTop:"4px"}}>🔥 STREAK BONUS +{lastResult.bonus}</div>}
                {STREAK_MSG[lastResult.streak]&&<div style={{color:T.amber,fontSize:"11px",marginTop:"4px",animation:"pulse 1s infinite"}}>{STREAK_MSG[lastResult.streak]}</div>}
                <div style={{color:T.muted,fontSize:"11px",marginTop:"8px",fontStyle:"italic"}}>{lastResult.praise}</div>
              </div>
            )}
            {lastResult.type==="wrong"&&(
              <div style={{...card({borderColor:(lastResult.fatal?T.red:"#ff174440"),textAlign:"center",marginBottom:"10px"})}}>
                {lastResult.fatal&&<div style={{color:T.red,fontSize:"10px",letterSpacing:"3px",marginBottom:"4px",animation:"blink 0.8s infinite"}}>💀 ONE LIFE MODE — FATAL ERROR</div>}
                <div style={{fontSize:"30px"}}>❌</div>
                <div style={{color:T.red,fontWeight:"bold",letterSpacing:"2px"}}>{lastResult.fatal?"YOU DIED":"WRONG"}</div>
                <div style={{color:T.muted,fontSize:"11px",marginTop:"6px"}}>Answer: <span style={{color:lastResult.correct==="balanced"?T.green:T.red,fontWeight:"bold"}}>{lastResult.correct.toUpperCase()}</span></div>
                <div style={{color:T.amber,fontSize:"10px",marginTop:"8px",fontStyle:"italic",background:T.bg,padding:"8px",borderRadius:"6px"}}>💬 "{lastResult.roast}"</div>
              </div>
            )}
            {lastResult.type==="timeout"&&(
              <div style={{...card({borderColor:T.amber+"40",textAlign:"center",marginBottom:"10px"})}}>
                {lastResult.fatal&&<div style={{color:T.red,fontSize:"10px",letterSpacing:"3px",marginBottom:"4px",animation:"blink 0.8s infinite"}}>💀 FATAL TIMEOUT</div>}
                <div style={{fontSize:"30px"}}>⏱️</div>
                <div style={{color:T.amber,fontWeight:"bold",letterSpacing:"2px"}}>TOO SLOW</div>
                <div style={{color:T.red,fontSize:"20px",fontWeight:"bold"}}>-1 pt</div>
                <div style={{color:T.muted,fontSize:"11px",marginTop:"6px"}}>Correct: <span style={{color:lastResult.correct==="balanced"?T.green:T.red,fontWeight:"bold"}}>{lastResult.correct.toUpperCase()}</span></div>
                <div style={{color:T.amber,fontSize:"10px",marginTop:"8px",fontStyle:"italic",background:T.bg,padding:"8px",borderRadius:"6px"}}>💬 "{lastResult.roast}"</div>
              </div>
            )}
            {lastResult.type==="fix"&&(
              <div style={{...card({borderColor:(lastResult.points>0?T.green:T.red)+"40",textAlign:"center",marginBottom:"10px"})}}>
                <div style={{fontSize:"30px"}}>{lastResult.points>0?"🔧✅":"🔧❌"}</div>
                <div style={{color:lastResult.points>0?T.green:T.red,fontWeight:"bold",letterSpacing:"2px"}}>{lastResult.points>0?"GOOD FIX":"BAD FIX"}</div>
                {lastResult.points>0&&<div style={{color:T.green,fontSize:"22px",fontWeight:"bold"}}>+2 pts</div>}
                <div style={{color:T.muted,fontSize:"11px",marginTop:"8px",lineHeight:"1.5",fontStyle:"italic"}}>{lastResult.verdict}</div>
                {lastResult.roast&&<div style={{color:T.amber,fontSize:"10px",marginTop:"8px",fontStyle:"italic",background:T.bg,padding:"8px",borderRadius:"6px"}}>💬 "{lastResult.roast}"</div>}
              </div>
            )}

            <div style={{display:"flex",justifyContent:"space-between",...card({padding:"10px 14px",marginBottom:"10px"}),fontSize:"11px"}}>
              <span style={{color:T.muted}}>SCORE</span>
              <span style={{color:T.amber,fontWeight:"bold"}}>★ {score}</span>
              <span style={{color:T.muted}}>ROUND {qi+1}</span>
            </div>

            <button onClick={()=>{if(lastResult.fatal){setPhase("gameover");startMusic(0);}else nextRound();}}
              style={{...btn(lastResult.fatal?T.red:T.cyan,{width:"100%",background:(lastResult.fatal?T.red:T.cyan)+"15",fontSize:"12px",letterSpacing:"3px"})}}
              onMouseEnter={e=>e.currentTarget.style.background=(lastResult.fatal?T.red:T.cyan)+"30"}
              onMouseLeave={e=>e.currentTarget.style.background=(lastResult.fatal?T.red:T.cyan)+"15"}>
              {lastResult.fatal?"💀 SEE YOUR GRAVE →":qi+1>=questions.length?"SEE RESULTS →":`NEXT → (${questions.length-qi-1} left)`}
            </button>
          </div>
        )}

        {/* ═══ GAME OVER ═══ */}
        {phase==="gameover"&&(
          <div style={{animation:"fadein 0.3s"}}>
            <div style={{...card({textAlign:"center",marginBottom:"10px",borderColor:T.amber+"40"})}}>
              {isOL&&history.length<questions.length&&(
                <div style={{color:T.red,fontSize:"9px",letterSpacing:"3px",marginBottom:"8px"}}>ONE MISTAKE. THAT'S ALL IT TOOK.</div>
              )}
              <div style={{fontSize:"38px"}}>{title.emoji}</div>
              <div style={{fontSize:"42px",fontWeight:"bold",color:T.amber,lineHeight:1.1}}>{score}</div>
              <div style={{fontSize:"10px",color:T.muted,letterSpacing:"2px"}}>POINTS SCORED</div>
              <div style={{color:T.cyan,fontSize:"12px",fontWeight:"bold",letterSpacing:"3px",marginTop:"8px"}}>{title.label}</div>
              {maxStreak>=3&&<div style={{color:T.green,fontSize:"10px",marginTop:"6px"}}>Best streak: 🔥×{maxStreak}</div>}
              <div style={{color:T.muted,fontSize:"10px",marginTop:"4px"}}>Survived {history.length} round{history.length!==1?"s":""} in {mode?.emoji} {mode?.name}</div>
            </div>

            <div style={{...card({marginBottom:"10px",maxHeight:"220px",overflowY:"auto"})}}>
              <div style={{fontSize:"9px",color:T.muted,letterSpacing:"2px",marginBottom:"8px"}}>ROUND BREAKDOWN</div>
              {history.map((r,i)=>(
                <div key={i} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 0",borderBottom:i<history.length-1?`1px solid ${T.border}`:"none",fontSize:"9px",gap:"6px"}}>
                  <span style={{color:T.muted,minWidth:"16px"}}>#{i+1}</span>
                  <span style={{flex:1,color:T.white,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{r.sc.text.length>38?r.sc.text.slice(0,38)+"…":r.sc.text}</span>
                  <span style={{color:r.answer==="timeout"?T.amber:r.correct?T.green:T.red,fontWeight:"bold",minWidth:"24px",textAlign:"right"}}>{r.points>0?`+${r.points}`:r.points<0?r.points:"✗"}</span>
                </div>
              ))}
            </div>

            <div style={{display:"flex",gap:"8px"}}>
              <button onClick={()=>setPhase("modeSelect")} style={{...btn(T.muted,{flex:1,fontSize:"11px",letterSpacing:"1px"})}} onMouseEnter={e=>e.currentTarget.style.background=T.muted+"20"} onMouseLeave={e=>e.currentTarget.style.background="transparent"}>⬅ MODES</button>
              <button onClick={()=>startGame(mode)} style={{...btn(T.cyan,{flex:2,background:T.cyan+"15",fontSize:"11px",letterSpacing:"2px"})}} onMouseEnter={e=>e.currentTarget.style.background=T.cyan+"30"} onMouseLeave={e=>e.currentTarget.style.background=T.cyan+"15"}>↺ PLAY AGAIN</button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
