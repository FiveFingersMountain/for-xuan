'use strict';
(() => {
  const {questions: QS, groups: GROUPS, sources: SOURCES} = window.MATH_DATA;
  const KEY = 'taotao-math-v1';
  const $ = id => document.getElementById(id);
  const esc = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let state = {}, storageOK = true;
  try { state = validateState(JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { storageOK = false; }
  let current = QS.find(q => '#' + q.id === location.hash)?.id || 'c4';
  let view = 'learn', group = 'all', kind = 'all', query = '', queueOnly = false;
  const selection = {}, attempts = {}, hintCounts = {};
  let toastTimer;

  function validateState(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) throw Error('备份内容无效');
    const clean = {};
    for (const q of QS) {
      const s = raw[q.id];
      if (!s || typeof s !== 'object') continue;
      const rating = ['again','hint','mastered'].includes(s.rating) ? s.rating : '';
      clean[q.id] = {
        rating, note: typeof s.note === 'string' ? s.note.slice(0,20000) : '',
        due: Number.isFinite(s.due) && s.due > 0 ? s.due : 0,
        reviewed: Number.isFinite(s.reviewed) ? s.reviewed : 0,
        lastCorrect: typeof s.lastCorrect === 'boolean' ? s.lastCorrect : null,
        wrongCount: Number.isInteger(s.wrongCount) && s.wrongCount >= 0 ? Math.min(s.wrongCount,100000) : 0
      };
    }
    return clean;
  }
  function save() {
    try {localStorage.setItem(KEY, JSON.stringify(state)); storageOK = true;}
    catch {storageOK = false; toast('浏览器未允许保存；本次进度仍可导出备份。');}
    updateStats();
  }
  function record(id) {return state[id] ||= {rating:'',note:'',due:0,reviewed:0,lastCorrect:null,wrongCount:0};}
  function toast(message) {$('toast').textContent = message; $('toast').classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3200);}
  function dueNow(id) {const s=state[id]; return !!(s?.due && s.due<=Date.now());}
  function updateStats() {
    const count=QS.filter(q=>state[q.id]?.rating==='mastered').length;
    $('hero-progress').value=count;
    $('hero-progress-text').textContent=`已自主掌握 ${count} / 20`;
    $('hero-percent').textContent=Math.round(count/20*100)+'%';
    const due=QS.filter(q=>dueNow(q.id)).length;
    $('review-count').textContent=due || '';
  }
  function setView(next) {
    view=next;
    document.querySelectorAll('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===view));
    render();
  }
  function openQuestion(id, scroll=true) {
    if (!QS.some(q=>q.id===id)) return;
    current=id; view='learn';
    if (location.hash!=='#'+id) history.replaceState(null,'','#'+id);
    setView('learn');
    if(scroll) $('workspace').scrollIntoView({behavior:'smooth',block:'start'});
  }
  function filtered() {
    return QS.filter(q=>(group==='all'||q.group===group)&&(kind==='all'||q.kind===kind)&&(!queueOnly||dueNow(q.id))&&
      `${q.title} ${q.statement} ${q.principle} ${q.photo}`.toLowerCase().includes(query.trim().toLowerCase()));
  }
  function render() {
    updateStats();
    if(view==='route') return renderRoute();
    if(view==='sources') return renderSources();
    if(view==='progress') return renderProgress();
    $('workspace').innerHTML=`<div class="workspace-head"><h2>今天，把一道题学透</h2><p>独立思考 · 分层提示 · 方法迁移</p></div>
      <div class="study-layout"><aside class="sidebar" aria-label="题目筛选"><label class="small" for="search">搜索题目、方法或照片编号</label>
      <input id="search" class="search" type="search" placeholder="试试：面积、往返、34" value="${esc(query)}">
      <div class="filters"><label class="hidden" for="group">选择专题</label><select id="group"><option value="all">全部七类方法</option>${GROUPS.map(g=>`<option value="${g[0]}" ${group===g[0]?'selected':''}>${g[1]}</option>`).join('')}</select>
      <label class="hidden" for="kind">选择题型</label><select id="kind"><option value="all">核心与扩展</option>${['核心例题','扩展验证'].map(k=>`<option ${kind===k?'selected':''}>${k}</option>`).join('')}</select>
      <label class="small"><input type="checkbox" id="queue-only" ${queueOnly?'checked':''}> 只看已到期复习</label></div>
      <div class="small" id="filter-count"></div><div id="lesson-list" class="lesson-list"></div></aside>
      <article id="lesson" aria-label="题目详情"></article></div>`;
    $('search').oninput=e=>{query=e.target.value; renderList();};
    $('group').onchange=e=>{group=e.target.value; renderList();};
    $('kind').onchange=e=>{kind=e.target.value; renderList();};
    $('queue-only').onchange=e=>{queueOnly=e.target.checked; renderList();};
    renderList(); renderLesson();
  }
  function renderList() {
    const list=filtered();
    $('filter-count').textContent=`匹配 ${list.length} / 20 题 · 右侧为当前研习题`;
    $('lesson-list').innerHTML=list.length ? list.map(q=>{
      const isCore=q.kind==='核心例题';
      const index=QS.filter(x=>x.kind===q.kind).indexOf(q)+1;
      const status={mastered:'已掌握',hint:'借助提示',again:'待重做'}[state[q.id]?.rating] || '未自评';
      return `<button class="lesson-link ${q.id===current?'active':''}" data-qid="${q.id}" ${q.id===current?'aria-current="true"':''}><span class="lesson-num">${isCore?'例':'练'}${String(index).padStart(2,'0')}</span><span class="lesson-title">${q.title}<span class="lesson-type"><br>${GROUPS.find(g=>g[0]===q.group)[1]} · ${status}</span></span></button>`;
    }).join(''):'<p class="empty">没有匹配题目。可调整专题、题型或搜索词。</p>';
    $('lesson-list').querySelectorAll('[data-qid]').forEach(b=>b.onclick=()=>openQuestion(b.dataset.qid,false));
  }
  function renderLesson() {
    const q=QS.find(q=>q.id===current), s=state[q.id] || {};
    const warning=/缺失|重构|另设/.test(q.status);
    $('lesson').innerHTML=`<section class="card"><div class="badges"><span class="badge">${q.kind}</span><span class="badge">${GROUPS.find(g=>g[0]===q.group)[1]}</span><span class="badge ${warning?'warn':''}">${q.status}</span></div>
      <h2 class="question-title" id="question-title">${q.title}</h2><p class="small">照片 ${q.photo} · ${q.id.toUpperCase()} · 建议先用纸笔独立思考 3–5 分钟</p>
      <div class="statement">${q.statement}</div>
      <div class="diagram-layout"><div><div id="diagram" class="diagram"></div><p class="diagram-note" id="diagram-caption">自绘示意图 · 不以图上测量代替证明</p></div><div id="diagram-tools" class="diagram-tools"></div></div>
      <div class="principle"><h3>这道题背后的原理</h3><p>${q.principle}</p></div></section>
      <section class="card"><h3>先做一个关键判断</h3><p class="small">选择结论后，再核对自己的推理过程；选对答案不自动记为掌握。</p><div class="choices" role="group" aria-label="答案选项">${q.options.map((o,i)=>`<button class="choice ${selection[q.id]===i?'selected':''}" data-choice="${i}" aria-pressed="${selection[q.id]===i}"><b>${'ABCD'[i]}</b><span>${o}</span></button>`).join('')}</div>
      <div class="answer-actions"><button class="primary" id="check-answer">检查我的判断</button><button id="show-answer">查看参考结论</button></div><div class="feedback" id="feedback" role="status" aria-live="polite"></div>
      <div class="hint-area"><button id="next-hint">给我一点提示</button><span class="hint-count" id="hint-count"></span><div id="hints"></div></div>
      <details id="solution"><summary>标准步骤 · 每一步都有依据</summary><ol class="solution">${q.steps.map(x=>`<li>${x}</li>`).join('')}</ol></details>
      <details><summary>易错点 · 我可能在哪里走偏</summary><ul>${q.traps.map(x=>`<li>${x}</li>`).join('')}</ul></details>
      <details class="verify"><summary>独立验证 · 换一种方式检查</summary><p>${q.verify}</p><p class="small">数值实例用于查错，不能代替对全部情况的证明。坐标、向量和平方距离可作拓展核验；主解优先使用初二几何方法。</p></details>
      <p class="source-link"><button class="text-button" id="source-details">查看照片 ${q.photo} 的题干核对说明</button></p></section>
      <section class="card"><h3>用自己的话，留下这一题</h3><label class="small" for="note">我为什么错？下次先看什么条件？</label><textarea class="note" id="note" placeholder="例如：先写出 Q 的折返时刻，再判断每个解是否落在本段。">${esc(s.note||'')}</textarea><p class="memory-info" id="note-saved">${storageOK?'笔记自动保存在本机浏览器。':'本机存储不可用；请导出备份。'}</p>
      <h3>合上答案后，我能做到哪一步？</h3><div class="rate">${[['again','还需重做'],['hint','提示后会做'],['mastered','已能独立讲解']].map(([key,label])=>`<button data-rate="${key}" aria-pressed="${s.rating===key}">${label}</button>`).join('')}</div><p class="small" id="due-label">${dueLabel(s)}</p>
      <div class="lesson-footer"><button id="previous">上一题</button><button class="primary" id="paired">${q.kind==='核心例题'?'做对应扩展验证':'回看对应核心例题'}</button><button id="next">下一题</button></div></section>`;
    document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{
      selection[q.id]=Number(b.dataset.choice);
      document.querySelectorAll('[data-choice]').forEach(x=>{x.classList.remove('selected','correct','wrong');x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b));});
      $('feedback').textContent='';
    });
    $('check-answer').onclick=()=>checkAnswer(q);
    $('show-answer').onclick=()=>{
      $('feedback').className='feedback';
      $('feedback').textContent=`参考结论：${'ABCD'[q.answer]} · ${q.options[q.answer]}。请展开标准步骤，检查论证依据。`;
      $('solution').open=true;
    };
    $('next-hint').onclick=()=>{hintCounts[q.id]=Math.min((hintCounts[q.id]||0)+1,q.hints.length);renderHints(q);};
    $('source-details').onclick=()=>{setView('sources');$('workspace').scrollIntoView({behavior:'smooth'});};
    $('note').oninput=e=>{record(q.id).note=e.target.value;save();$('note-saved').textContent=storageOK?'已自动保存。':'存储不可用；当前笔记可导出备份。';};
    document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{
      const rate=b.dataset.rate, r=record(q.id);r.rating=rate;r.reviewed=Date.now();r.due=Date.now()+({again:0,hint:86400000,mastered:3*86400000}[rate]);save();
      document.querySelectorAll('[data-rate]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
      $('due-label').textContent=dueLabel(r);renderList();toast('自评已保存，复习时间已更新。');
    });
    const index=QS.indexOf(q);$('previous').disabled=index===0;$('next').disabled=index===QS.length-1;
    $('previous').onclick=()=>openQuestion(QS[index-1]?.id);
    $('next').onclick=()=>openQuestion(QS[index+1]?.id);
    $('paired').onclick=()=>openQuestion((q.id[0]==='c'?'e':'c')+q.id.slice(1));
    renderHints(q); drawDiagram(q);
    if(attempts[q.id]!==undefined) showFeedback(q,attempts[q.id]);
  }
  function dueLabel(s) {
    if(!s.due) return '自评后安排复习：还需重做＝现在；提示后会做＝1 天后；独立讲解＝3 天后。';
    return '下次复习：'+(s.due<=Date.now()?'已到期，可以开始':new Date(s.due).toLocaleString('zh-CN'))+'。';
  }
  function renderHints(q) {
    const n=hintCounts[q.id]||0;
    $('hints').innerHTML=q.hints.slice(0,n).map((x,i)=>`<div class="hint-item"><strong>提示 ${i+1}</strong> · ${x}</div>`).join('');
    $('hint-count').textContent=`已展开 ${n} / ${q.hints.length}`;
    $('next-hint').disabled=n===q.hints.length;
    $('next-hint').textContent=n===q.hints.length?'提示已全部展开':'给我一点提示';
  }
  function checkAnswer(q) {
    if(selection[q.id]===undefined){toast('先选择一个判断。');return;}
    const right=selection[q.id]===q.answer;attempts[q.id]=right;
    const r=record(q.id);r.lastCorrect=right;
    if(!right){r.wrongCount++;r.rating='again';r.due=Date.now();}
    save();showFeedback(q,right);renderList();
    if(!right){document.querySelectorAll('[data-rate]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rate==='again')));$('due-label').textContent=dueLabel(r);}
  }
  function showFeedback(q,right) {
    $('feedback').className='feedback'+(right?'':' error');
    $('feedback').textContent=right?'关键判断正确。再检查：你能不看答案写出依据，并完成扩展验证吗？':`这次判断需要调整。参考结论：${'ABCD'[q.answer]} · ${q.options[q.answer]}。已加入现在重做的队列，可以先展开一层提示。`;
    document.querySelectorAll('[data-choice]').forEach(b=>{const i=+b.dataset.choice;b.classList.toggle('correct',i===q.answer);b.classList.toggle('wrong',!right&&i===selection[q.id]);});
  }

  // All figures are generated from coordinates; no remote images or formula CDN.
  function figure(points, edges, {polygons=[], aux=[], extra='', bounds=null}={}) {
    const vals=Object.values(points).map(v=>v.slice(0,2));
    const xs=vals.map(p=>p[0]),ys=vals.map(p=>p[1]);
    const [minX,maxX,minY,maxY]=bounds || [Math.min(...xs),Math.max(...xs),Math.min(...ys),Math.max(...ys)];
    const scale=Math.min(280/Math.max(maxX-minX,.01),195/Math.max(maxY-minY,.01));
    const mx=(minX+maxX)/2,my=(minY+maxY)/2;
    const xy=(p)=>[180+(p[0]-mx)*scale,145-(p[1]-my)*scale];
    const pos=name=>xy(points[name]).map(n=>n.toFixed(2)).join(',');
    const line=(names,cls)=>`<polyline class="${cls}" points="${names.map(pos).join(' ')}"/>`;
    const text=Object.entries(points).map(([name,p])=>{
      const [x,y]=xy(p); const label=p[2]===null?'':esc(p[2]||name);
      const dx=p[3]??8,dy=p[4]??-8;
      return `<circle class="point" cx="${x}" cy="${y}" r="2.8"/><text x="${x+dx}" y="${y+dy}">${label}</text>`;
    }).join('');
    return `<svg viewBox="0 0 360 290" role="img" aria-label="当前题目的几何示意图">${polygons.map(p=>`<polygon class="highlight" points="${p.map(pos).join(' ')}"/>`).join('')}${edges.map(e=>line(e,'edge')).join('')}${aux.map(e=>line(e,'aux')).join('')}${text}${typeof extra==='function'?extra(xy):extra}</svg>`;
  }
  function control(label,min,max,value,step,render) {
    $('diagram-tools').innerHTML=`<label for="geometry-slider">${label}</label><input id="geometry-slider" type="range" min="${min}" max="${max}" value="${value}" step="${step}"><div id="readout" class="readout" role="status"></div>`;
    $('geometry-slider').oninput=e=>render(Number(e.target.value));render(value);
  }
  function drawDiagram(q) {
    $('diagram-tools').innerHTML='';
    const put=html=>$('diagram').innerHTML=html;
    const extended=q.id[0]==='e';
    if(q.diagram==='square') {
      const a=extended?8:1, d=extended?6:2/3, ex=a-d,ey=d;
      $('diagram-caption').textContent='自绘示意图 · EM、EN 分别是射线 EF、EG 在正方形内的部分';
      control('转动两条互相垂直的射线',Math.max(-ex,-ey),Math.min(a-ex,a-ey),0.17*(extended?8:1),extended?.01:.001,u=>{
        const p={A:[0,a,'A',-18,-8],B:[0,0,'B',-18,17],C:[a,0,'C',8,17],D:[a,a,'D',8,-8],E:[ex,ey,'E',-20,-6],M:[ex+u,0,'M',-8,23],N:[a,ey+u,'N',8,3],P:[a,ey,'P',10,-12],Q:[ex,0,'Q',-8,40]};
        put(figure(p,[['A','B','C','D','A'],['E','M'],['E','N']],{polygons:[['E','M','C','N']],aux:[['E','P'],['E','Q'],['A','C']]}));
        const area=polygonArea([p.E,p.M,p.C,p.N]);
        $('readout').textContent=`当前面积：${area.toFixed(6)}${extended?'':' a²'}\n理论值：${extended?'36':'4/9 a²'}\nEM·EN = ${(u*d-d*u).toFixed(2)}`;
      });return;
    }
    if(q.diagram==='motion') {
      const v=extended?3:5;
      control('拖动时间 t（秒）',0,14/3,1,.001,t=>{
        // C at origin; AC vertical, BC horizontal; MN at −25° ensures nondegeneracy.
        const pc=Math.abs(6-3*t),qc=Math.abs((v*t)%16-8);
        const P=t<=2?[0,6-3*t]:[3*t-6,0],Q=[qc,0],unit=[Math.cos(-25*Math.PI/180),Math.sin(-25*Math.PI/180)];
        const project=p=>{const dot=p[0]*unit[0]+p[1]*unit[1];return [dot*unit[0],dot*unit[1]];};
        const points={A:[0,6,'A',-20,-5],B:[8,0,'B',8,0],C:[0,0,'C',-17,18],P:[...P,'P',-18,-9],Q:[...Q,'Q',8,-10],D:[...project(P),'D',-15,17],E:[...project(Q),'E',10,15],M:[-2*unit[0],-2*unit[1],'M',-16,-5],N:[9*unit[0],9*unit[1],'N',5,15]};
        put(figure(points,[['A','C','B'],['M','N']],{polygons:[['P','C','D'],['Q','C','E']],aux:[['P','D'],['Q','E']],bounds:[-2,9,-4,6]}));
        $('readout').textContent=`t = ${t.toFixed(3)} s\nPC = ${pc.toFixed(3)} cm\nQC = ${qc.toFixed(3)} cm\n${pc>0&&qc>0&&Math.abs(pc-qc)<.002?'两斜边相等：可核对全等':'观察距离随折返的变化'}`;
      });
      const buttons=document.createElement('div');buttons.className='toolbar';buttons.innerHTML=(extended?[7/3]:[1,7/4,15/4]).map(t=>`<button data-time="${t}">${t===7/4?'7/4':t===15/4?'15/4':t===7/3?'7/3':'1'} s</button>`).join('');$('diagram-tools').append(buttons);
      buttons.querySelectorAll('button').forEach(b=>b.onclick=()=>{$('geometry-slider').value=b.dataset.time;$('geometry-slider').dispatchEvent(new Event('input'));});return;
    }
    if(q.diagram==='inequality') {
      const A=[77/16,Math.sqrt(49-(77/16)**2)];
      control('沿中点到 A 的线段移动 O',extended?0:.001,extended?1:.999,.4,.001,u=>{
        const O=[4*(1-u)+A[0]*u,A[1]*u];
        put(figure({A,B:[0,0],C:[8,0],O},[['A','B','C','A'],['B','O','C']],{bounds:[0,8,0,6]}));
        const sum=Math.hypot(...O)+Math.hypot(O[0]-8,O[1]);
        $('readout').textContent=`OB+OC = ${sum.toFixed(5)}\n${extended?'允许边界：8 ≤ 和 ≤ 13':'严格内部：8 < 和 < 13'}\n参数 u = ${u.toFixed(3)}`;
      });return;
    }
    if(q.diagram==='angle') {
      const ab=extended?7:5,ad=extended?3:2;
      const alpha=100*Math.PI/180, beta=140*Math.PI/180;
      const A=[0,0],B=[ab,0],D=[ad*Math.cos(alpha),ad*Math.sin(alpha)];
      const cross=(a,b)=>a[0]*b[1]-a[1]*b[0];
      const dir=[Math.cos(beta),Math.sin(beta)],v=[D[0]-B[0],D[1]-B[1]];
      const t=cross(B,v)/cross(dir,v),C=dir.map(x=>t*x);
      const project=(p,u)=>{const dot=p[0]*u[0]+p[1]*u[1];return u.map(x=>x*dot);};
      const H=[C[0],0],K=project(C,[Math.cos(alpha),Math.sin(alpha)]),E=[-3,0];
      put(figure({A,B,D,C,H,K,E},[['B','C'],['A','B'],['A','D'],['A','C'],['A','E']],{aux:[['C','H'],['C','K']]}));
      $('diagram-tools').innerHTML=`<p class="formula">AB=${ab}，AD=${ad}</p><p class="small">AC 平分外角 DAE。虚线是 C 到两条直线的垂线。</p>`;return;
    }
    if(q.diagram==='hl') {
      const c=extended?5:4;
      put(figure({A:[0,0],B:[4,0],D:[0,4],C:[c,c]},[['A','B','C','D','A'],['A','C']]));
      $('diagram-tools').innerHTML=`<p class="formula">${extended?'先查直角条件':'AC 是公共斜边'}</p><p class="small">${extended?'扩展题的 CB、CD 都不是垂距。':'CB⊥AB，CD⊥AD；比较两个直角三角形。'}</p>`;return;
    }
    if(q.diagram==='rotation') {
      if(extended){put(figure({C:[0,0],N:[-2,0],D:[1.5,1.5*Math.sqrt(3)],H:[1.5,0]},[['N','C','D','N']],{aux:[['D','H'],['C','H']]}));$('diagram-tools').innerHTML='<p class="formula">∠NCD=120°</p><p class="small">向水平线作高，再用勾股定理。</p>';return;}
      // A=(-L,0), C=(0,0), B=(-L/2,sqrt(3)L/2).
      const L=6,m=1.5,B=[-3,3*Math.sqrt(3)],M=[-4.5,0],D=[m/2,m*Math.sqrt(3)/2];
      const angleM=Math.atan2(M[1]-B[1],M[0]-B[0]);
      const angN=angleM+Math.PI/6;
      const lambda=-B[1]/Math.sin(angN),N=[B[0]+lambda*Math.cos(angN),0];
      put(figure({A:[-6,0],B,C:[0,0],M,N,D},[['A','B','C','A'],['B','M'],['B','N'],['B','D'],['C','D','N']],{aux:[['M','N']]}));
      $('diagram-tools').innerHTML='<p class="formula">M 旋转 60°到 D</p><p class="small">CD=m，CN=n，DN=x。三段终于落在同一个三角形里。</p>';return;
    }
    if(q.diagram==='negative') {
      if(extended){put(figure({A:[5,0],B:[0,12],C:[-11.9,0],O:[0,0],D:[-14,-2.12]},[['A','B','C','A'],['C','D'],['A','D']]));$('diagram-tools').innerHTML='<p class="formula">先问：D 存在吗？</p><p class="small">图中 D 仅示越过 C 的方向，并不满足 AD=AB。</p>';return;}
      put(figure({A:[3,0],B:[0,4],C:[-7/6,0,'C',-10,20],O:[0,0,'O',5,20],D:[-42/25,-44/25],E:[-3,0]},[['A','B','D','A'],['E','A'],['B','E']],{aux:[['C','E']]}));$('diagram-tools').innerHTML='<p class="formula">截取 CE=CD</p><p class="small">全等把 AD 搬成 BE，再利用 y 轴两侧的对称。</p>';return;
    }
    if(q.diagram==='symmetry') {
      const n=extended?-3:-2;
      put(figure({A:[3,4],B:[-1,0],C:[3,0],P:[n,0],Q:[6-n,0],E:[2-n,3-n]},[['P','Q'],['B','E'],['P','A'],['Q','E']],{aux:[['C','A']]}));$('diagram-tools').innerHTML='<p class="formula">AC：x=3</p><p class="small">E 必须同时在 AB 上，且 QE⊥AP。</p>';return;
    }
    if(q.diagram==='existence') {
      const choices=extended?[[4,-2],[2,0],[1,-1]]:[[8,-1],[7/3,2/3],[10/3,-2/3]];
      $('diagram-tools').innerHTML='<label for="right-vertex">切换直角位置</label><select id="right-vertex"><option value="0">直角在 A</option><option value="1">直角在 T</option><option value="2">直角在 P</option></select><div id="readout" class="readout"></div>';
      const draw=i=>{
        const [p,m]=choices[i],A=extended?[0,2]:[3,4],P=[p,0],T=extended?[m,m]:[m,2*m+1];
        put(figure({A,P,T},[['A','P','T','A']]));
        const d=(a,b)=>(a[0]-b[0])**2+(a[1]-b[1])**2;
        $('readout').textContent=`P=(${p.toFixed(3)},0)\nT=(${m.toFixed(3)},${T[1].toFixed(3)})\nAP²=${d(A,P).toFixed(3)}\nAT²=${d(A,T).toFixed(3)}\nPT²=${d(P,T).toFixed(3)}`;
      };$('right-vertex').onchange=e=>draw(+e.target.value);draw(0);return;
    }
    if(q.diagram==='grid'||q.diagram==='midpoints') {
      let show=false,picked=null;
      $('diagram-tools').innerHTML=`<p class="small">${q.diagram==='grid'?'点击或用 Tab 选择 C′ 的格点，再按 Enter 检查。':'按格点连接矩形对角线，找到两个中点。'}</p><button id="construction">显示作图辅助线</button><div id="readout" class="readout" role="status">${q.diagram==='grid'?'等待选择格点':'P 为 AC 的中点'}</div>`;
      const draw=()=>{
        const points=q.diagram==='grid'?{A:[1,5],B:[5,6],C:[3,4],...(show?{"A′":[1,1],"B′":[5,0],"C′":[3,2],X:[0,2],H:[27/13,44/13]}:{})}:{A:[0,1],B:[5,6],C:[6,0],P:[3,.5],...(show?{Q:[5.5,3],U:[5,0],V:[6,6],R:[0,0],S:[6,1]}:{})};
        const extra=xy=>{
          let out='';
          for(let i=0;i<=6;i++) {
            const [x1,y1]=xy([i,0]),[x2,y2]=xy([i,6]),[x3,y3]=xy([0,i]),[x4,y4]=xy([6,i]);
            out+=`<path d="M${x1},${y1}L${x2},${y2} M${x3},${y3}L${x4},${y4}" stroke="#b9cdc1" stroke-width=".6" fill="none"/>`;
          }
          if(q.diagram==='grid') {
            const p1=xy([0,3]),p2=xy([6,3]);out+=`<path d="M${p1}L${p2}" stroke="#ae7026" stroke-width="1.8"/><text x="${p2[0]+9}" y="${p2[1]+4}">l</text>`;
            for(let x=0;x<=6;x++) for(let y=0;y<=6;y++) {const [cx,cy]=xy([x,y]);out+=`<circle class="grid-node" tabindex="0" role="button" aria-label="格点 ${x},${y}" data-grid-x="${x}" data-grid-y="${y}" cx="${cx}" cy="${cy}" r="10"/>`;}
            if(picked){const [cx,cy]=xy(picked);out+=`<circle cx="${cx}" cy="${cy}" r="6" fill="${picked[0]===3&&picked[1]===2?'#216b59':'#ba6240'}" pointer-events="none"/>`;}
          }
          const origin=xy([0,0]);out+=`<text x="${origin[0]-5}" y="${origin[1]+25}" style="font-size:12px">(0,0) · 每格 1 单位</text>`;return out;
        };
        const edges=[['A','B','C','A']],aux=[];
        if(show&&q.diagram==='grid'){edges.push(["A′","B′","C′","A′"],['A',"C′"],['C','H']);aux.push(['C','X']);}
        if(show&&q.diagram==='midpoints'){edges.push(['P','Q']);aux.push(['U','V'],['R','S']);}
        put(figure(points,edges,{bounds:[-.3,6.3,-.3,6.3],aux,extra}));
        $('diagram').querySelectorAll('[data-grid-x]').forEach(node=>{
          const choose=()=>{picked=[+node.dataset.gridX,+node.dataset.gridY];const right=picked[0]===3&&picked[1]===2;draw();$('readout').textContent=right?'格点 (3,2) 正确。C 与 C′ 到 y=3 的距离都是 1。':`已选 (${picked})。检查横坐标是否不变、到 y=3 的距离是否相等。`;};
          node.onclick=choose;node.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose();}};
        });
      };
      $('construction').onclick=()=>{show=!show;$('construction').textContent=show?'收起作图辅助线':'显示作图辅助线';draw();};draw();return;
    }
  }
  function polygonArea(points) {return Math.abs(points.reduce((s,p,i)=>{const n=points[(i+1)%points.length];return s+p[0]*n[1]-p[1]*n[0];},0))/2;}

  function renderRoute() {
    $('workspace').innerHTML=`<div class="workspace-head"><h2>七类方法，一张学习地图</h2><p>核心例题 → 独立复述 → 扩展验证</p></div><div class="notice">建议每天 25 分钟：5 分钟独立尝试，10 分钟查漏，5 分钟扩展验证，5 分钟写下自己的方法。遇到条件缺失题，先读清本页补设。</div><div class="route-grid">${GROUPS.map((g,i)=>`<section class="route-card"><div class="route-index">${String(i+1).padStart(2,'0')}</div><h3>${g[1]}</h3><p>${g[2]}</p>${QS.filter(q=>q.group===g[0]&&q.kind==='核心例题').map(q=>`<p><button data-open="${q.id}">${q.title}</button></p>`).join('')}</section>`).join('')}</div><section class="card" style="margin-top:1rem"><h3>怎样才算学会？</h3><p>盖住步骤，能说出辅助线为什么要这样作；换一组数据，能检查图形是否存在；算完后，能用另一种方法验证。</p><p class="small">本版围绕照片中的八年级几何、坐标和运动问题整理。未断言所有拓展工具均已在当前学期授课；可先读几何主解，再由老师或家长选择坐标核验。</p></section>`;
    wireOpen();
  }
  function renderSources() {
    $('workspace').innerHTML=`<div class="workspace-head"><h2>13 张照片的整理边界</h2><p>按文件名中的 24–36 编号追溯</p></div><section class="card"><p>所有照片已重新逐张查看。可辨题干按原条件整理；缺少前文或点位时明确标为“同类重构”。“自主扩展”是教学新题，不是原照片题。原始照片保留在本机素材目录，发布包使用自绘 SVG 与文字核对说明。</p><div class="notice">重点纠错：照片 34 下题为 4a²/9，选 D；照片 30 下题按 A=(3,4)、B=(−1,0) 应有 E=(2−n,3−n)。照片 35 缺题干，未编入题库。</div><div class="table-wrap"><table><thead><tr><th>照片</th><th>状态</th><th>核对说明与采用情况</th></tr></thead><tbody>${SOURCES.map(([n,s,note])=>`<tr><td>${n}</td><td><span class="badge ${/缺失|部分/.test(s)?'warn':''}">${s}</span></td><td>${note}</td></tr>`).join('')}</tbody></table></div><p class="small" style="margin-top:1rem">旧版 HTML 仅参考学习交互；其高三题目与个人信息未迁入本网站。照片编号指文件名编号，并非原试卷题号。</p></section>`;
  }
  function renderProgress() {
    const marked=QS.filter(q=>state[q.id]?.rating||state[q.id]?.note||state[q.id]?.lastCorrect!==undefined&&state[q.id]?.lastCorrect!==null);
    const due=QS.filter(q=>dueNow(q.id));
    $('workspace').innerHTML=`<div class="workspace-head"><h2>把复习留给未来的自己</h2><p>${due.length} 道已到期 · ${marked.length} 道有记录</p></div><section class="card"><h3>我的复习队列</h3><p class="memory-info">答错立即进入队列；自评“提示后会做”安排在 1 天后，“独立讲解”安排在 3 天后。答对只记录判断，掌握情况由你自评。记录保存在当前浏览器，换设备时可导入备份。</p>${!storageOK?'<p class="storage-warning">当前浏览器存储不可用，请导出保存本次记录。</p>':''}<div class="toolbar"><button id="export">导出学习记录</button><label class="file-label" for="import">导入备份<input type="file" id="import" class="hidden" accept="application/json,.json"></label><button id="print">打印当前研习题</button></div><div id="import-result" role="status"></div>
      ${due.length?due.map(q=>progressRow(q,true)).join(''):'<p class="empty">暂时没有到期题。可以先研习一道核心例题，再完成对应扩展。</p>'}</section><section class="card"><h3>全部学习记录</h3>${marked.length?marked.map(q=>progressRow(q,false)).join(''):'<p class="empty">还没有记录。每题底部可以写笔记和自评。</p>'}</section>`;
    $('export').onclick=()=>{
      const blob=new Blob([JSON.stringify({format:KEY,version:1,exportedAt:new Date().toISOString(),records:state},null,2)],{type:'application/json'});
      const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='淘淘数学学习记录-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('学习记录已导出。');
    };
    $('import').onchange=async e=>{
      try {
        const file=e.target.files[0];if(!file)return;if(file.size>2000000)throw Error('文件过大，请选择本网站导出的 JSON 备份');
        const raw=JSON.parse(await file.text());if(raw.format!==KEY||raw.version!==1)throw Error('备份格式或版本不匹配');
        const clean=validateState(raw.records);state={...state,...clean};save();renderProgress();toast('备份已导入，同题记录以导入内容为准。');
      }catch(err){$('import-result').textContent='导入失败：'+err.message;}
    };
    $('print').onclick=()=>{setView('learn');document.querySelectorAll('#lesson details').forEach(d=>d.open=true);window.print();};
    wireOpen();
  }
  function progressRow(q,isDue) {
    const s=state[q.id],label={mastered:'已能独立讲解',hint:'提示后会做',again:'还需重做'}[s.rating]||'尚未自评';
    return `<div class="review-item"><div><strong>${q.title}</strong><span class="small">${label} · 累计错选 ${s.wrongCount||0} 次${isDue?' · 现在可复习':''}</span>${s.note?`<p class="small">笔记：${esc(s.note.slice(0,100))}${s.note.length>100?'…':''}</p>`:''}</div><button data-open="${q.id}">重做此题</button></div>`;
  }
  function wireOpen() {document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{group='all';kind='all';query='';queueOnly=false;openQuestion(b.dataset.open);});}
  document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{setView(b.dataset.view);$('workspace').scrollIntoView({behavior:'smooth'});});
  $('continue').onclick=()=>{const next=QS.find(q=>dueNow(q.id))||QS.find(q=>state[q.id]?.rating!=='mastered')||QS[0];group='all';kind='all';query='';queueOnly=false;openQuestion(next.id);};
  $('start-review').onclick=()=>{setView('progress');$('workspace').scrollIntoView({behavior:'smooth'});};
  window.addEventListener('hashchange',()=>{const q=QS.find(q=>'#'+q.id===location.hash);if(q)openQuestion(q.id,false);});
  render();
})();
