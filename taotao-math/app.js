'use strict';
(async () => {
  const {questions: QS, groups: GROUPS, sources: SOURCES, methods: METHODS} = window.MATH_DATA;
  const KEY='taotao-math-v1', $=id=>document.getElementById(id);
  const esc=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let state={},storageOK=true;
  try{state=validateState(JSON.parse(localStorage.getItem(KEY)||'{}'));}catch{storageOK=false;}
  const ledger=await new window.LearningHistory().init(state);
  state=ledger.snapshots();
  let current='c4',view='overview',method='angle',section='',originalPhoto=null,group='all',kind='all',query='',queueOnly=false;
  let historyGroup='all',historyType='all',historyQuestion='all',historyPage=0;
  const selection={},attempts={},hintCounts={},revealed={},runIds={},runSeconds={};
  let toastTimer,noteTimer,pendingNote=null,clockQuestion=null,clockSeconds=0,lastTick=Date.now(),lastActivity=Date.now(),clockVisible=!document.hidden;
  const EVENT_NAMES={visit:'打开题目',attempt:'提交判断',hint:'使用提示',answer:'查看解答',rate:'学习自评',note:'笔记修订',study:'有效学习',legacy:'旧版摘要',original:'查看原始错题',method:'阅读总体方法'};

  function validateState(raw){
    if(!raw||typeof raw!=='object'||Array.isArray(raw))throw Error('备份内容无效');
    const clean={};
    for(const q of QS){const s=raw[q.id];if(!s||typeof s!=='object')continue;
      clean[q.id]={rating:['again','hint','mastered'].includes(s.rating)?s.rating:'',note:typeof s.note==='string'?s.note.slice(0,20000):'',due:Number.isFinite(s.due)&&s.due>0?s.due:0,reviewed:Number.isFinite(s.reviewed)?s.reviewed:0,lastCorrect:typeof s.lastCorrect==='boolean'?s.lastCorrect:null,wrongCount:Math.max(0,Math.min(100000,Math.floor(Number(s.wrongCount)||0)))};
    }return clean;
  }
  function save(){try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true;}catch{storageOK=false;}updateStats();}
  function record(id){return state[id]||={rating:'',note:'',due:0,reviewed:0,lastCorrect:null,wrongCount:0};}
  function toast(message){$('toast').textContent=message;$('toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').classList.remove('show'),3400);}
  function dueNow(id){const s=state[id];return !!(s?.due&&s.due<=Date.now());}
  function log(type,qid,data={}){const event=ledger.append(type,qid,data);if(type!=='study'&&type!=='visit'&&type!=='hint'&&type!=='answer'){state=ledger.snapshots();save();}else updateStats();return event;}
  function studied(qid){return ledger.events.some(e=>e.qid===qid&&(e.type!=='legacy'||e.data.rating||e.data.note||e.data.wrongCount||e.data.lastCorrect!==null));}
  function metrics(list=QS){
    const ids=new Set(list.map(q=>q.id)),events=ledger.events.filter(e=>ids.has(e.qid)),tries=events.filter(e=>e.type==='attempt');
    return {events,tries,studied:list.filter(q=>studied(q.id)).length,answered:new Set(tries.map(e=>e.qid)).size,mastered:list.filter(q=>state[q.id]?.rating==='mastered').length,due:list.filter(q=>dueNow(q.id)).length,seconds:events.filter(e=>e.type==='study').reduce((s,e)=>s+e.data.seconds,0),correct:tries.filter(e=>e.data.correct).length,independent:tries.filter(e=>e.data.correct&&!e.data.hints&&!e.data.revealed).length};
  }
  function statusText(qid){return {mastered:'已掌握',hint:'借助提示',again:'待重做'}[state[qid]?.rating]||(ledger.events.some(e=>e.qid===qid&&e.type==='attempt')?'已尝试':studied(qid)?'已学习':'未开始');}
  function progressClass(qid){return state[qid]?.rating==='mastered'?'mastered':dueNow(qid)?'due':studied(qid)?'started':'new';}
  function masteryEvidenceOf(qid){
    const tries=ledger.events.filter(e=>e.qid===qid&&e.type==='attempt');
    const ind=tries.filter(e=>e.data.correct&&!e.data.hints&&!e.data.revealed);
    const retest=ind.some((e,i)=>ind.slice(0,i).some(o=>e.at-o.at>=86400000));
    const rated=state[qid]?.rating;
    return {independent:ind.length>0,retest,rated,due:dueNow(qid),tries:tries.length};
  }
  function masteryBadge(qid){
    const e=masteryEvidenceOf(qid);
    if(e.rated==='mastered'&&e.independent)return '<span class="badge mastery-done">已掌握</span>';
    if(e.due)return '<span class="badge mastery-due">待复习</span>';
    if(e.independent)return '<span class="badge mastery-part">独立正确·待复测</span>';
    if(e.tries)return '<span class="badge mastery-tried">已尝试</span>';
    return '<span class="badge">未开始</span>';
  }
  function evidenceMini(qid){
    const e=masteryEvidenceOf(qid);
    const r=({mastered:'已掌握',hint:'借助提示',again:'待重做'})[e.rated]||'未自评';
    return `<div class="evidence-mini"><span class="ev ${e.independent?'on':'off'}">独立正确${e.independent?'✓':'—'}</span><span class="ev ${e.retest?'on':'off'}">隔日复测${e.retest?'✓':'—'}</span><span class="ev ${e.rated==='mastered'?'on':'off'}">自评·${r}</span>${e.due?'<span class="ev due">⏰ 待复习</span>':''}</div>`;
  }
  function duration(seconds){return seconds>=3600?`${(seconds/3600).toFixed(1)} 小时`:`${Math.floor(seconds/60)} 分 ${Math.floor(seconds%60)} 秒`;}
  function percent(n,d){return d?Math.round(n/d*100)+'%':'暂无';}
  function dateLabel(at){return at?new Date(at).toLocaleString('zh-CN',{hour12:false}):'旧版未记录时间';}
  function qLink(q,label,extra=''){return `<a href="#${q.id}${extra?'/'+extra:''}" data-route="${q.id}${extra?'/'+extra:''}" class="jump-link">${esc(label||q.title)}</a>`;}
  function updateStats(){
    const m=metrics();
    $('hero-progress').max=QS.length;$('global-meter').max=QS.length;$('hero-method-count').textContent=String(GROUPS.length).padStart(2,'0');$('hero-question-count').textContent=QS.length;$('global-map-label').textContent=`展开全局目录 · ${GROUPS.length} 类方法 / 全部 ${QS.length} 题`;
    $('hero-progress').value=m.mastered;$('hero-progress-text').textContent=`已自主掌握 ${m.mastered} / ${QS.length}`;$('hero-percent').textContent=Math.round(m.mastered/QS.length*100)+'%';$('review-count').textContent=m.due||'';
    if($('global-studied')){$('global-studied').textContent=`已学习 ${m.studied}/${QS.length}`;$('global-mastery').textContent=`已掌握 ${m.mastered}/${QS.length}`;$('global-meter').value=m.studied;$('global-due').textContent=`待复习 ${m.due}`;$('global-location').textContent=view==='learn'?`${current.toUpperCase()} · ${QS.find(q=>q.id===current)?.title}`:({overview:'学习总览',route:'方法地图',method:'专题方法解读',progress:'个人学习档案',sources:'素材核对',originals:'原始错题',exams:'真题与分层训练'}[view]);}
    document.querySelectorAll('[data-question-state]').forEach(a=>{const id=a.dataset.questionState;a.className='map-question '+progressClass(id);a.setAttribute('aria-label',`${id.toUpperCase()} ${QS.find(q=>q.id===id)?.title} · ${statusText(id)}`);a.querySelector('span').textContent=statusText(id);a.setAttribute('aria-current',String(view==='learn'&&id===current));});
    document.querySelectorAll('[data-group-progress]').forEach(e=>{const list=QS.filter(q=>q.group===e.dataset.groupProgress),s=metrics(list);e.textContent=`已学 ${s.studied}/${list.length} · 掌握 ${s.mastered}/${list.length}`;});
    const warning=ledger.warning||(!storageOK?'当前浏览器不允许保存摘要，请导出备份。':'');
    $('storage-health').textContent=warning;$('storage-health').classList.toggle('hidden',!warning);
  }
  function buildGlobalMap(){
    $('global-map-content').innerHTML=GROUPS.map(g=>`<div class="map-group"><a href="#methods/${g[0]}" data-route="methods/${g[0]}" class="map-group-title">${g[1]}<small data-group-progress="${g[0]}"></small></a><div>${QS.filter(q=>q.group===g[0]).map(q=>`<a href="#${q.id}" data-route="${q.id}" data-question-state="${q.id}" class="map-question"><b>${q.id.toUpperCase()}</b> ${q.title}<span>${statusText(q.id)}</span></a>`).join('')}</div></div>`).join('');
    wireRoutes($('global-map-content'));updateStats();
  }
  function flushNote(){
    clearTimeout(noteTimer);if(!pendingNote)return;
    const {qid,text}=pendingNote;pendingNote=null;
    const last=ledger.events.filter(e=>e.qid===qid&&(e.type==='note'||e.type==='legacy')).at(-1);
    if((last?.type==='note'?last.data.text:last?.data.note||'')!==text){log('note',qid,{text});if(view==='learn'&&current===qid&&$('question-history'))renderQuestionHistory(QS.find(q=>q.id===qid));}
  }
  function tick(){const now=Date.now(),delta=Math.min(30,Math.max(0,(Math.min(now,lastActivity+120000)-lastTick)/1000));lastTick=now;
    if(clockQuestion&&clockVisible){clockSeconds+=delta;runSeconds[clockQuestion]=(runSeconds[clockQuestion]||0)+delta;}}
  function flushClock(){tick();if(clockQuestion&&clockSeconds>=.1){log('study',clockQuestion,{seconds:Math.min(120,clockSeconds)});clockSeconds=0;}}
  function startClock(qid){if(clockQuestion===qid)return;flushClock();clockQuestion=qid;clockSeconds=0;lastTick=Date.now();lastActivity=Date.now();log('visit',qid);}
  function navigate(route,{scroll=true,replace=false,write=true}={}){
    flushNote();flushClock();
    const parts=String(route||'overview').replace(/^#/,'').split('/');
    section='';originalPhoto=null;
    if(QS.some(q=>q.id===parts[0])){current=parts[0];view='learn';section=['question','principle','answer','solution','traps','verify','note','history'].includes(parts[1])?parts[1]:'';}
    else if(parts[0]==='methods'&&GROUPS.some(g=>g[0]===parts[1])){method=parts[1];view='method';}
    else{view={overview:'overview',route:'route',progress:'progress',sources:'sources',originals:'originals',exams:'exams'}[parts[0]]||'overview';if(view==='originals'&&SOURCES.some(s=>String(s[0])===parts[1]))originalPhoto=+parts[1];}
    if(view!=='learn')clockQuestion=null;
    const canonical=view==='learn'?current+(section?'/'+section:''):view==='method'?'methods/'+method:view==='originals'&&originalPhoto?'originals/'+originalPhoto:view;
    if(write&&location.hash!=='#'+canonical)history[replace?'replaceState':'pushState'](null,'','#'+canonical);
    if(view==='learn')startClock(current);
    render();
    if($('global-map').open)$('global-map').open=false;
    if(scroll||section)scrollToSection(section||(view==='learn'?'question':''));
    if(originalPhoto){const photo=$('original-photo-'+originalPhoto);if(photo){photo.open=true;requestAnimationFrame(()=>photo.scrollIntoView({behavior:'smooth',block:'start'}));}}
  }
  function setView(next){navigate(next==='learn'?current:next);}
  function openQuestion(id,scroll=true){if(QS.some(q=>q.id===id))navigate(id,{scroll});}
  function scrollToSection(target){
    const element=target?$('section-'+target):$('workspace');
    if(!element)return;if(element.tagName==='DETAILS')element.open=true;
    requestAnimationFrame(()=>element.scrollIntoView({behavior:'smooth',block:'start'}));
  }
  function wireRoutes(root=document){root.querySelectorAll('[data-route]').forEach(a=>a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button)return;e.preventDefault();group='all';kind='all';query='';queueOnly=false;navigate(a.dataset.route);});}
  function filtered(){return QS.filter(q=>(group==='all'||q.group===group)&&(kind==='all'||q.kind===kind)&&(!queueOnly||dueNow(q.id))&&`${q.title} ${q.statement} ${q.principle} ${q.photo}`.toLowerCase().includes(query.trim().toLowerCase()));}
  function render(){
    document.querySelector('.hero').classList.toggle('hidden',view!=='overview');
    document.querySelectorAll('.topbar [data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===view||(view==='method'&&b.dataset.view==='route')));
    updateStats();
    if(view==='overview')return renderOverview();if(view==='route')return renderRoute();if(view==='method')return renderMethod();if(view==='originals')return renderOriginals();if(view==='exams')return renderExams();if(view==='sources'){renderSources();return;}if(view==='progress')return renderProgress();
    $('workspace').innerHTML=`<div class="workspace-head"><h2>今天，把一道题学透</h2><p>独立思考 · 分层提示 · 方法迁移</p></div><div class="study-layout"><aside class="sidebar" aria-label="题目筛选"><a href="#methods/${QS.find(q=>q.id===current).group}" data-route="methods/${QS.find(q=>q.id===current).group}" class="method-return">本类总体方法与解读</a><label class="small" for="search">搜索题目、方法或照片编号</label><input id="search" class="search" type="search" placeholder="试试：面积、往返、34" value="${esc(query)}"><div class="filters"><label class="hidden" for="group">选择专题</label><select id="group"><option value="all">全部七类方法</option>${GROUPS.map(g=>`<option value="${g[0]}" ${group===g[0]?'selected':''}>${g[1]}</option>`).join('')}</select><label class="hidden" for="kind">选择题型</label><select id="kind"><option value="all">核心与扩展</option>${[...new Set(QS.map(q=>q.kind))].map(k=>`<option ${kind===k?'selected':''}>${k}</option>`).join('')}</select><label class="small"><input type="checkbox" id="queue-only" ${queueOnly?'checked':''}> 只看已到期复习</label></div><div class="small" id="filter-count"></div><div id="lesson-list" class="lesson-list"></div></aside><article id="lesson" aria-label="题目详情"></article></div>`;
    $('search').oninput=e=>{query=e.target.value;renderList();};$('group').onchange=e=>{group=e.target.value;renderList();};$('kind').onchange=e=>{kind=e.target.value;renderList();};$('queue-only').onchange=e=>{queueOnly=e.target.checked;renderList();};
    renderList();renderLesson();wireRoutes($('workspace'));
  }
  function renderList(){
    const list=filtered();$('filter-count').textContent=`匹配 ${list.length} / ${QS.length} 题 · 右侧为当前研习题`;
    $('lesson-list').innerHTML=list.length?list.map(q=>`<a href="#${q.id}" class="lesson-link ${q.id===current?'active':''}" data-qid="${q.id}" ${q.id===current?'aria-current="true"':''}><span class="lesson-num">${q.id[0]==='c'?'例':q.id[0]==='e'?'练':'专'}${String(+q.id.slice(1)).padStart(2,'0')}</span><span class="lesson-title">${q.title}<span class="lesson-type"><br>${GROUPS.find(g=>g[0]===q.group)[1]} · ${statusText(q.id)}</span></span></a>`).join(''):'<p class="empty">没有匹配题目。可调整筛选条件。</p>';
    $('lesson-list').querySelectorAll('[data-qid]').forEach(a=>a.onclick=e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();openQuestion(a.dataset.qid,false);});
  }
  function sectionLinks(q){return `<nav class="section-nav" aria-label="本题模块导航">${[['question','题目与图'],['principle','原理'],['answer','判断与提示'],['solution','步骤'],['traps','易错点'],['verify','验证'],['note','笔记与自评'],['history','本题历史']].map(([id,text])=>`<a href="#${q.id}/${id}" data-section="${id}">${text}</a>`).join('')}</nav>`;}
  function renderLesson(){
    const q=QS.find(q=>q.id===current),s=state[q.id]||{},warning=/缺失|重构|另设/.test(q.status);
    $('lesson').innerHTML=`<div class="lesson-context"><a href="#overview" data-route="overview">总览</a><span>/</span><a href="#methods/${q.group}" data-route="methods/${q.group}">${GROUPS.find(g=>g[0]===q.group)[1]}</a><span>/</span><span>${q.id.toUpperCase()} · ${statusText(q.id)}</span></div>${sectionLinks(q)}
      <section class="card" id="section-question"><div class="badges"><span class="badge">${q.kind}</span><span class="badge">${q.stage}</span><span class="badge">${GROUPS.find(g=>g[0]===q.group)[1]}</span><span class="badge ${warning?'warn':''}">${q.status}</span></div><h2 class="question-title" id="question-title">${q.title}</h2><p class="small">${q.photo?'照片 '+q.photo:'独立标注题源'} · ${q.id.toUpperCase()} · 建议先用纸笔独立思考 3–5 分钟</p>${provenance(q)}<div class="statement">${q.statement}</div><div class="diagram-layout"><div><div id="diagram" class="diagram"></div><p class="diagram-note" id="diagram-caption">自绘示意图 · 不以图上测量代替证明</p></div><div id="diagram-tools" class="diagram-tools"></div></div><div class="principle" id="section-principle"><h3>这道题背后的原理</h3><p>${q.principle}</p><p class="method-inline">本类通法：${METHODS[q.group].template} <a href="#methods/${q.group}" data-route="methods/${q.group}">展开总体解读</a></p></div></section>
      <section class="card" id="section-answer"><h3>先做一个关键判断</h3><p class="small">每次提交都会单独记入历史。选对结论与独立掌握分别统计。</p><div class="choices" role="group" aria-label="答案选项">${q.options.map((o,i)=>`<button class="choice ${selection[q.id]===i?'selected':''}" data-choice="${i}" aria-pressed="${selection[q.id]===i}"><b>${'ABCD'[i]}</b><span>${o}</span></button>`).join('')}</div><div class="attempt-context"><label for="error-reason">本次要留意的原因</label><select id="error-reason"><option value="">暂不标记</option>原理不清</option><option>辅助线无思路</option><option>漏掉分类</option><option>点序或边界错误</option><option>计算错误</option><option>审题遗漏</option></select></div><div class="answer-actions"><button class="primary" id="check-answer">检查我的判断</button><button id="show-answer">查看参考结论</button><button id="restart-attempt">盖住答案重新尝试</button></div><div class="feedback" id="feedback" role="status" aria-live="polite"></div><div class="hint-area"><button id="next-hint">给我一点提示</button><span class="hint-count" id="hint-count"></span><div id="hints"></div></div>
      <details id="section-solution"><summary>标准步骤 · 每一步都有依据</summary><ol class="solution">${q.steps.map(x=>`<li>${x}</li>`).join('')}</ol></details><details id="section-traps"><summary>易错点 · 我可能在哪里走偏</summary><ul>${q.traps.map(x=>`<li>${x}</li>`).join('')}</ul></details><details class="verify" id="section-verify"><summary>独立验证 · 换一种方式检查</summary><p>${q.verify}</p><p class="small">数值实例用于查错，不能代替一般证明。坐标、向量和平方距离可作拓展核验。</p></details><p class="source-link"><button class="text-button" id="source-details">查看照片 ${q.photo} 的题干核对说明</button></p></section>
      <section class="card" id="section-note"><h3>用自己的话，留下这一题</h3><label class="small" for="note">我为什么错？下次先看什么条件？</label><textarea class="note" id="note" maxlength="20000" placeholder="写下本次卡住的地方，以及下次先看什么条件。">${esc(s.note||'')}</textarea><p class="memory-info" id="note-saved">笔记自动保存；修订版本在本题历史中保留。</p><h3>合上答案后，我能做到哪一步？</h3><div class="rate">${[['again','还需重做'],['hint','提示后会做'],['mastered','已能独立讲解']].map(([key,label])=>`<button data-rate="${key}" aria-pressed="${s.rating===key}">${label}</button>`).join('')}</div><p class="small" id="due-label">${dueLabel(s)}</p><div class="lesson-footer"><button id="previous">上一题</button><button class="primary" id="paired">${q.id[0]==='c'?'做对应扩展验证':q.id[0]==='e'?'回看对应核心例题':'做本类下一道训练'}</button><button id="next">下一题</button></div></section><section class="card" id="section-history"><h3>本题学习轨迹</h3><div id="question-history"></div><a href="#progress" data-route="progress">查看全部历史与专题统计</a></section>`;
    document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{selection[q.id]=+b.dataset.choice;document.querySelectorAll('[data-choice]').forEach(x=>{x.classList.remove('selected','correct','wrong');x.classList.toggle('selected',x===b);x.setAttribute('aria-pressed',String(x===b));});$('feedback').textContent='';});
    $('check-answer').onclick=()=>checkAnswer(q);
    $('show-answer').onclick=()=>{markRevealed(q);$('feedback').className='feedback';$('feedback').textContent=`参考结论：${'ABCD'[q.answer]} · ${q.options[q.answer]}。`; $('section-solution').open=true;};
    $('restart-attempt').onclick=()=>{flushNote();hintCounts[q.id]=0;revealed[q.id]=false;delete selection[q.id];delete attempts[q.id];runSeconds[q.id]=0;runIds[q.id]=crypto.randomUUID();renderLesson();wireRoutes($('lesson'));toast('已盖住解答，本次尝试重新计时；已有历史保留。');};
    $('next-hint').onclick=()=>{hintCounts[q.id]=Math.min((hintCounts[q.id]||0)+1,q.hints.length);log('hint',q.id,{level:hintCounts[q.id]});renderHints(q);renderQuestionHistory(q);};
    const solution=$('section-solution');solution.ontoggle=()=>{if(solution.isConnected&&solution.open)markRevealed(q);};
    $('source-details').textContent=q.photo?'核对原始错题照片 '+q.photo:'查看真题标注与资料索引';$('source-details').onclick=()=>navigate(q.photo?'originals/'+q.photo:'exams');
    $('note').oninput=e=>{const text=e.target.value;record(q.id).note=text;save();pendingNote={qid:q.id,text};clearTimeout(noteTimer);noteTimer=setTimeout(flushNote,1000);$('note-saved').textContent=storageOK?'已自动保存当前笔记，停顿后归档修订。':'请导出备份保存本次笔记。';};$('note').onblur=flushNote;
    document.querySelectorAll('[data-rate]').forEach(b=>b.onclick=()=>{flushNote();const rating=b.dataset.rate,due=Date.now()+({again:0,hint:86400000,mastered:3*86400000}[rating]);log('rate',q.id,{rating,due});document.querySelectorAll('[data-rate]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('due-label').textContent=dueLabel(state[q.id]);renderList();renderQuestionHistory(q);toast('本次自评已归档，之前的自评仍保留。');});
    const index=QS.indexOf(q);$('previous').disabled=index===0;$('next').disabled=index===QS.length-1;$('previous').onclick=()=>openQuestion(QS[index-1]?.id);$('next').onclick=()=>openQuestion(QS[index+1]?.id);$('paired').onclick=()=>{const list=QS.filter(x=>x.group===q.group);openQuestion(q.id[0]==='c'?'e'+q.id.slice(1):q.id[0]==='e'?'c'+q.id.slice(1):list[(list.indexOf(q)+1)%list.length].id);};
    document.querySelectorAll('[data-section]').forEach(a=>a.onclick=e=>{e.preventDefault();flushNote();section=a.dataset.section;history.pushState(null,'','#'+q.id+'/'+section);scrollToSection(section);});
    renderHints(q);drawDiagram(q);renderQuestionHistory(q);if(attempts[q.id]!==undefined)showFeedback(q,attempts[q.id]);
  }
  function markRevealed(q){if(!revealed[q.id]){revealed[q.id]=true;log('answer',q.id);renderQuestionHistory(q);}}
  function dueLabel(s){return !s?.due?'自评后安排复习：重做＝现在；提示后会做＝1 天后；独立讲解＝3 天后。':'下次复习：'+(s.due<=Date.now()?'已到期，可以开始':dateLabel(s.due))+'。';}
  function renderHints(q){const n=hintCounts[q.id]||0;$('hints').innerHTML=q.hints.slice(0,n).map((x,i)=>`<div class="hint-item"><strong>提示 ${i+1}</strong> · ${x}</div>`).join('');$('hint-count').textContent=`已展开 ${n} / ${q.hints.length}`;$('next-hint').disabled=n===q.hints.length;$('next-hint').textContent=n===q.hints.length?'提示已全部展开':'给我一点提示';}
  function checkAnswer(q){
    if(selection[q.id]===undefined){toast('先选择一个判断。');return;}flushNote();tick();
    const correct=selection[q.id]===q.answer;attempts[q.id]=correct;runIds[q.id]||=crypto.randomUUID();
    log('attempt',q.id,{choice:selection[q.id],correct,hints:hintCounts[q.id]||0,revealed:!!revealed[q.id],seconds:runSeconds[q.id]||0,reason:$('error-reason').value,run:runIds[q.id]});
    // Feedback itself discloses the answer. Later submissions are assisted until an explicit restart.
    revealed[q.id]=true;runSeconds[q.id]=0;showFeedback(q,correct);renderList();renderQuestionHistory(q);
    if(!correct){document.querySelectorAll('[data-rate]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.rate==='again')));$('due-label').textContent=dueLabel(state[q.id]);}
  }
  function showFeedback(q,right){$('feedback').className='feedback'+(right?'':' error');$('feedback').textContent=right?'关键判断正确。请再检查能否写出完整依据；本次提示和解答使用情况已单独记录。':`这次判断需要调整。参考结论：${'ABCD'[q.answer]} · ${q.options[q.answer]}。已加入现在重做的队列。`;document.querySelectorAll('[data-choice]').forEach(b=>{const i=+b.dataset.choice;b.classList.toggle('correct',i===q.answer);b.classList.toggle('wrong',!right&&i===selection[q.id]);});}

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
    if(q.diagram==='custom'){
      put(figure(q.figure.points,q.figure.edges,{aux:q.figure.aux||[]}));
      $('diagram-tools').innerHTML='<p class="small">按题目条件自绘；图形仅作关系示意，不以测量替代推理。</p>';return;
    }
    if(q.diagram==='algebra'){
      const labels=q.group==='grid'?['写出严格约束','枚举有效取值','检查端点与退化']:['先确认取值限制','识别结构，合法变形','独立代入核验'];
      put(`<svg viewBox="0 0 360 290" role="img" aria-label="本题推理流程"><path d="M180 78V206" class="aux"/>${labels.map((t,i)=>`<rect x="35" y="${25+i*85}" width="290" height="55" rx="8" fill="${i===1?'#e3f0e9':'white'}" stroke="#9bbfaf"/><text x="180" y="${59+i*85}" text-anchor="middle">${t}</text>`).join('')}</svg>`);
      $('diagram-tools').innerHTML='<p class="small">结构示意：每次变形都要有依据，计算后再换一种方式验证。</p>';return;
    }
    if(q.diagram==='circle-area'){
      put('<svg viewBox="0 0 360 290" role="img" aria-label="大圆挖去两个小圆的面积示意"><circle cx="180" cy="135" r="105" fill="#d7e9df" stroke="#234c43" stroke-width="2"/><circle cx="145" cy="135" r="70" fill="white" stroke="#234c43" stroke-width="2"/><circle cx="250" cy="135" r="35" fill="white" stroke="#234c43" stroke-width="2"/><path d="M75 135H285" class="aux"/><text x="145" y="125" text-anchor="middle">直径 a</text><text x="250" y="125" text-anchor="middle">b</text><text x="180" y="265" text-anchor="middle">大圆直径 a+b，阴影为剩余部分</text></svg>');
      $('diagram-tools').innerHTML='<p class="formula">先写面积差</p><p class="small">半径＝直径÷2，整体代入可减少计算。</p>';return;
    }
    if(q.diagram==='square') {
      const a=q.square_params?.a||(extended?8:1),k=q.square_params?.k||(extended?3:2),d=a*k/(k+1),ex=a-d,ey=d;
      $('diagram-caption').textContent='自绘示意图 · EM、EN 分别是射线 EF、EG 在正方形内的部分';
      control('转动两条互相垂直的射线',Math.max(-ex,-ey),Math.min(a-ex,a-ey),0.17*(extended?8:1),extended?.01:.001,u=>{
        const p={A:[0,a,'A',-18,-8],B:[0,0,'B',-18,17],C:[a,0,'C',8,17],D:[a,a,'D',8,-8],E:[ex,ey,'E',-20,-6],M:[ex+u,0,'M',-8,23],N:[a,ey+u,'N',8,3],P:[a,ey,'P',10,-12],Q:[ex,0,'Q',-8,40]};
        put(figure(p,[['A','B','C','D','A'],['E','M'],['E','N']],{polygons:[['E','M','C','N']],aux:[['E','P'],['E','Q'],['A','C']]}));
        const area=polygonArea([p.E,p.M,p.C,p.N]);
        $('readout').textContent=`当前面积：${area.toFixed(6)}${!extended&&!q.square_params?' a²':''}\n理论值：${q.square_params?d*d:extended?'36':'4/9 a²'}\nEM·EN = ${(u*d-d*u).toFixed(2)}`;
      });return;
    }
    if(q.diagram==='motion') {
      const v=q.motion_params?.vq||(extended?3:5),ac=q.motion_params?.ac||6,bc=q.motion_params?.bc||8,vp=q.motion_params?.vp||3;
      control('拖动时间 t（秒）',0,(ac+bc)/vp,1,.001,t=>{
        // C at origin; AC vertical, BC horizontal; MN at −25° ensures nondegeneracy.
        const pc=Math.abs(ac-vp*t),qc=Math.abs((v*t)%(2*bc)-bc);
        const P=t<=ac/vp?[0,ac-vp*t]:[vp*t-ac,0],Q=[qc,0],unit=[Math.cos(-25*Math.PI/180),Math.sin(-25*Math.PI/180)];
        const project=p=>{const dot=p[0]*unit[0]+p[1]*unit[1];return [dot*unit[0],dot*unit[1]];};
        const points={A:[0,ac,'A',-20,-5],B:[bc,0,'B',8,0],C:[0,0,'C',-17,18],P:[...P,'P',-18,-9],Q:[...Q,'Q',8,-10],D:[...project(P),'D',-15,17],E:[...project(Q),'E',10,15],M:[-2*unit[0],-2*unit[1],'M',-16,-5],N:[(bc+1)*unit[0],(bc+1)*unit[1],'N',5,15]};
        put(figure(points,[['A','C','B'],['M','N']],{polygons:[['P','C','D'],['Q','C','E']],aux:[['P','D'],['Q','E']],bounds:[-2,bc+1,-(bc+1)*.45,ac]}));
        $('readout').textContent=`t = ${t.toFixed(3)} s\nPC = ${pc.toFixed(3)} cm\nQC = ${qc.toFixed(3)} cm\n${pc>0&&qc>0&&Math.abs(pc-qc)<.002?'两斜边相等：可核对全等':'观察距离随折返的变化'}`;
      });
      const buttons=document.createElement('div');buttons.className='toolbar';buttons.innerHTML=(q.motion_params?.roots||(extended?[7/3]:[1,7/4,15/4])).map(t=>`<button data-time="${t}">${t===7/4?'7/4':t===15/4?'15/4':t===7/3?'7/3':String(t)} s</button>`).join('');$('diagram-tools').append(buttons);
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


  function renderSources() {
    $('workspace').innerHTML=`<div class="workspace-head"><h2>55 张照片的整理边界</h2><p>按文件名中的 24–82 编号追溯</p></div><section class="card"><p>所有照片已重新逐张查看。可辨题干按原条件整理；缺少前文或点位时明确标为“同类重构”。“自主扩展”是教学新题，不是原照片题。原始照片保留在本机素材目录，网站的“原始错题”提供压缩图供核对；解析采用自绘 SVG 与文字说明。</p><div class="notice">重点纠错：照片 34 下题为 4a²/9，选 D；照片 30 下题按 A=(3,4)、B=(−1,0) 应有 E=(2−n,3−n)。照片 35 缺题干，未编入题库。批 2（41–82）中，42/43/71/77/82 的照片已整理出 8 道题（c11–c18），其余照片条件缺失或 OCR 未交付，仅保留素材、不强行还原。</div><div class="table-wrap"><table><thead><tr><th>照片</th><th>状态</th><th>核对说明与采用情况</th></tr></thead><tbody>${SOURCES.map(([n,s,note])=>`<tr><td>${n}</td><td><span class="badge ${/缺失|部分/.test(s)?'warn':''}">${s}</span></td><td>${note}</td></tr>`).join('')}</tbody></table></div><p class="small" style="margin-top:1rem">旧版 HTML 仅参考学习交互；其高三题目与个人信息未迁入本网站。照片编号指文件名编号，并非原试卷题号。</p></section>`;
  }

  function methodRead(id){return ledger.events.some(e=>e.type==='method'&&e.qid==='module-'+id);}
  function eventGroup(e){return QS.find(q=>q.id===e.qid)?.group||(e.qid.startsWith('module-')?e.qid.slice(7):'unknown');}
  function eventTitle(e){return QS.find(q=>q.id===e.qid)?.title||GROUPS.find(g=>'module-'+g[0]===e.qid)?.[1]||(e.qid.startsWith('photo-')?'原始错题照片 '+e.qid.slice(6):e.qid);}
  function eventDescription(e){
    const d=e.data;
    if(e.type==='attempt')return `${d.correct?'判断正确':'判断需调整'} · 选择 ${'ABCD'[d.choice]} · ${d.hints} 层提示 · ${d.revealed?'已看解答':'提交前未看解答'}${d.reason?' · '+esc(d.reason):''} · 本次 ${duration(d.seconds)}`;
    if(e.type==='hint')return '已展开第 '+d.level+' 层提示';
    if(e.type==='answer')return '打开参考结论或标准步骤；本轮后续提交按辅助尝试统计。';
    if(e.type==='rate')return ({again:'还需重做',hint:'提示后会做',mastered:'已能独立讲解'}[d.rating])+' · 下次复习 '+dateLabel(d.due);
    if(e.type==='note')return '笔记修订：'+esc(d.text||'（本次清空笔记，旧版本仍保留）');
    if(e.type==='study')return '本段有效学习 '+duration(d.seconds);
    if(e.type==='legacy')return `旧版仅保存摘要：${{again:'待重做',hint:'提示后会做',mastered:'已掌握'}[d.rating]||'未自评'} · 错选累计 ${d.wrongCount} 次${d.note?' · 笔记：'+esc(d.note):''}。无法还原升级前逐次答题。`;
    if(e.type==='method')return '已自行确认读完本类总体方法。';
    if(e.type==='original')return '查看原始照片与手写批注；圈选或笔记不等于核验后的正确答案。';
    return '打开题目开始研习；仅浏览不等于已掌握。';
  }
  function eventRows(events,{links=true}={}){
    return events.length?events.map(e=>`<div class="timeline-event"><div class="event-heading"><span class="event-kind">${EVENT_NAMES[e.type]||'方法已读'}</span><time>${dateLabel(e.at)}</time></div><strong>${links?`<a href="#${e.type==='method'?'methods/'+eventGroup(e):e.type==='original'?'originals/'+e.qid.slice(6):e.qid}" data-route="${e.type==='method'?'methods/'+eventGroup(e):e.type==='original'?'originals/'+e.qid.slice(6):e.qid}">${esc(eventTitle(e))}</a>`:esc(eventTitle(e))}</strong><p>${eventDescription(e)}</p></div>`).join(''):'<p class="empty">尚无逐次记录。完成一次判断、自评或笔记后，会自动出现在这里。</p>';
  }
  function renderQuestionHistory(q){
    if(!$('question-history'))return;const m=metrics([q]),events=ledger.events.filter(e=>e.qid===q.id&&e.type!=='study').slice(-12).reverse();
    $('question-history').innerHTML=`<div class="mini-stats"><span>提交 <b>${m.tries.length}</b> 次</span><span>正确 <b>${m.correct}</b> 次</span><span>有效学习 <b>${duration(m.seconds)}</b></span></div>${eventRows(events,{links:false})}`;
  }
  function kpis(m){return `<div class="kpi-grid"><div class="kpi"><span>学习覆盖</span><strong>${m.studied}<small> / ${QS.length}</small></strong><p>有学习活动的题目</p></div><div class="kpi"><span>自主掌握</span><strong>${m.mastered}<small> / ${QS.length}</small></strong><p>按最新一次自评</p></div><div class="kpi"><span>累计判断</span><strong>${m.tries.length}<small> 次</small></strong><p>${m.answered} 道题已提交</p></div><div class="kpi"><span>判断正确率</span><strong>${percent(m.correct,m.tries.length)}</strong><p>含使用提示后的提交</p></div><div class="kpi"><span>有效学习</span><strong>${Math.floor(m.seconds/60)}<small> 分钟</small></strong><p>前台活动累计，不含长时闲置</p></div><div class="kpi"><span>现在可复习</span><strong>${m.due}<small> 道</small></strong><p>按答错与自评安排</p></div></div>`;}
  function topicTable(){return `<div class="table-wrap"><table class="topic-table"><thead><tr><th>专题与总体方法</th><th>学习覆盖</th><th>掌握</th><th>提交 / 正确率</th><th>累计时间</th><th>题目直达</th></tr></thead><tbody>${GROUPS.map(g=>{const list=QS.filter(q=>q.group===g[0]),m=metrics(list);return `<tr><td><a href="#methods/${g[0]}" data-route="methods/${g[0]}"><strong>${g[1]}</strong></a><small class="block">${methodRead(g[0])?'总体方法已读':'总体方法未确认已读'}</small></td><td>${m.studied}/${list.length}<progress value="${m.studied}" max="${list.length}" aria-label="${g[1]}学习覆盖"></progress></td><td>${m.mastered}/${list.length}</td><td>${m.tries.length} 次 / ${percent(m.correct,m.tries.length)}</td><td>${duration(m.seconds)}</td><td><div class="compact-links">${list.map(q=>`<a href="#${q.id}" data-route="${q.id}" class="state-${progressClass(q.id)}" title="${q.title} · ${statusText(q.id)}">${q.id.toUpperCase()}</a>`).join('')}</div></td></tr>`;}).join('')}</tbody></table></div>`;}
  function dayKey(date){const d=new Date(date);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
  function activityChart(){
    const days=[];for(let i=13;i>=0;i--){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-i);days.push({key:dayKey(d),label:`${d.getMonth()+1}/${d.getDate()}`,attempts:0,correct:0,seconds:0});}
    ledger.events.forEach(e=>{if(!e.at)return;const day=days.find(d=>d.key===dayKey(e.at));if(!day)return;if(e.type==='attempt'){day.attempts++;if(e.data.correct)day.correct++;}if(e.type==='study')day.seconds+=e.data.seconds;});
    const max=Math.max(1,...days.map(d=>d.attempts));
    return `<div class="chart-caption"><h3>最近 14 天的练习节奏</h3><span class="small">柱高＝提交次数；详细计数见下方表格</span></div><div class="activity-chart" role="img" aria-label="最近14天每天提交次数：${days.map(d=>d.label+' '+d.attempts+'次').join('，')}">${days.map(d=>`<div class="day-column"><span class="day-value">${d.attempts||''}</span><div class="day-bar ${d.attempts?'':'zero'}" style="height:${Math.max(2,110*d.attempts/max)}px" title="${d.key}：${d.attempts}次提交"></div><span>${d.label}</span></div>`).join('')}</div><details><summary>查看每日数据与统计口径</summary><p class="small">每次提交都计数，重复练习持续累加；辅助正确与独立正确分开记录。空白天为本机记录中没有事件，不推断是否在线下学习。</p><div class="table-wrap"><table><thead><tr><th>日期</th><th>提交</th><th>正确</th><th>有效学习</th></tr></thead><tbody>${days.slice().reverse().map(d=>`<tr><td>${d.key}</td><td>${d.attempts}</td><td>${d.correct}</td><td>${duration(d.seconds)}</td></tr>`).join('')}</tbody></table></div></details>`;
  }
  function renderOverview(){
    const m=metrics(),next=QS.find(q=>dueNow(q.id))||QS.find(q=>!studied(q.id))||QS.find(q=>state[q.id]?.rating!=='mastered')||QS[0];
    const latest=ledger.events.filter(e=>['attempt','rate','note','method'].includes(e.type)).slice(-5).reverse();
    $('workspace').innerHTML=`<div class="workspace-head"><h2>我的学习全景</h2><p>知道走到了哪里，也知道下一步去哪里</p></div>${kpis(m)}<section class="next-study"><div><span class="eyebrow">接下来可以做</span><h3>${next.title}</h3><p>${dueNow(next.id)?'这道题已到复习时间，先盖住答案独立尝试。':'先读所属专题的总体方法，再完成例题与扩展。'}</p></div><div><a class="button-link primary" href="#${next.id}" data-route="${next.id}">开始这道题</a><a class="button-link" href="#methods/${next.group}" data-route="methods/${next.group}">先看本类通法</a></div></section><section class="card"><div class="section-heading"><h3>${GROUPS.length} 类方法与全部题目</h3><a href="#route" data-route="route">展开方法地图</a></div>${topicTable()}</section><section class="card">${activityChart()}</section><div class="overview-columns"><section class="card"><h3>最近留下的学习足迹</h3>${eventRows(latest)}<a href="#progress" data-route="progress">打开完整个人档案</a></section><section class="card"><h3>怎样读懂这些进度？</h3><p><strong>已学习</strong>表示有过浏览或练习活动；<strong>已掌握</strong>以最新自评为准。答对一个选择题，不自动代表已经学会完整证明。</p><p>本期记录了 <strong>${m.independent}</strong> 次提交前未使用提示、未打开解答的正确判断；这项数据仅描述当次操作，不替代老师对解题过程的判断。</p><p class="small">逐次历史从本版开始累加，旧版只迁入已保存的摘要。当前为同一浏览器中的个人学习档案，换设备请导出并导入。</p></section></div>`;wireRoutes($('workspace'));
  }
  function renderRoute(){
    $('workspace').innerHTML=`<div class="workspace-head"><h2>${GROUPS.length} 类方法，一张学习地图</h2><p>总体解读 · 识别信号 · 通用步骤 · 使用边界</p></div><div class="route-grid">${GROUPS.map((g,i)=>{const m=metrics(QS.filter(q=>q.group===g[0])),guide=METHODS[g[0]];return `<section class="route-card"><div class="section-heading"><div class="route-index">${String(i+1).padStart(2,'0')}</div><span class="badge">${methodRead(g[0])?'总体方法已读':'总体方法待学习'}</span></div><h3><a href="#methods/${g[0]}" data-route="methods/${g[0]}">${g[1]}</a></h3><strong>${guide.headline}</strong><p>${guide.explanation}</p><p class="method-template">${guide.template}</p><p class="small">已学习 ${m.studied} 道 · 自主掌握 ${m.mastered} 道 · 累计提交 ${m.tries.length} 次</p><a class="button-link" href="#methods/${g[0]}" data-route="methods/${g[0]}">展开通法与解读</a><div class="compact-links">${QS.filter(q=>q.group===g[0]).map(q=>qLink(q,q.id.toUpperCase()+' '+q.title)).join('')}</div></section>`;}).join('')}</div>`;wireRoutes($('workspace'));
  }
  function renderMethod(){
    const g=GROUPS.find(g=>g[0]===method),guide=METHODS[method],list=QS.filter(q=>q.group===method),m=metrics(list);
    $('workspace').innerHTML=`<div class="lesson-context"><a href="#overview" data-route="overview">总览</a><span>/</span><a href="#route" data-route="route">方法地图</a><span>/</span><span>${g[1]}</span></div><section class="card method-hero"><span class="eyebrow">总体方法 · ${g[1]}</span><h2>${guide.headline}</h2><p class="method-explanation">${guide.explanation}</p><div class="mini-stats"><span>已学习 <b>${m.studied}/${list.length}</b></span><span>自主掌握 <b>${m.mastered}/${list.length}</b></span><span>累计判断 <b>${m.tries.length} 次</b></span></div>${evidencePanel(method)}<p class="method-template">${guide.template}</p><button id="mark-method">${methodRead(method)?'再次确认已读，保留学习足迹':'我已读完本类总体方法'}</button></section><div class="overview-columns"><section class="card"><h3>看到什么，要想到这类方法？</h3><ul>${guide.signals.map(x=>`<li>${x}</li>`).join('')}</ul><h3>通用解题步骤</h3><ol>${guide.steps.map(x=>`<li>${x}</li>`).join('')}</ol></section><section class="card"><h3>什么时候不能直接套用？</h3><ul>${guide.boundaries.map(x=>`<li>${x}</li>`).join('')}</ul><div class="self-check"><h3>合上页面，检验自己</h3><p>${guide.check}</p></div></section></div><section class="card"><h3>从通法到题目：本类学习清单</h3><div class="question-grid">${list.map(q=>`<article class="question-tile"><span class="badge">${q.kind}</span>${masteryBadge(q.id)}<h3>${qLink(q,q.id.toUpperCase()+' '+q.title)}</h3><p class="small">${q.principle}</p>${evidenceMini(q.id)}<div class="compact-links">${qLink(q,'题目与图','question')}${qLink(q,'步骤','solution')}${qLink(q,'验证','verify')}${qLink(q,'我的历史','history')}</div></article>`).join('')}</div></section>`;
    $('mark-method').onclick=()=>{log('method','module-'+method);toast('本次方法阅读已加入个人学习轨迹。');$('mark-method').textContent='再次确认已读，保留学习足迹';};wireRoutes($('workspace'));
  }
  function download(content,name,type){const blob=new Blob([content],{type}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);}
  function renderProgress(){
    const m=metrics(),marked=QS.filter(q=>studied(q.id)),due=QS.filter(q=>dueNow(q.id));
    $('workspace').innerHTML=`<div class="workspace-head"><h2>个人学习档案</h2><p>逐次保留，持续累加，重复导入自动去重</p></div>${kpis(m)}<section class="card"><h3>档案保存与迁移</h3><p class="memory-info">判断、自评、提示、解答查看、笔记修订与有效学习时长分别留档。数据库保存在当前浏览器；JSON 备份可跨设备合并，CSV 便于表格分析。清除浏览器站点数据会删除本机档案，请定期备份。</p><div class="toolbar"><button id="export">导出完整 JSON 备份</button><button id="export-csv">导出答题明细 CSV</button><label class="file-label" for="import">增量导入备份<input type="file" id="import" class="hidden" accept="application/json,.json"></label><button id="print">打印当前研习题</button></div><div id="import-result" role="status"></div><p class="small">历史按事件编号合并，不覆盖已有答题。相同事件重复导入只保留一份；最新状态从历史重算。旧版备份可迁入，旧版缺失的逐次时间和操作不会虚构补齐。</p></section><section class="card"><h3>现在可复习的题目</h3>${due.length?due.map(q=>progressRow(q,true)).join(''):'<p class="empty">暂时没有到期题。可以从总体方法或一组新例题开始。</p>'}</section><section class="card">${activityChart()}</section><section class="card"><h3>专题长期跟踪</h3>${topicTable()}</section><section class="card"><h3>完整学习时间线</h3><div class="history-filters"><label>专题<select id="history-group"><option value="all">全部专题</option>${GROUPS.map(g=>`<option value="${g[0]}" ${historyGroup===g[0]?'selected':''}>${g[1]}</option>`).join('')}</select></label><label>题目<select id="history-question"><option value="all">全部题目与模块</option>${QS.map(q=>`<option value="${q.id}" ${historyQuestion===q.id?'selected':''}>${q.id.toUpperCase()} · ${q.title}</option>`).join('')}</select></label><label>活动<select id="history-type"><option value="all">全部活动</option>${Object.entries({...EVENT_NAMES,method:'总体方法已读'}).map(([id,text])=>`<option value="${id}" ${historyType===id?'selected':''}>${text}</option>`).join('')}</select></label></div><div id="history-total" class="small"></div><div id="history-events"></div><div class="toolbar"><button id="history-previous">较新的记录</button><span id="history-pages"></span><button id="history-next">更早的记录</button></div></section><section class="card"><h3>所有题目的当前状态</h3>${marked.length?marked.map(q=>progressRow(q,false)).join(''):'<p class="empty">还没有学习活动。</p>'}</section>`;
    $('export').onclick=async()=>{flushNote();flushClock();await ledger.flush();download(JSON.stringify({format:KEY,version:2,exportedAt:new Date().toISOString(),records:ledger.snapshots(),events:ledger.events},null,2),'淘淘数学学习记录-'+new Date().toISOString().slice(0,10)+'.json','application/json');toast('完整历史已导出，包含全部累计事件。');};
    $('export-csv').onclick=()=>{const columns=['事件编号','时间','题号','专题','题目','选择','是否正确','提示层数','已查看解答','本轮有效秒数','错误原因'];const rows=ledger.events.filter(e=>e.type==='attempt').map(e=>[e.id,new Date(e.at).toISOString(),e.qid,GROUPS.find(g=>g[0]===eventGroup(e))?.[1]||eventGroup(e),eventTitle(e),'ABCD'[e.data.choice],e.data.correct?'是':'否',e.data.hints,e.data.revealed?'是':'否',e.data.seconds.toFixed(1),e.data.reason]);const csvValue=x=>'"'+String(x??'').replace(/^[=+@\-]/,"'").replace(/"/g,'""')+'"';download('\uFEFF'+[columns,...rows].map(r=>r.map(csvValue).join(',')).join('\r\n'),'淘淘数学答题明细.csv','text/csv;charset=utf-8');toast('答题明细已导出。');};
    $('import').onchange=async e=>{
      try{const file=e.target.files[0];if(!file)return;if(file.size>100*1024*1024)throw Error('备份超过 100MB，请拆分后导入');const raw=JSON.parse(await file.text());if(raw.format!==KEY||![1,2].includes(raw.version))throw Error('备份格式或版本不匹配');let events;
        if(raw.version===2){events=raw.events;if(!Array.isArray(events))throw Error('备份中缺少逐次历史');}
        else{const clean=validateState(raw.records);events=Object.entries(clean).map(([qid,s])=>ledger.legacyEvent(qid,s));}
        const added=await ledger.merge(events);state=ledger.snapshots();save();renderProgress();$('import-result').textContent=`导入完成：新增 ${added} 条事件，相同历史已自动去重。`;toast(`新增 ${added} 条历史，已有记录保留。`);
      }catch(error){$('import-result').textContent='导入失败：'+error.message;}
    };
    $('print').onclick=()=>{setView('learn');document.querySelectorAll('#lesson details').forEach(d=>d.open=true);window.print();};
    $('history-group').onchange=e=>{historyGroup=e.target.value;historyPage=0;renderHistoryList();};$('history-type').onchange=e=>{historyType=e.target.value;historyPage=0;renderHistoryList();};$('history-question').onchange=e=>{historyQuestion=e.target.value;historyPage=0;renderHistoryList();};
    $('history-previous').onclick=()=>{historyPage--;renderHistoryList();};$('history-next').onclick=()=>{historyPage++;renderHistoryList();};renderHistoryList();wireRoutes($('workspace'));
  }
  function renderHistoryList(){
    const events=ledger.events.filter(e=>(historyGroup==='all'||eventGroup(e)===historyGroup)&&(historyType==='all'||e.type===historyType)&&(historyQuestion==='all'||e.qid===historyQuestion)).slice().reverse(),pages=Math.max(1,Math.ceil(events.length/25));historyPage=Math.max(0,Math.min(historyPage,pages-1));
    $('history-total').textContent=`共 ${events.length} 条匹配活动 · 数据库累计 ${ledger.events.length} 条事件`;$('history-events').innerHTML=eventRows(events.slice(historyPage*25,historyPage*25+25));$('history-pages').textContent=`${historyPage+1} / ${pages}`;$('history-previous').disabled=historyPage===0;$('history-next').disabled=historyPage===pages-1;wireRoutes($('history-events'));
  }
  function progressRow(q,isDue){const s=state[q.id]||{},m=metrics([q]);return `<div class="review-item"><div><strong>${qLink(q)}</strong><span class="small">${statusText(q.id)} · 累计错选 ${s.wrongCount||0} 次 · 本版提交 ${m.tries.length} 次${isDue?' · 现在可复习':''}</span>${s.note?`<p class="small">笔记：${esc(s.note.slice(0,100))}${s.note.length>100?'…':''}</p>`:''}</div><a class="button-link" href="#${q.id}" data-route="${q.id}">重做此题</a></div>`;}

  let bankStage='all',bankType='all',bankScope='exam';
  function provenance(q){const p=q.provenance;if(!p)return '';return `<div class="provenance"><span class="badge ${q.source_type==='原卷题'?'':'warn'}">${q.source_type}</span><strong>${esc(p.label)}</strong><p>${esc(p.detail)}</p>${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener">查看试卷资料索引与公开预览</a>`:q.photo?`<a href="#originals/${q.photo}" data-route="originals/${q.photo}">核对原始错题照片 ${q.photo}</a>`:''}</div>`;}
  function masteryEvidence(id){
    const list=QS.filter(q=>q.group===id),ids=new Set(list.map(q=>q.id)),tries=ledger.events.filter(e=>e.type==='attempt'&&ids.has(e.qid)&&e.data.correct&&!e.data.hints&&!e.data.revealed).sort((a,b)=>a.at-b.at);
    const basic=tries.find(e=>['基础诊断','方法例题'].includes(QS.find(q=>q.id===e.qid)?.stage));
    const transfer=basic&&tries.find(e=>e.qid!==basic.qid&&['变式迁移','综合运用','隔天复测'].includes(QS.find(q=>q.id===e.qid)?.stage));
    const explain=list.some(q=>state[q.id]?.rating==='mastered');
    const retest=tries.some((e,i)=>tries.slice(0,i).some(old=>e.at-old.at>=86400000));
    return [{label:'基础独立正确',ok:!!basic},{label:'不同题的变式正确',ok:!!transfer},{label:'自行确认独立讲解',ok:explain},{label:'相隔24小时再独立正确',ok:retest}];
  }
  function evidencePanel(id){const e=masteryEvidence(id);return `<div class="evidence"><h3>以掌握证据安排练习</h3><div class="evidence-grid">${e.map(x=>`<div class="evidence-item ${x.ok?'done':''}"><strong>${x.ok?'已有记录':'尚待验证'}</strong><span>${x.label}</span></div>`).join('')}</div><p class="small">这些是学习过程的参考证据，不是考试分数或自动证明题评分。独立正确按当次未使用提示、未打开解答统计；纸笔推理仍需对照步骤复核。</p></div>`;}
  function renderOriginals(){
    $('workspace').innerHTML=`<div class="workspace-head"><h2>原始错题 · 单独归档</h2><p>55 张原照片，与讲解和训练互相跳转</p></div><section class="card"><p>这里保留原始题面与批注，按文件编号 24–82 排列。原图中的圈选、手写结论可能有误，参考答案以重新推导并验证后的讲解为准。条件缺失的题不强行还原。</p><div class="compact-links original-index">${SOURCES.map(([n])=>`<a href="#originals/${n}" data-route="originals/${n}">照片 ${n}</a>`).join('')}</div><a href="#sources" data-route="sources">查看逐张题干核对说明</a></section><div class="original-grid">${SOURCES.map(([n,status,note])=>{const linked=QS.filter(q=>q.photo===n&&q.kind==='核心例题'),seen=ledger.events.some(e=>e.type==='original'&&e.qid==='photo-'+n);return `<article class="card original-card"><div class="section-heading"><h3>照片 ${n}</h3><span class="badge ${/缺失|部分/.test(status)?'warn':''}">${status}</span></div><p class="small">${note}</p><p class="small">${seen?'已查看原题':'尚未打开原图'} · ${linked.length?linked.length+' 道关联讲解':'暂未编入完整可判分题'}</p><details id="original-photo-${n}" data-photo="${n}"><summary>展开原始题面与手写批注</summary><a href="./originals/${n}.webp" target="_blank" rel="noopener"><img src="./originals/${n}.webp" loading="lazy" width="2000" height="2667" alt="数学错题本原始照片 ${n}，包含题目与手写批注"></a><p class="small">点击图片可打开大图核对。照片 ${n} 的详细缺失说明见上方。</p></details><div class="compact-links">${linked.map(q=>qLink(q,'讲解 '+q.id.toUpperCase()+' · '+q.title)).join('')||'<span class="small">原始素材保留，不编造缺少的条件。</span>'}</div></article>`;}).join('')}</div>`;
    $('workspace').querySelectorAll('[data-photo]').forEach(details=>details.ontoggle=()=>{if(details.open&&details.isConnected)log('original','photo-'+details.dataset.photo);});wireRoutes($('workspace'));
  }
  function renderExams(){
    const examList=QS.filter(q=>q.exam_verified),stages=['基础诊断','方法例题','变式迁移','综合运用','隔天复测'];
    const candidates=bankScope==='exam'?examList:QS,list=candidates.filter(q=>(bankStage==='all'||q.stage===bankStage)&&(bankType==='all'||q.source_type===bankType));
    $('workspace').innerHTML=`<div class="workspace-head"><h2>真题标注与分层训练</h2><p>${QS.length} 道训练持续扩充 · 不以固定题数代替掌握</p></div><section class="card"><h3>哪些已经核对，哪些属于改编？</h3>${window.MATH_DATA.exam_sources.map(s=>`<p><strong>${esc(s.title)}</strong><br><span class="small">${esc(s.scope)} 核对日期：${s.checked}。</span><br><a href="${esc(s.url)}" target="_blank" rel="noopener">查看来源资料索引</a></p>`).join('')}<p class="small">当前仅有 ${examList.filter(q=>q.source_type==='原卷题').length} 道按预览保留数字、条件的原卷题，另有 ${examList.filter(q=>q.source_type==='真题改编').length} 道真题改编。没有取得的试卷与小问不会标成已核对真题，也不声称已覆盖最新全卷。</p><div class="training-path">${stages.map(x=>`<button data-stage="${x}">${x}</button>`).join('')}</div></section><section class="card"><div class="history-filters"><label>题库范围<select id="bank-scope"><option value="exam" ${bankScope==='exam'?'selected':''}>已核对真题与改编</option><option value="all" ${bankScope==='all'?'selected':''}>全部原始讲解与专项训练</option></select></label><label>训练阶段<select id="bank-stage"><option value="all">全部阶段</option>${stages.map(x=>`<option ${x===bankStage?'selected':''}>${x}</option>`).join('')}</select></label><label>题源类型<select id="bank-type"><option value="all">全部题源</option>${['原卷题','真题改编','原始错题整理','同类重构','自主扩展'].map(x=>`<option ${x===bankType?'selected':''}>${x}</option>`).join('')}</select></label></div><p class="small">当前匹配 ${list.length} 道题。每题可直接进入题面、步骤、独立验证和个人历史。</p><div class="question-grid">${list.map(q=>`<article class="question-tile"><div class="badges"><span class="badge">${q.stage}</span><span class="badge">${q.source_type}</span>${masteryBadge(q.id)}</div><h3>${qLink(q,q.id.toUpperCase()+' · '+q.title)}</h3>${provenance(q)}${evidenceMini(q.id)}<div class="compact-links">${qLink(q,'题目与图','question')}${qLink(q,'步骤','solution')}${qLink(q,'验证','verify')}${qLink(q,'个人历史','history')}</div></article>`).join('')||'<p class="empty">当前组合没有题目。可调整范围或阶段。</p>'}</div></section>`;
    $('bank-scope').onchange=e=>{bankScope=e.target.value;renderExams();};$('bank-stage').onchange=e=>{bankStage=e.target.value;renderExams();};$('bank-type').onchange=e=>{bankType=e.target.value;renderExams();};document.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>{bankStage=b.dataset.stage;bankScope='all';bankType='all';renderExams();});wireRoutes($('workspace'));
  }


  ledger.onchange=reason=>{if(reason==='remote'){state=ledger.snapshots();save();if(['overview','progress','method','route'].includes(view))render();else if($('question-history'))renderQuestionHistory(QS.find(q=>q.id===current));}updateStats();};
  document.querySelectorAll('.topbar [data-view]').forEach(b=>b.onclick=()=>setView(b.dataset.view));
  $('continue').onclick=()=>{const next=QS.find(q=>dueNow(q.id))||QS.find(q=>state[q.id]?.rating!=='mastered')||QS[0];group='all';kind='all';query='';queueOnly=false;openQuestion(next.id);};$('start-review').onclick=()=>setView('progress');
  $('global-due').onclick=()=>setView('progress');wireRoutes($('global-toolbar'));wireRoutes($('global-map'));wireRoutes(document.querySelector('.brand').parentElement);
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{document.documentElement.style.setProperty('--header-height',document.querySelector('.topbar').getBoundingClientRect().height+'px');}).observe(document.querySelector('.topbar'));
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{document.documentElement.style.setProperty('--global-height',document.querySelector('.global-status').getBoundingClientRect().height+'px');}).observe(document.querySelector('.global-status'));
  for(const name of ['pointerdown','keydown','scroll','touchstart'])window.addEventListener(name,()=>{lastActivity=Date.now();},{passive:true});
  setInterval(()=>{flushClock();updateStats();},15000);
  document.addEventListener('visibilitychange',()=>{flushClock();flushNote();clockVisible=!document.hidden;lastTick=Date.now();if(clockVisible)lastActivity=Date.now();});
  window.addEventListener('pagehide',()=>{flushNote();flushClock();ledger.flush();});
  window.addEventListener('hashchange',()=>navigate(location.hash,{write:false}));window.addEventListener('popstate',()=>navigate(location.hash,{write:false}));
  buildGlobalMap();navigate(location.hash||'overview',{scroll:false,replace:true});save();
  document.documentElement.dataset.appReady='true';
})();
