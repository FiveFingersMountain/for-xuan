/* Append-only learning history. IndexedDB is primary; a local outbox protects pending writes. */
'use strict';
(() => {
  const BASE_DB='taotao-math-history-v2', BASE_OUTBOX='taotao-math-outbox-v2', BASE_FALLBACK='taotao-math-events-v2';
  // The default learner 'taotao' keeps the legacy keys so existing data keeps working;
  // every other child gets a `::<id>` namespaced store that is fully isolated.
  const ns=(base,learner)=>learner&&learner!=='taotao'?base+'::'+learner:base;
  const TYPES=new Set(['visit','attempt','hint','answer','rate','note','study','legacy','method','original','mastery-test','mastery-paper']);
  const clone=value=>JSON.parse(JSON.stringify(value));
  const stable=value=>JSON.stringify(value, Object.keys(value).sort());
  function fingerprint(value) {
    const text=JSON.stringify(value);let h=2166136261;
    for(let i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,16777619);}
    return (h>>>0).toString(16);
  }
  function sanitize(raw) {
    if(!raw||typeof raw!=='object'||typeof raw.id!=='string'||raw.id.length>160||!TYPES.has(raw.type)||!Number.isFinite(raw.at)||raw.at<0||raw.at>8640000000000000)throw Error('历史事件格式无效');
    if(typeof raw.qid!=='string'||!/^[a-zA-Z0-9_-]{1,80}$/.test(raw.qid))throw Error('历史题号无效');
    const d=raw.data;
    if(!d||typeof d!=='object'||Array.isArray(d))throw Error('历史事件内容无效');
    const data={};
    if(raw.type==='attempt'){
      if(!Number.isInteger(d.choice)||d.choice<0||d.choice>3||typeof d.correct!=='boolean')throw Error('答题记录无效');
      data.choice=d.choice;data.correct=d.correct;data.hints=Math.max(0,Math.min(3,Math.floor(Number(d.hints)||0)));data.revealed=!!d.revealed;
      data.seconds=Math.max(0,Math.min(86400,Number(d.seconds)||0));data.reason=String(d.reason||'').slice(0,80);data.run=String(d.run||'').slice(0,100);
      if(Number.isInteger(d.revision)&&d.revision>0)data.revision=d.revision;
    } else if(raw.type==='mastery-test'||raw.type==='mastery-paper'){
      if(!raw.qid.startsWith('module-type-')||!['c','r'].includes(d.form)||
          typeof d.run!=='string'||!/^[a-zA-Z0-9-]{1,80}$/.test(d.run)||
          !Number.isInteger(d.version)||d.version<1)throw Error('小测档案格式无效');
      data.form=d.form;data.run=d.run;data.version=d.version;
      if(raw.type==='mastery-test'){
        if(!Number.isFinite(d.elapsed)||d.elapsed<0||d.elapsed>3600||
            !Array.isArray(d.choices)||!d.choices.length||d.choices.length>12||
            d.choices.some(x=>!Number.isInteger(x)||x< -1||x>3))throw Error('小测答题记录无效');
        data.elapsed=d.elapsed;data.choices=d.choices.slice();data.timedOut=!!d.timedOut;
      }else{
        if(!Array.isArray(d.checked)||!d.checked.length||d.checked.length>12||
            d.checked.some(x=>typeof x!=='boolean'))throw Error('纸笔自检记录无效');
        data.checked=d.checked.slice();
      }
    } else if(raw.type==='rate'){
      if(!['again','hint','mastered'].includes(d.rating))throw Error('自评记录无效');
      data.rating=d.rating;data.due=Number.isFinite(d.due)&&d.due>=0?d.due:0;
    } else if(raw.type==='note'){
      if(typeof d.text!=='string'||d.text.length>20000)throw Error('笔记过长或格式无效');data.text=d.text;
    } else if(raw.type==='study'){
      if(!Number.isFinite(d.seconds)||d.seconds<=0||d.seconds>120)throw Error('学习时长事件无效');data.seconds=d.seconds;
    } else if(raw.type==='hint'){data.level=Math.max(1,Math.min(3,Math.floor(Number(d.level)||1)));}
    else if(raw.type==='legacy'){
      data.rating=['again','hint','mastered'].includes(d.rating)?d.rating:'';
      data.note=String(d.note||'').slice(0,20000);data.due=Number.isFinite(d.due)&&d.due>=0?d.due:0;
      data.reviewed=Number.isFinite(d.reviewed)&&d.reviewed>=0?d.reviewed:0;
      data.wrongCount=Math.max(0,Math.min(100000,Math.floor(Number(d.wrongCount)||0)));
      data.lastCorrect=typeof d.lastCorrect==='boolean'?d.lastCorrect:null;
    }
    return {id:raw.id,type:raw.type,qid:raw.qid,at:raw.at,data};
  }
  class LearningHistory {
    constructor(){this.db=null;this.events=[];this.memoryOnly=false;this.pending=new Map();this.jobs=Promise.resolve();this.onchange=()=>{};this.channel=null;this.warning='';this.dbName=BASE_DB;this.outboxKey=BASE_OUTBOX;this.fallbackKey=BASE_FALLBACK;}
    async init(legacy={},learnerId='taotao') {
      this.dbName=ns(BASE_DB,learnerId);this.outboxKey=ns(BASE_OUTBOX,learnerId);this.fallbackKey=ns(BASE_FALLBACK,learnerId);
      const recovered=[];
      for(const key of [this.fallbackKey,this.outboxKey]){
        try{const raw=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(raw))raw.forEach(e=>recovered.push(sanitize(e)));}
        catch{this.warning='检测到无法读取的本地历史缓存；原缓存保留，请先导出当前记录。';}
      }
      try {
        this.db=await new Promise((resolve,reject)=>{
          const request=indexedDB.open(this.dbName,1);
          request.onupgradeneeded=()=>{const s=request.result.createObjectStore('events',{keyPath:'id'});s.createIndex('qid','qid');s.createIndex('at','at');};
          request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error);request.onblocked=()=>reject(Error('数据库升级被其他窗口阻塞'));
        });
        this.db.onversionchange=()=>this.db.close();
        this.events=await this.readDB();
      }catch{this.warning='IndexedDB 不可用，已使用浏览器本地存储。请定期导出完整备份。';}
      for(const event of recovered)if(!this.events.some(e=>e.id===event.id)){this.events.push(event);this.pending.set(event.id,event);}
      for(const [qid,record] of Object.entries(legacy)){
        if(!record||!(/^[a-zA-Z0-9_-]{1,80}$/).test(qid))continue;
        // A snapshot cannot reconstruct past attempts. Preserve it explicitly as a summary.
        const legacyEvent=this.legacyEvent(qid,record);
        if(!this.events.some(e=>e.id===legacyEvent.id)&&!this.events.some(e=>e.qid===qid)){
          this.events.push(legacyEvent);this.pending.set(legacyEvent.id,legacyEvent);
        }
      }
      this.sort();await this.flush();
      if(typeof BroadcastChannel!=='undefined'){
        this.channel=new BroadcastChannel(this.dbName);
        this.channel.onmessage=async()=>{
          if(this.db){const remote=await this.readDB().catch(()=>[]);const merged=new Map(this.events.map(e=>[e.id,e]));remote.forEach(e=>merged.set(e.id,e));this.events=[...merged.values()];this.sort();this.onchange('remote');}
        };
      }
      return this;
    }
    legacyEvent(qid,record){const data=sanitize({id:'legacy-temp',type:'legacy',qid,at:Number(record.reviewed)||0,data:record}).data;return {id:`legacy-${qid}-${fingerprint(data)}`,type:'legacy',qid,at:data.reviewed||0,data};}
    sort(){this.events.sort((a,b)=>a.at-b.at||a.id.localeCompare(b.id));}
    async readDB(){return new Promise((resolve,reject)=>{const r=this.db.transaction('events').objectStore('events').getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);});}
    append(type,qid,data={}){
      const id=globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random().toString(36).slice(2)}`;
      const event=sanitize({id,type,qid,at:Math.max(Date.now(),(this.lastAt||0)+1),data});this.lastAt=event.at;
      this.events.push(event);this.pending.set(event.id,event);this.writeOutbox();this.flush();this.onchange('append');return event;
    }
    writeOutbox(){try{localStorage.setItem(this.outboxKey,JSON.stringify([...this.pending.values()]));}catch{this.warning='本地存储空间不足；当前记录保留在页面内，请立即导出备份。';}}
    flush(){
      this.jobs=this.jobs.catch(()=>{}).then(async()=>{
        if(!this.pending.size)return;
        const batch=[...this.pending.values()];
        try{
          if(this.db){await new Promise((resolve,reject)=>{const tx=this.db.transaction('events','readwrite');batch.forEach(e=>tx.objectStore('events').put(e));tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}
          else localStorage.setItem(this.fallbackKey,JSON.stringify(this.events));
          batch.forEach(e=>this.pending.delete(e.id));this.memoryOnly=false;
          this.writeOutbox();this.channel?.postMessage('updated');
        }catch{this.memoryOnly=true;this.warning='历史保存失败；当前记录尚在本页面，请立即导出备份，避免关闭后丢失。';this.writeOutbox();this.onchange('storage');}
      });return this.jobs;
    }
    async merge(rawEvents){
      if(!Array.isArray(rawEvents))throw Error('备份历史应为数组');
      const clean=rawEvents.map(sanitize),unique=new Map(this.events.map(e=>[e.id,e]));
      // Validate every row and detect ID collisions before making any changes.
      for(const e of clean){const old=unique.get(e.id);if(old&&JSON.stringify(old)!==JSON.stringify(e))throw Error('历史编号冲突，原记录保持不变');unique.set(e.id,e);}
      const existing=new Set(this.events.map(e=>e.id)),added=[...unique.values()].filter(e=>!existing.has(e.id));
      added.forEach(e=>{this.events.push(e);this.pending.set(e.id,e);});this.sort();this.writeOutbox();await this.flush();this.onchange('import');return added.length;
    }
    snapshots(){
      const state=Object.create(null),notesAt=Object.create(null),ratesAt=Object.create(null),
        attemptsAt=Object.create(null),baseline=Object.create(null),wrong=Object.create(null);
      for(const e of this.events){
        const s=state[e.qid] ||= {rating:'',note:'',due:0,reviewed:0,lastCorrect:null,wrongCount:0};
        if(e.type==='legacy'){
          const d=e.data;baseline[e.qid]=Math.max(baseline[e.qid]||0,d.wrongCount||0);
          if((notesAt[e.qid]??-1)<=e.at){s.note=d.note;notesAt[e.qid]=e.at;}
          if((ratesAt[e.qid]??-1)<=e.at){s.rating=d.rating;s.due=d.due;s.reviewed=d.reviewed;ratesAt[e.qid]=e.at;}
          if((attemptsAt[e.qid]??-1)<=e.at){s.lastCorrect=d.lastCorrect;attemptsAt[e.qid]=e.at;}
        }else if(e.type==='note'){s.note=e.data.text;notesAt[e.qid]=e.at;}
        else if(e.type==='rate'){s.rating=e.data.rating;s.due=e.data.due;s.reviewed=e.at;ratesAt[e.qid]=e.at;}
        else if(e.type==='attempt'){
          s.lastCorrect=e.data.correct;attemptsAt[e.qid]=e.at;
          if(!e.data.correct){wrong[e.qid]=(wrong[e.qid]||0)+1;s.rating='again';s.due=e.at;ratesAt[e.qid]=e.at;}
        }
      }
      // Wrong-answer counts are recomputed from immutable events, never incremented by imports.
      for(const [qid,s] of Object.entries(state)){
        s.wrongCount=(baseline[qid]||0)+(wrong[qid]||0);
      }
      return state;
    }
  }
  window.LearningHistory=LearningHistory;
})();
