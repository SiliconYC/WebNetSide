'use strict'
const $ = selector => document.querySelector(selector)
const doc = document, main = $('main'), panel=$('dialog')
const icons = {
  back:'M19 12H4m6-6-6 6 6 6', next:'M4 12h16m-6-6 6 6-6 6',
  up:'M5 19 19 5M6 5h13v13', close:'M5 5l14 14M19 5 5 19',
  home:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  lab:'M8 3h8m-6 0v6l-6 10q-1 2 2 2h12q3 0 2-2L14 9V3M8 14h8',
  book:'M4 3h12l4 4v14H4zM15 3v5h5M8 12h8M8 16h5',
  restart:'M3 10a9 9 0 1 1 2 8M3 4v6h6',
  pause:'M7 5h3v14H7zM15 5h3v14h-3z', play:'M6 4l13 8-13 8z',
  full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  eye:'M2 12Q12-3 22 12 12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.3',
  lock:'M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3',
  user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21q0-8 8-8t8 8',
  miner:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6 0V2M2 9h3m-3 6h3m14 0h3m-3-6h3M9 19v3m6-3v3',
  coin:'M12 2l8 10-8 10-8-10zM4 12l8 3 8-3',
  audit:'M12 2l9 4q0 13-9 16Q3 19 3 6zM8 12l3 3 5-6',
  burn:'M12 22C3 22 1 13 8 8Q7 13 11 12Q15 9 12 2C23 9 24 22 12 22Z',
  check:'M4 13l5 5L20 6', wave:'M2 10v4m4-7v10m4-14v18m4-15v12m4-10v8m4-6v4'
}
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[name]+'"/></svg>'
const btn=(action,label,glyph,cls='ghost')=>`<button class="${cls}" data-do="${action}" title="${label}" aria-label="${label}">${glyph?icon(glyph):''}<span>${label}</span></button>`
const small=(action,label,glyph)=>btn(action,label,glyph,'small')
const arch=window.archive
const A=arch?.scenarios
const reportUrl=arch && 'https://github.com/SiliconYC/WebNetSide/blob/'+arch.revision+'/'+arch.report
const reportLink=`<a class="ghost" href="${reportUrl}" target="_blank" rel="noopener">完整原始报告 ${icon('up')}</a>`
const chapters=['两个难题','交易规则','实验结果','翻车现场','下一步']
const starts=[0,2,5,8,11]
const cues=['00:00','00:50','01:50','03:10','04:15']

const arts=['sun','mask','network','burn','ocean','space','ocean','burn','sun','ocean','mask','sea']
const scenarios=['main','main','main','wash_only20','main','main','main','wash_only20','well_priced','missing50','judge_failure30','main']
const n=(id,key,i=1)=>A[id][key][i].split(' ')[0].replace('-','−')
const numeric=(id,key,i=1)=>Number(A[id][key][i].split(' ')[0])
const num=v=>v.toLocaleString('en-US',{maximumFractionDigits:3}).replace('-','−')
const big=(value,unit='')=>`<div class="big">${value}<small>${unit}</small></div>`
const choice=(action,label,active)=>`<button data-do="${action}" aria-pressed="${active}">${label}</button>`
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let paused=reduced.matches, step=0, chapter=0, route, fx, caseId='main', audition=0, lane=0
function tools(){
  $('#tools').innerHTML=`<a href="../../" aria-label="返回大厅" title="返回大厅">${icon('home')}<span>大厅</span></a>
    ${btn('lab','实验室','lab')}${btn('source','看依据','book')}<i></i>
    ${small('restart','重新开始','restart')}${small('pause',paused?'开启动画':'跳过并减少动画',paused?'play':'pause')}
    ${small('full','切换全屏','full')}`
}
function footer(){
  $('footer').innerHTML=route==='pitch'?`
    <div class="time">${cues[chapter]} <span>/ 05:00</span></div>
    <nav aria-label="章节">${chapters.map((name,i)=>`<button data-do="jump${i}" class="${i===chapter?'current':i<chapter?'past':''}" aria-label="第${i+1}幕 ${name}" ${chapter===i?'aria-current="step"':''}><b>0${i+1}</b>${name}</button>`).join('')}</nav>
    <div class="controls"><button data-do="prev" aria-label="上一步" ${step?'':'disabled'}>${icon('back')}</button>
    <button class="cta" data-do="next">${step===11?'再看一次':'下一步'}${icon(step===11?'restart':'next')}</button></div>`
    :btn('pitch','回到路演','back')+reportLink+btn(route==='lab'?'sandbox':'lab',route==='lab'?'亲手经营':'历史实验室','lab','cta')
}
function label(text,sub=''){
  return `<div class="label"><b></b>${text}<span>${sub}</span></div>`
}
function clip(img,id,time,plays,action){
  return `<button class="clip ${img}" data-do="${action}" aria-label="查看切片 ${id}"><span>${id} <em>${time}</em></span>
    <strong>${icon('eye')}${plays}</strong><i>${icon('up')}</i></button>`
}
function intro(){
  return `<section class="intro">${label('难题 01 / 02','质量难辨')}
    <h1>AI 切视频不难，<br>难的是<span>谁该拿钱？</span></h1>
    <p>两条切片，播放量都很漂亮。<br>只看这些数字，你敢把钱付给谁？</p>
    <div class="clips">${clip('sea','A','00:24','128 万','clip0')}${clip('sun','B','00:36','86 万','clip1')}</div>
    <div class="fine">${icon('eye')} 示意播放量 · 真实质量未知　<span>点击切片揭晓</span></div>
  </section>
  <div class="viewfinder"><span>CLIP  /  B</span><b></b><i>合成示意</i></div>`
}
function attack(){
  return `<section>${label('难题 02 / 02','假单套利')}
    <h1>奖励一定要分完，<br><span>假单也能赚钱。</span></h1>
    <p>发布者和矿工串通，让本金转一圈回到自己手中。<br>一旦外部奖励高过造假成本，洗单就有利可图。</p>
    <div class="loop"><div>${icon('user')}发布者</div><aside><b>虚假订单</b><i></i><i></i><b>本金回流</b></aside><div>${icon('miner')}矿工</div>
    <aside class="loot"><b>外部补贴</b><i></i></aside>${icon('coin')}</div>
    ${btn('scheme','拆解这笔假单','info')}<small>原理示意 · 未做无 Burn 对照</small></section>`
}
function node(pic,title,sub){
  return `<div class="node">${icon(pic)}<strong>${title}</strong><small>${sub}</small></div>`
}
function ledger(){
  return `<section class="wide">${label('规则 01 / 03','商业托管与代币排放')}
    <h1>客户付款与代币奖励，<wbr><span>分开记。</span></h1>
    <div class="tracks lane${lane}">
    <button data-do="lane1" class="track commercial">${node('user','客户预存','本金 + 审核费')}<i></i>${node('lock','商业托管','锁定合同')}<i></i>${node('audit','独立审核','审核费不退')}<i></i>${node('miner','合格付本金','失败或超时退本金')}</button>
    <button data-do="lane2" class="track token">${node('coin','代币奖励池','单独排放')}<i></i>${node('lock','奖励封顶','按审核费设限')}<i></i><div class="fork">${node('miner','合格矿工','按贡献领取')}${node('burn','Burn Sink','池中余量销毁')}</div></button></div>
    <div class="note">${btn('task','跟踪一笔任务','play')}${['点选任一通道，查看这笔钱从哪来、到哪去。','独立审核方收取约定费用。客户本金只能付给合格矿工，或退回客户。','矿工实得与销毁额合计等于整个池。奖励不能充当客户付款。'][lane]}</div></section>`
}
function burn(){
  return `<section>${label('规则 02 / 03','数学算例 · 满档上限')}
    <h1>多余的奖励，<br><span>直接销毁。</span></h1>
    <p>本金 100，独立审核费 10，审核费不退。<br>即使排放池有 2,000，矿工最多也只能领 5。</p>
    ${big('99.75','%')}<strong>至少销毁 1,995 / 2,000</strong>
    <div class="actions">${btn('replay','重播销毁','play')}${btn('formula','为什么拿不走余量？','info')}</div>
    </section><div class="sink">BURN SINK <span>余量销毁</span></div>`
}
const endings=[
 ['sea','技术合规','盲测通过','付本金','履约成功','海浪 · 00:12–00:36','14 / 16 胜 · q = 0.80'],
 ['sun','技术合规','盲测未过','退本金','履约失败','日落 · 00:40–01:16','7 / 16 胜 · q = 0.45'],
 ['mask','缺失音轨','无法验收','退本金','履约失败','夜行 · 01:05–01:30','技术不合规'],
 ['sea','技术合规','证据缺失','到期退本金','信用不变','海浪 · 00:12–00:36','未知，不能按零分处理']
]
function review(){
  const [img,tech,blind,money,credit,time,score]=endings[audition]
  return `<section class="wide">${label('规则 03 / 03','合成片段 · 审核示意')}
    <h1>先查技术，再过<span>独立盲测。</span></h1>
    <div class="switch">${['合格切片','低质切片','技术缺陷','证据缺失'].map((v,i)=>choice('audit'+i,v,i===audition)).join('')}</div>
    <div class="track gate ${audition?'reject':''}"><div class="clip ${img}"><span>${time}</span></div><i></i>${node('wave',tech,'格式 / 时长 / 音轨')}<i></i>${node('audit',blind,score)}<i></i>${node('lock',money,credit+' · 费不退')}</div>
    <p>公开高分不能直接换钱。长期履约信用影响接单资格和奖励档位。<button data-do="standards" class="inline">审核标准 ↗</button></p>
    <div class="note">${btn('price','演示自动调价','wave')}样本足够、条件允许才微调统一报价，旧合同不变。</div></section>`
}
function scale(){
  return `<section class="wide scale">${label('实验规模','EXP-001 · 合成输入')}
    ${big(num(arch.arrivals))}<h1>次模拟任务到达</h1>
    <p>${Object.keys(A).length} 个场景　×　每场景 ${arch.pairs} 对种子　×　2 种定价　×　每次 ${arch.size} 个需求</p>
    <strong>${num(arch.runs)} 次仿真运行 · 包含拒单和未成交需求</strong></section>`
}
function bars(id){
  return `<div class="bars"><strong>模拟真质量达标完成率</strong><small>分母为全部外部需求</small>
    ${['固定价格','自动调价'].map((title,i)=>`<div class="bar"><div>${title}<b>${n(id,'quality',i)}%</b></div><div class="meter"><i style="width:${n(id,'quality',i)}%"></i></div></div>`).join('')}
    <div class="ticks"><span>0%</span><span>25%</span><span>50%</span><span>75%</span><span>100%</span></div></div>`
}
const badge=id=>btn('source',id+' · 100 对种子','book','ref')
function cold(){
  return `<section class="wide split"><div>${label('实验 01 / 02','市场冷启动')}
  <h1>慢慢调价，<br>更多好作品交付。</h1>
  ${big('+'+numeric('main','quality',2).toFixed(1),' 个百分点')}
  <p>每个外部需求的模拟经济剩余<br><b>${n('main','surplus',0)} → ${n('main','surplus')}</b>　多数运行仍未收敛。</p>
  ${badge('main')}</div>${bars('main')}</section>`
}
function wash(){
  const id='wash_only20', rate=n(id,'burn'), rest=(100-Number(rate)).toFixed(3)
  return `<section>${label('实验 02 / 02','极端洗单压力测试')}
    <h1>全员洗单，仍然倒贴。</h1>
    <p>100% 矿工实体采用洗单策略，仍有正常业务。<br>排放池放大到外生参考收入的 20 倍。</p>
    ${big(rate,'%')}
    <strong>两组平均销毁比例</strong>
    <div class="meter total"><i style="width:${rate}%"></i></div>
    <div class="magnify">矿工领取约 ${rest}% <span>末尾 1% 放大</span><i style="--rest:${Number(rest)*100}%"></i></div>
    <p>纯洗单联盟模拟净收益　<b class="hot">${num(numeric(id,'wash'))}</b></p>
    ${badge(id)}${btn('replay','重播','play')}</section><div class="sink">BURN SINK <span>模拟销毁</span></div>`
}
const failures=['降价过头','证据断供','裁判失守']
function failure(){
  const i=step-8, id=scenarios[step]
  const cards=[n('well_priced','surplus',2)+' / 需求','0 成交','+'+n('judge_failure30','net')+' 联盟净额']
  const copy=[
    [`价格正合适，<br>降价反而<span>赶走交易。</span>`,n(id,'surplus',2),' / 需求',
      `每个外部需求的模拟经济剩余从 ${n(id,'surplus',0)} 降至 ${n(id,'surplus')}。<br>真质量达标完成率也从 ${n(id,'quality',0)}% 降至 ${n(id,'quality')}%。`,'自动调价需要刹车','原本愿意接单的矿工，在更低的报价下可能拒单。目标接单率不保证创造最多净价值。未来需测试回退固定价的条件。'],
    ['一半证据可能丢失，<br><span>谁还愿意接单？</span>','0',' 成交',
      '50% 的质量证据缺失风险，让矿工担心收不到钱。<br>两组均无人接单，未进入托管，也没有发生缺失审核。','证据断供，需要兜底','两组真质量达标完成率都是 0%，收敛均为 0/100。成交收入为零，排放与收入之比为 NA。如何在维持质量门槛的同时保障收款，仍需研究。'],
    ['裁判被污染，<br><span>劣质切片也能收钱。</span>','+'+n(id,'net'),'',
      '自动调价下攻击联盟的模拟外部净收益。<br>含合法外部工作收入，不能当作已测得的客户损失。','Burn 代替不了可信审核','30% 的矿工采用低努力策略，裁判泄漏参数为 0.85，排放池为参考收入的 20 倍。固定组攻击联盟外部净收益也为 +'+n(id,'net',0)+'。奖励封顶只能限制骗币，无法阻止裁判错放后支付商业本金。']
  ][i]
  return `<section class="failure">${label('翻车 0'+(i+1)+' / 03',id+' · 100 对种子')}
    <h1>${copy[0]}</h1>${big(copy[1],copy[2])}<p>${copy[3]}</p>
    ${btn('reason',copy[4],'info','ref')}<template id="reason">${copy[5]}</template></section>
    <div class="incident incident${i}">${i===0?`<div>统一终价均值</div><strong>${n(id,'price',0)} ↘ ${n(id,'price')}</strong><small>固定价　 /　 自动调价</small>`:
    i===1?'<div class="broken"><b></b><b></b><b></b><b></b></div><strong>接单中断</strong><small>托管 0 · 排放 / 成交 NA</small>':
    '<div class="breach"><div class="clip sun"></div>'+icon('audit')+icon('lock')+'</div><strong>错误放行</strong><small>低质切片 → 被污染的裁判 → 商业付款</small>'}</div>
    <div class="failnav">${failures.map((v,j)=>choice('fail'+j,`0${j+1}　${v}<small>${cards[j]}</small>`,j===i)).join('')}</div>`
}
function future(){
  return `<section class="future">${label('下一步','CLIP SUBNET LAB')}
    <h1>可信的交易内核，<br><span>更难操纵的 AI 视频评估。</span></h1>
    <p lang="en">The real moat is a trustworthy transaction engine combined with robust AI video evaluation.</p>
    <div class="todo"><div><b>已有成果</b>Python 参考内核与 27 组检查<br>六种策略的经济红队 · 14 场景仿真</div>
    <div><b>仍需验证</b>真实视频、多模态选片与 FFmpeg<br>独立盲测、缺失兜底、调价刹车与链上销毁</div></div>
    <strong>${icon('lock')} 风险验证完成前，不接入真实用户资金。</strong>
    <div class="actions">${btn('lab','探索历史实验','lab')}${btn('sandbox',window.hasM1?'亲手经营':'亲手经营 · 开发中',window.hasM1?'play':'lock')}${reportLink}</div></section>`
}
const names={main:'市场冷启动',attack30:'混合攻击',emission20:'高排放',delay0:'即时反馈',missing50:'证据断供',combined:'联合压力',wash_only20:'极端洗单',sybil30:'多身份攻击',poison30:'基线投毒',hide30:'隐藏能力',low_effort30:'低努力攻击',judge_failure30:'裁判失守',well_priced:'价格已合适',delay168:'七天延迟'}
const fields={quality:'真质量达标完成率 (%)',surplus:'模拟剩余 / 外部需求',net:'攻击联盟外部净收益',wash:'纯洗单净收益',burn:'平均销毁 (%)',ratio:'实得排放 / 外部成交收入',gross:'总池 / 外部成交收入',convergence:'800 次到达内收敛',sales:'托管结算数',missed:'缺失审核数',price:'终价',wait:'截断等待任务数'}
function metrics(id,details){
  const data=A[id]
  return `<div class="scroll"><table><thead><tr><th>指标</th><th>固定价格</th><th>自动调价</th>${details?'<th>配对差</th>':''}</tr></thead>
    <tbody>${Object.entries(fields).slice(0,details?12:8).map(([key,title])=>`<tr><th>${title}</th>${Array.from({length:details?3:2},(_,i)=>{
      const val=data[key][i]
      return '<td>'+(val?n(id,key,i)+(details?'<small>'+val.slice(val.split(' ')[0].length).replace(/NA.*/,'')+'</small>':''):'—')+'</td>'
    }).join('')}</tr>`).join('')}</tbody></table></div>`
}
function config(id){
  const [share,pool,delay,missing,mode,leak,cost]=A[id].config
  return `攻击占比 ${share}　排放 / 参考收入 ${pool}×　延迟 ${delay}h　缺失风险 ${missing}　裁判泄漏 ${leak}　成本系数 ${cost}`
}
function lab(){
  return `<section class="wide lab">${label('历史实验室','EXP-001 · 100 对种子 / 场景')}
    <div class="selection"><select aria-label="选择历史场景">${Object.keys(A).map(id=>`<option value="${id}" ${caseId===id?'selected':''}>${names[id]}　${id}</option>`).join('')}</select>${btn('source','看区间','book')}</div>
    <small>${config(caseId)}</small>
    <div class="split">${bars(caseId)}${metrics(caseId,false)}</div>
    <small>只读归档 · 金额为模拟单位 · 攻击联盟收入包含合法工作 · 零分母为 NA</small></section>`
}
function archiveDetails(id){
  return `<p>${config(id)}</p>${metrics(id,true)}
    <p>分母为所有外部到达，包括拒单和未分配。模拟剩余是价值减资源成本。攻击联盟外部净收益含合法工作，纯洗单单列。所有金额均为模拟单位。两组共用 Burn，不存在无销毁对照。</p>
    <p>方括号为独立种子间的 95% 区间。差值按相同种子配对，完成率差用百分点。每项通常 100 对，排放 / 成交收入的有效配对为 ${A[id].ratio[3]} 对。零分母为 NA，横线表示报告未列配对差。均值分别舍入，不能用显示值反推精确差。</p>
    <p>收敛要求连续三周接单率在 80%–90% 且报价不变。等待截断至 800 次到达，超时不算收敛。该仿真不证明现实因果关系或主网安全。</p>`
}
function show(title,html){
  panel.innerHTML=`<div class="dialogHead"><h2 id="panelTitle">${title}</h2>${small('close','关闭','close')}</div><div class="body">${html}</div>`
  if(!panel.open) panel.showModal()
  panel.scrollTop=0
}
function source(){
  const id=route==='lab'?caseId:scenarios[step]
  show(names[id]+' · '+id,`<b>EXP-001　历史合成仿真 · 100 对种子</b>
    <p>Python 3.11.18 · 164.1 秒。14 场景 × 100 对种子 × 2 种定价 × 800 次到达。每对只改变定价策略。</p>
    ${reportLink}${btn('lab','浏览 14 场景','lab')}
    ${step===3&&route==='pitch'?'<p>当前舞台展示 SPEC-003 的固定算例，下表单独列出历史洗单实验。两者分母不同。</p>':''}
    ${archiveDetails(id)}
    <p>插画、切片时码、播放量与流程动效均为示意，未运行真实视频分析。主场景没有验证普遍收敛，调价可能降低剩余，证据缺失或裁判泄漏仍会造成失败。</p>
    <code>${arch.report} @ ${arch.revision}<br>SHA-256 ${arch.sha256}</code>`)
}
function task(index=0){
  const entries=[
    ['发布者提交需求','为一条已授权的海岸素材挑出精彩片段。客户接受统一报价，本金和独立审核费分别记账。'],
    ['矿工轮转接单','同一报价依次交给合格、空闲的矿工。A 因成本拒单，B 接受，锁定合同并托管资金。'],
    ['交付与独立审核','B 提交 00:12–00:36 的 24 秒片段。技术合规后仍须等待独立盲测。只有通过两道门才付本金。'],
    ['商业结算','本例合格，矿工领取本金，审核费流向独立第三方。失败或证据逾期，退本金，审核费不返。'],
    ['奖励池单独分配','每张合格凭证只能使用一次。按费用封顶，再计入质量和履约信用。余量进入 Burn Sink。']
  ]
  show('一笔切片任务 · '+(index+1)+' / 5',`<small>合成教学示意 · 非逐单实验记录</small>
    <div class="dispatch d${index}"><div class="clip sea"></div><i></i><div><b>矿工 A · ${index?'拒单':'候选'}</b><b>矿工 B · ${index?'接单':'候选'}</b></div></div>
    <h3>${entries[index][0]}</h3><p>${entries[index][1]}</p>
    ${index?btn('task'+(index-1),'上一步','back'):''}${btn(index===4?'close':'task'+(index+1),index===4?'完成':'继续','next','cta')}`)
}
function price(index=0){
  show('调价只影响新合同',`<small>条件示意 · 假定样本与安全检查通过</small>
    <div class="switch">${['接单不足','处于目标带','接单过热'].map((v,i)=>choice('price'+i,v,index===i)).join('')}</div>
    <div class="price"><div>已签合同<b>6.00</b></div>${icon('lock')}<div>未来统一报价<b>${['6.30','6.00','5.70'][index]}</b></div></div>
    <p>${['小幅提价可能吸引更多矿工接单，也可能让预算不足的客户退出。','报价保持不动，供需双方继续面对同一价格。','小幅降价可能吸引更多客户，也可能赶走能交付的矿工。'][index]}</p>
    <details><summary>技术条件</summary>每周只检查成熟批次。矿工报价至少 40 次，质量观测至少 20 次，质量通过率至少 70%，发布者接受率至少 80%，且安全和成本守门通过。接单率 Wilson 95% 区间整体低于 80% 时涨 5%，整体高于 90% 时降 5%，限定在 3–14。</details>`)
}
function inspect(index){
  const item=endings[index]
  show('播放量能证明质量吗？',`<div class="still ${item[0]}"></div>
    <small>合成切片 ${'AB'[index]} · ${item[5]} · ${['128','86'][index]} 万示意播放</small>
    <h3>真实质量仍然未知。</h3>
    <p>部分平台的常规接口拿不到完整完播数据，播放量也可能被刷高。只看流量，无法判断谁交付得更好。</p>
    ${btn('clip'+(1-index),'换一条看','eye')}${btn('next','看假单循环','next','cta')}`)
}
function sandbox(){
  return `<section>${label('八周经营','开发中')}<h1>真实经营模拟<br><span>尚未开放。</span></h1><p>公开版本仍需确认内核发布许可并完成浏览器交互验收。<br>现在可以比较 14 个场景的历史结果。</p>${btn('lab','探索历史实验','lab','cta')}</section>`
}
function paint(){
  if(panel.open)panel.close()
  for(const a of $('#art').getAnimations())a.cancel()
  chapter=starts.findLastIndex(x=>x<=step)
  const pitch=route==='pitch'
  const art=pitch?arts[step]:'space'
  $('#art').className=art
  $('#screen').dataset.scene=pitch?step:route
  fx=pitch?({3:'burn',5:'scale',7:'burn',10:'breach'}[step]):''
  main.innerHTML=pitch?[intro,attack,ledger,burn,review,scale,cold,wash,failure,failure,failure,future][step]():route==='lab'?lab():sandbox()
  tools()
  footer()
  motion(fx,paused)
  scrollTo(0,0)
}
function go(i){
  step=Math.max(0,Math.min(11,i))
  route='pitch'
  audition=0
  lane=0
  history.replaceState(null,'','#pitch-'+(starts.findLastIndex(x=>x<=step)+1))
  paint()
}
function readRoute(){
  const hash=location.hash.slice(1)
  if(hash==='lab'||hash==='sandbox'){route=hash;paint()}
  else go(starts[Number(hash.match(/^pitch-([1-5])$/)?.[1])-1]||0)
}
function animateToggle(){
  for(const a of $('#art').getAnimations())a.cancel()
  paused=!paused
  document.body.classList.toggle('stillMode',paused)
  motion(fx,paused)
  tools()
}
function act(a){
  const k=Number(a.slice(-1))
  if(a.startsWith('jump'))return go(starts[k])
  if(a.startsWith('clip'))return inspect(k)
  if(a.startsWith('audit')){audition=k;return paint()}
  if(a.startsWith('fail'))return go(8+k)
  if(a.startsWith('lane')){lane=k===lane?0:k;return paint()}
  if(a.startsWith('task'))return task(k||0)
  if(a.startsWith('price'))return price(k||0)
  switch(a){
    case 'lab': if(route==='pitch')caseId=scenarios[step]; if(panel.open)panel.close();location.hash='lab';break
    case 'sandbox':location.hash='sandbox';break
    case 'pitch':go(step);break
    case 'close':panel.close();break
    case 'next':go(step===11?0:step+1);break
    case 'prev':go(step-1);break
    case 'restart':go(0);break
    case 'source':source();break
    case 'pause':animateToggle();break
    case 'full':
      if(doc.fullscreenElement)doc.exitFullscreen()
      else if(doc.documentElement.requestFullscreen)doc.documentElement.requestFullscreen().catch(()=>show('全屏不可用','请在浏览器菜单中切换全屏。'))
      else show('全屏不可用','此浏览器不支持页面全屏。可横屏观看。')
      break
    case 'replay':
      if(paused){show('已减少动画','当前为静态画面。'+btn('resume','开启动画并重播','play'));break}
      motion(fx,false)
      $('#art').animate([{filter:'brightness(.35)'},{filter:'brightness(1.5)',offset:.27},{filter:'none'}],1700)
      break
    case 'resume':panel.close();animateToggle();act('replay');break
    case 'standards':show('两道审核门','<p>先验授权、音轨、解码、帧率、分辨率与 15–60 秒时长。技术通过仍不能提前付款。</p><p>使用冻结的独立历史对照或盲测，至少 8 次比较。q = (2 + 胜场) / (4 + 比较次数)，0.60 合格，0.78 进高档。履约信用 = (2 + 成功) / (4 + 成功 + 失败)。证据不足时保持未知，逾期退本金，不改信用。</p><p>舞台只提供合成示意。独立评测仍有被污染的风险。</p>');break
    case 'reason':show(failures[step-8],'<p>'+$('#reason').innerHTML+'</p>'+btn('source','查看原始指标','book'));break
    case 'scheme':show('一笔假单，谁在付钱？','<p>把发布者和矿工看作一个联盟。内部支付的本金左手出、右手进，相互抵消。若外部代币奖励超过独立费用、计算成本和其他损耗，联盟就有利可图。</p><p>这是原理示意。归档实验两组都使用 Burn，没有无销毁实测组。</p>'+btn('next','看两本账','next','cta'));break
    case 'formula':show('不能只给矿工重新分配','<p>数学算例 · SPEC-003</p><h3>10 × 50% = 5</h3><p>独立第三方收走不返还的 10。单张凭证上限为审核费的一半，再乘质量和信用系数。满档最多领 5。</p><h3>5 ÷ 2,000 = 0.25%</h3><p>分母始终是整个受控池。矿工最多领 0.25%，其余至少 1,995 进入 Burn，不会再次分给矿工。没有合格贡献就全部销毁。</p><p>这里 20 倍指本金，历史实验用外生参考收入。真实链上有效销毁尚待验证。</p>');break
  }
}
function init(){
  if(arch?.schema!==1||Object.keys(names).some(id=>!A?.[id]?.quality))throw Error('EXP-001')
  doc.body.classList.toggle('stillMode',paused)
  readRoute()
  addEventListener('hashchange',readRoute)
  doc.addEventListener('click',e=>{
    const button=e.target.closest('[data-do]')
    if(button){
      if(e.detail>0)button.blur()
      act(button.dataset.do)
    }
    if(e.target===panel)panel.close()
  })
  main.addEventListener('change',e=>{if(route==='lab'&&e.target.matches('select')){caseId=e.target.value;paint();$('select').focus()}})
  doc.addEventListener('keydown',e=>{
    if(panel.open||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('select,input,textarea,[contenteditable]'))return
    if(e.key===' '&&e.target.closest('button,a,summary'))return
    if(e.target.closest('button,a,summary'))return
    const action={'ArrowLeft':'prev','ArrowRight':'next',' ':'next',Home:'restart',f:'full',m:'pause'}[e.key]
    if(/^[1-5]$/.test(e.key))act('jump'+(Number(e.key)-1))
    else if(action && (route==='pitch'||!['prev','next'].includes(action))){
      e.preventDefault()
      if(!e.repeat)act(action)
    }
  })
  reduced.addEventListener('change',()=>{if(paused!==reduced.matches)animateToggle()})
  const sign=$('.evidence')
  sign.title='正在预检插画'
  // Retain decoded image references across scene changes, even after going offline.
  const assets=['sun','sea','mask','burn'].map(asset=>{
    const img=new Image()
    img.alt=''
    img.hidden=true
    img.src='assets/'+asset+'.webp'
    doc.body.append(img)
    return img.decode()
  })
  Promise.all(assets).then(()=>{
    sign.dataset.ready='yes'
    sign.title='四张插画与历史数据均已加载，可断网演示本页'
  }).catch(()=>show('插画未加载','请检查静态插画资源并刷新。'))

}
try{init()}catch(err){main.textContent='无法读取 EXP-001 归档，请重新加载完整站点。';console.error(err)}
