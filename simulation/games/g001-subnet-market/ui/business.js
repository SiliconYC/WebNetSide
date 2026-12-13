window.hasM1=true
// Only included in the optional local build. The shared M1 worker owns every decision.
let worker, request, current, busy, timer, seq=0, failed=false
const cash=x=>x==null?'NA':x.toFixed(3)
const pct=x=>x==null?'NA':(100*x).toFixed(2)+'%'
const labels={ARRIVAL:'任务到达',OBSERVATION:'独立审核',REVIEW:'每周评审',DELIVERY:'交付切片',EPOCH:'分配排放'}
function send(command){
  if(busy)return
  busy=true
  timer=setTimeout(fail,30000)
  worker.postMessage({...command,seq:++seq})
  renderGame()
}
function fail(){
  clearTimeout(timer)
  failed=true
  busy=false
  worker?.terminate()
  renderGame()
}
function reset(){
  clearTimeout(timer)
  worker?.terminate()
  seq=0
  current=request=null
  failed=busy=false
  renderGame()
}
function renderGame(){
  if(route==='sandbox')main.innerHTML=sandbox()
}
function startGame(form){
  if(busy)return
  request={cmd:'create',id:form.market.value,price:Number(form.price.value),
    seed:Number(form.seed.value),policy:form.policy.value}
  worker=new Worker('worker.js')
  worker.onerror=fail
  worker.onmessage=e=>{
    clearTimeout(timer)
    if(e.data.error||e.data.seq!==seq)return fail()
    current=e.data.state
    busy=false
    renderGame()
  }
  send(request)
}
function ending(r){
  const compare=[['模拟剩余 / 外部需求','surplus_per_arrival'],['真质量达标完成率','honest_completion',pct],
    ['攻击联盟外部净收益','attacker_net'],['纯洗单净收益','wash_profit'],
    ['收敛时任务数','convergence_tasks',x=>x??'未收敛'],['实得排放 / 成交收入','subsidy_per_revenue'],
    ['平均销毁比例','burn_fraction',pct],['终价','final_price']]
  return `<h2>八周复盘 · 模拟真值</h2>
    <table><thead><tr><th>计价单位均为合成</th><th>同种子固定价</th><th>本局</th></tr></thead><tbody>
    ${compare.map(([title,key,format=cash])=>`<tr><th>${title}</th><td>${format(r.fixed[key])}</td><td>${format(r.played[key])}</td></tr>`).join('')}</tbody></table>
    <small>攻击联盟净额含合法收入。未收敛按 800 个到达截断，NA 表示零分母。单局无置信区间。</small>
    <div class="actions">${btn('saveResult','导出复盘','book')}${btn('newGame','重新开局','restart','cta')}</div>`
}
function operate(s){
  if(busy)return '<p>正在推进事件，等待内核返回…</p>'
  if(s.result)return ending(s.result)
  const q=s.pending, stats=q?.stats
  const controls=q?`<h2>第 ${q.week} 周 · 调价提议</h2>
    ${big(cash(s.price)+' → '+cash(q.candidate))}
    <p>成熟报价 ${stats.offers} 次，接单 ${stats.accepted_offers} 次。接单率区间 ${q.interval.map(pct).join(' – ')}，目标 80%–90%。</p>
    <small>合格 ${stats.quality_passed} / ${stats.quality_observed}，发布者接受 ${stats.publisher_accepts} / ${stats.publisher_offers}。成本和安全条件已通过，旧合同不变。</small>
    <div class="actions">${btn('accept','采纳新价','check','cta')}${btn('hold','暂缓一次','pause')}</div>`:
    `<h2>${s.arrived===800?'尾段清算':'第 '+Math.min(8,s.history.length+1)+' / 8 周'}</h2>
    ${big(s.arrived,' / 800')}
    <strong>外部需求到达 · ${labels[s.event]||'市场就绪'}</strong>
    <p>矿工接单 ${s.taken} / ${s.offers} 次报价<br>托管结算 ${s.reviewed} · 缺失审核 ${s.missing}</p>
    <div class="actions">${btn('week',s.arrived===800?'清算':'推进一周','next','cta')}${btn('day','一天')}${btn('event','单步')}${btn('end','快进')}</div>
    <small>人工模式会在有效提议处暂停。无提议时维持原价。</small>`
  return controls+`<div class="actions">${btn('abandon','放弃本局','restart')}</div>`
}
function sandbox(){
  if(failed)return `<section><h2>运行中断</h2><p>请检查本地 M1 与 Pyodide 文件。未生成终局。</p>${btn('newGame','重试','restart')}</section>`
  if(!current)return `<section class="wide game">${label('亲手经营','本地 M1 · 合成市场')}
    <h1>你能比固定价<span>做得更好吗？</span></h1>
    <p>经营八周，遇到调价建议时决定是否采纳。用同一批需求对照固定价。</p>
    ${busy?'<p>正在本地启动 Python 内核…</p>':`<form id="setup">
    <label>场景<select name="market">${Object.keys(A).map(id=>`<option value="${id}">${names[id]} · ${id}</option>`).join('')}</select></label>
    <label>随机种子<input name="seed" type="number" min="0" max="2147483647" required value="0"></label>
    <label>初始本金<select name="price"><option>6</option><option>4.5</option><option>8</option></select></label>
    <label>策略<select name="policy"><option value="REVIEW">人工审阅</option><option value="AUTO">自动调价</option><option value="FIXED">固定价格</option></select></label>
    <button type="submit" class="cta">开局 ${icon('next')}</button></form>`}</section>`
  const s=current
  return `<section class="wide game">${label(names[request.id],request.policy+' · SEED '+request.seed+' · 合成单局')}
    <div class="split"><div>${operate(s)}</div><aside><h3>统一报价　${cash(s.price)}　v${s.version}</h3>
    <div class="history">${s.history.map(row=>`<div><b>${row.price.toFixed(2)}</b><i style="height:${row.price/14*100}%"></i>W${row.week}</div>`).join('')}</div>
    <p class="commercial">商业账本 · 托管中 ${cash(s.escrow)}<br>付款 ${cash(s.paid)}　退款 ${cash(s.refunded)}　审核费 ${cash(s.fees)}</p>
    <p class="token">排放账本 · 总池 ${cash(s.pool)}<br>矿工领取 ${cash(s.earned)}　销毁 ${cash(s.burn)}</p></aside></div></section>`
}
doc.addEventListener('submit',e=>{
  if(e.target.id==='setup'){e.preventDefault();startGame(e.target)}
})
doc.addEventListener('click',e=>{
  const a=e.target.closest('[data-do]')?.dataset.do
  if(['week','event','day','end'].includes(a))send({cmd:'advance',unit:a.toUpperCase()})
  if(['accept','hold'].includes(a)&&current?.pending)send({cmd:'decide',proposal:current.pending.id,decision:a.toUpperCase()})
  if(a==='newGame'||a==='abandon'&&confirm('放弃当前经营局？'))reset()
  if(a==='saveResult'){
    const a=doc.createElement('a')
    a.href=URL.createObjectURL(new Blob([JSON.stringify(current.result,null,2)],{type:'application/json'}))
    a.download='G001-'+request.id+'-'+request.seed+'.json'
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),1000)
  }
})
addEventListener('beforeunload',e=>{
  if(request&&!current?.result&&!failed){e.preventDefault();e.returnValue=''}
})
renderGame()
