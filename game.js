'use strict';
const $ = id => document.getElementById(id);
const game = $('game'), modal = $('modal'), voice = $('voice');
const key = 'sound-explorers.v1';
const words = banks.flat();
const accents = 'apple hotel rabbit balloon teacher guitar window forget lemon arrive elephant banana afternoon computer hospital piano kangaroo umbrella butterfly delicious'.split(' ').map(w => words.find(([word]) => word === w));
const modes = [
  ['聽音選字','聽一聽，從四個單字找答案',1000,'♫'],
  ['聽音拼字','排列字母，拼出聽到的單字',1000,'Aa'],
  ['易混淆音','分辨相似的聲音',pairs.length,'耳'],
  ['單字重音','找出最響亮的一拍',accents.length,'拍'],
  ['句子語調','聽句尾往上還是往下',lines.length,'↗']
];
let players = [], player, mode, turn, seed;
try {
  players = JSON.parse(localStorage.getItem(key) || '[]');
  if (!Array.isArray(players)) throw Error();
} catch {
  players = [];
  $('warning').hidden = false;
}
function save() {
  try { localStorage.setItem(key, JSON.stringify(players)); }
  catch { $('warning').hidden = false; }
}
function clean(text) {
  const el = document.createElement('span');
  el.textContent = text;
  return el.innerHTML;
}
const total = (p, field) => p.stats.reduce((sum, s) => sum + s[field], 0);
const score = p => total(p, 'hits') * 10;
function fresh(name) {
  return {name, last: null, stats: modes.map(() => ({done:0, hits:0, missed:false, draft:[], review:false, round:0}))};
}
function render(html) {
  voice.pause();
  game.innerHTML = html;
  window.scrollTo(0,0);
}
function dialog(title, body, action, callback) {
  modal.innerHTML = `<h2 id="dialog-title">${title}</h2>${body}
    <div class="actions"><button id="cancel">${action ? '取消' : '知道了'}</button>
    ${action ? `<button class="danger" id="confirm">${action}</button>` : ''}</div>`;
  $('cancel').onclick = () => modal.close();
  if (action) $('confirm').onclick = () => {modal.close(); callback();};
  modal.showModal();
}
$('help').onclick = () => dialog('探險手冊',`<p>在排行榜輸入暱稱或點選舊名字，選一個任務開始。按喇叭重聽，或用慢速跟讀。</p>
  <p>拼字可以點字母或用鍵盤輸入，點已選的字母就能退回。答對後，大聲模仿一次！重音用力一點，語調跟著箭頭走。</p>
  <p>每題第一次答對得 10 分，答錯後練到答對再前進。主線每 10 題一關，五個任務都計分。完成後複習不再加分。</p>
  <p>進度存在這個瀏覽器。請用同一裝置、瀏覽器與檔案位置繼續玩。重設與刪除在個人任務頁。</p>`);
$('home').onclick = lobby;
function lobby() {
  player = turn = null;
  players.sort((a,b) => score(b)-score(a) || total(b,'done')-total(a,'done'));
  render(`<div class="lobby">
    <section class="hero"><div class="tag">✦　英語發音大冒險　✦</div>
    <h1>音之<span>探險隊</span></h1><p>SOUND EXPLORERS</p>
    <img src="fox.svg" alt="戴耳機的探險隊長小狐"></section>
    <section class="card board"><div class="eyebrow">★　LEADERBOARD　★</div>
    <h2>探險家排行榜</h2>
    <div class="row labels"><span>名次</span><span>探險家</span><span>完成題數</span><span>積分</span></div>
    <div class="ranking">${players.map((p,i)=>`<button class="row rank" data-id="${i}">
      <b>${i+1}</b><strong>${clean(p.name)}</strong><span>${total(p,'done')}</span><em>${score(p)}</em></button>`).join('') ||
      `<div class="empty"><div>☆</div>還沒有探險紀錄<br><small>成為第一位上榜的探險家吧！</small></div>`}</div>
    ${players.length ? '<p class="hint">點選名字，接續上次進度</p>' : ''}
    <form id="new"><label for="name">探險家暱稱</label><input id="name" maxlength="16" required placeholder="輸入你的暱稱" autocomplete="off">
    <button class="primary">出發去冒險　➜</button></form></section></div>`);
  game.querySelectorAll('.rank').forEach(b => b.onclick = () => select(players[b.dataset.id]));
  $('new').onsubmit = event => {
    event.preventDefault();
    const name = $('name').value.trim();
    if (!name) return $('name').focus();
    let p = players.find(p => p.name === name);
    if (!p) { p=fresh(name); players.push(p); save(); }
    select(p);
  };
}
function select(p) {
  player=p;
  dashboard();
}
function bar(back,label) {
  return `<nav><button id="back" class="pill">‹ ${back}</button><strong>${label}</strong><span class="points">★ ${score(player)} 分</span></nav>`;
}
function dashboard() {
  turn=null;
  const last=player.last;
  render(`<section class="card hub">${bar('排行榜',clean(player.name))}
    <div class="welcome"><img src="fox.svg" alt=""><div><div class="eyebrow">MISSION MAP</div><h2>今天練哪一招？</h2></div></div>
    ${last!==null && player.stats[last].done<modes[last][2] ? `<button class="primary" id="resume">繼續${modes[last][0]} · 第 ${player.stats[last].done+1} 題　➜</button>`:''}
    <div class="map">${modes.map(([title,desc,len,icon],i)=>{
      const s=player.stats[i];
      return `<button data-mode="${i}" class="mission"><b>${icon}</b><strong>${title}</strong><small>${desc}</small>
      <progress value="${s.done}" max="${len}"></progress><span>${s.done} / ${len}　${s.done===len?'複習':s.hits*10+' 分'}</span></button>`;
    }).join('')}</div>
    <div class="actions"><button id="reset">重設進度</button><button id="delete">刪除名字</button></div></section>`);
  $('back').onclick=lobby;
  if ($('resume')) $('resume').onclick=()=>start(last);
  game.querySelectorAll('.mission').forEach(b=>b.onclick=()=>start(+b.dataset.mode));
  $('reset').onclick=()=>dialog('重設進度？',`<p>保留「${clean(player.name)}」，清除所有分數與進度。無法復原。</p>`,'確認重設',()=>{
    Object.assign(player,fresh(player.name)); save(); dashboard();
  });
  $('delete').onclick=()=>dialog('刪除名字？',`<p>永久刪除「${clean(player.name)}」和全部紀錄。</p>`,'確認刪除',()=>{
    players.splice(players.indexOf(player),1); save(); lobby();
  });
}
function start(i) {
  mode=i;
  player.last=i;
  const stats=player.stats[i];
  turn=stats.done===modes[i][2] ? {...fresh('').stats[i],practice:true} : stats;
  if (turn.review) {
    clearAnswer();
    if (turn.done%10===0) turn.round=0;
  }
  save();
  question();
}
function clearAnswer() {
  turn.review=turn.missed=false;
  turn.draft=[];
}
// Stable tile positions let a saved partial spelling survive a reload.
function random(n) {
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  return Math.floor(seed/4294967296*n);
}
function shuffle(a) {
  for (let i=a.length-1;i>0;i--) {
    const j=random(i+1);
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
function wordTip(word, pattern) {
  const beats=[...pattern].map(n=>n==='1'?'●':'·').join(' ');
  return `${word}　${beats}　${pattern.length} 音節，跟著大圓點加重聲音。`;
}
function task(i) {
  seed=(i+1)*3851+mode*97;
  if (mode<2) {
    const bank=banks[mode], [word,pattern]=bank[i];
    const info={audio:word,answer:word,tip:wordTip(word,pattern),level:`${pattern.length} 音節`};
    if (mode===1) {
      const more=shuffle([...'abcdefghijklmnopqrstuvwxyz'].filter(c=>!word.includes(c))).slice(0,3);
      return {...info,title:'把聽到的單字拼出來',tiles:shuffle([...word,...more])};
    }
    const similar=bank.filter(([w,p])=>w!==word && p.length===pattern.length && Math.abs(w.length-word.length)<=2);
    const pool=shuffle(similar.length>=3?similar:bank.filter(([w])=>w!==word));
    const near=pool.find(([w])=>w[0]===word[0] || w.slice(-2)===word.slice(-2));
    if (near) pool.unshift(...pool.splice(pool.indexOf(near),1));
    return {...info,title:'你聽到哪個單字？',options:shuffle([word,...pool.slice(0,3).map(([w])=>w)])};
  }
  if (mode===2) {
    const [a,b,tip]=pairs[i], answer=[a,b][random(2)];
    return {title:'仔細聽，哪個音才對？',options:[a,b],answer,audio:answer,tip,compare:[a,b]};
  }
  if (mode===3) {
    const [w,p]=accents[i], options=Array.from(p,(_,j)=>`第 ${j+1} 拍`);
    return {title:`${w} 的重音在哪一拍？`,options,answer:options[p.indexOf('1')],audio:w,tip:wordTip(w,p)};
  }
  const [line,up,zh]=lines[i], options=['↘ 下降','↗ 上升'];
  return {title:'句尾的聲音往哪裡走？',options,answer:options[up],audio:'line'+i,
    tip:`${line} ${zh}　${up?'一般是非問句，試著把尾音往上帶。':'陳述句或疑問詞問句，試著讓尾音自然落下。'}`};
}
function play(id,speed=1) {
  voice.src=`audio/${id}.mp3`;
  voice.playbackRate=speed;
  $('audio-error').hidden=true;
  voice.play().catch(e=>{
    if (e.name!=='AbortError' && $('audio-error')) $('audio-error').hidden=false;
  });
}
function question() {
  const [title,,len]=modes[mode], index=turn.done-Number(turn.review), q=task(index);
  render(`<section class="card quiz">${bar('任務',title)}
    <div class="track">${turn.practice?'自由複習':`第 ${Math.floor(index/10)+1} 關`}　${index+1} / ${len} ${q.level?' · '+q.level:''}</div>
    <progress value="${turn.done}" max="${len}"></progress>
    <h2>${q.title}</h2><div class="listen"><button id="play">◖))　再聽一次</button><button id="slow">慢速 ×0.75</button></div>
    <small id="audio-error" hidden>請按「再聽一次」；若仍無聲，確認已完整解壓縮 audio 資料夾。</small>
    <div id="choices"></div><div id="result" role="status"></div></section>`);
  $('back').onclick=dashboard;
  $('play').onclick=()=>play(q.audio);
  $('slow').onclick=()=>play(q.audio,.75);
  const choices=$('choices'), result=$('result');
  function answer(value) {
    if (turn.review) return;
    if (value!==q.answer) {
      turn.missed=true;
      save();
      const firstWrong=q.tiles ? [...q.answer].findIndex((c,i)=>c!==value[i]) : -1;
      result.textContent=`再試一次！${q.tiles?`第 ${firstWrong+1} 個字母是 ${q.answer[firstWrong]}，點字母可以退回。`:q.compare?q.tip:'慢慢聽，跟著念一次。'}`;
      play(q.audio,.75);
      return;
    }
    turn.done++;
    turn.review=true;
    if (!turn.missed) {turn.hits++;turn.round++;}
    save();
    question();
  }
  if (turn.review) {
    choices.innerHTML=`<div class="success">${turn.missed?'練會了！':turn.practice?'答對了！':'★ 答對了！ +10 分'}</div>
      <h3>${q.answer}</h3><p>${q.tip}</p>
      ${q.compare?`<div class="listen">${q.compare.map(w=>`<button data-word="${w}">♫ ${w}</button>`).join('')}</div>`:''}
      <p>換你大聲念一次！</p>
      <button class="primary" id="next">${turn.done===len?'任務結算':turn.done%10===0?'本關結算':'下一題　➜'}</button>`;
    choices.querySelectorAll('[data-word]').forEach(b=>b.onclick=()=>play(b.dataset.word));
    $('next').onclick=()=>{
      clearAnswer();
      const round=turn.round, end=turn.done===len;
      if (end || turn.done%10===0) {
        turn.round=0;
        save();
        render(`<section class="card finish"><img src="fox.svg" alt=""><h2>${end?'任務完成！':'闖關成功！'}</h2>
          <p>本關首次答對 ${round} / ${turn.done%10||10} 題</p><p>${title} · 累計首次答對 ${turn.hits} / ${turn.done} 題</p>
          ${end?'':'<button class="primary" id="next">前往下一關　➜</button>'}<button id="back">回任務頁</button></section>`);
        $('back').onclick=dashboard;
        if (!end) $('next').onclick=question;
      } else {save();question();}
    };
  } else if (q.tiles) {
    function draw() {
      const draft=turn.draft;
      choices.innerHTML=`<div class="slots">${Array.from(q.answer,(_,i)=>i<draft.length?`<button data-drop="${i}">${q.tiles[draft[i]]}</button>`:'<span></span>').join('')}</div>
        <div class="tiles">${q.tiles.map((c,i)=>`<button data-add="${i}" ${draft.includes(i)||draft.length===q.answer.length?'disabled':''}>${c}</button>`).join('')}</div>
        <div class="actions"><button id="clear">清空</button><button id="submit" class="primary" ${draft.length===q.answer.length?'':'disabled'}>確認答案</button></div>`;
      choices.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{draft.push(+b.dataset.add);change();});
      choices.querySelectorAll('[data-drop]').forEach(b=>b.onclick=()=>{draft.splice(+b.dataset.drop,1);change();});
      $('clear').onclick=()=>{draft.length=0;change();};
      $('submit').onclick=()=>answer(draft.map(i=>q.tiles[i]).join(''));
    }
    function change(){result.textContent='';save();draw();}
    draw();
  } else {
    choices.innerHTML=`<div class="options">${q.options.map(a=>`<button>${a}</button>`).join('')}</div>`;
    choices.querySelectorAll('button').forEach(b=>b.onclick=()=>{
      b.disabled=b.textContent!==q.answer;
      answer(b.textContent);
    });
  }
  play(q.audio);
}
document.addEventListener('keydown',e=>{
  if (modal.open || !$('submit') || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key==='Backspace') {e.preventDefault();game.querySelector('.slots button:last-of-type')?.click();}
  else if (/^[a-z]$/i.test(e.key)) [...game.querySelectorAll('[data-add]:enabled')].find(b=>b.textContent===e.key.toLowerCase())?.click();
  else if (e.key==='Enter' && document.activeElement===document.body) $('submit').click();
});
lobby();
$('loading').remove();
