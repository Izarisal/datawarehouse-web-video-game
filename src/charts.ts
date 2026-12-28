type Game = readonly [year:number, genre:string, platform:string, publisher:string, hundredths:number]
declare const records: readonly Game[]
type Dim = 0|1|2|3
type Metric = 'sales'|'games'
type Summary = {label:string, sales:number, games:number}
const dimensions = ['Tahun','Genre','Platform','Penerbit'] as const
const metrics = ['sales','games'] as const
const title = {sales:'Total penjualan', games:'Jumlah game'}
const unit = {sales:'juta unit',games:'game'}
const fmt = new Intl.NumberFormat('id-ID')
const decimal = new Intl.NumberFormat('id-ID',{minimumFractionDigits:2, maximumFractionDigits:2})
const format = (value:number, m:Metric)=>m==='sales'?decimal.format(value/100):fmt.format(value)
const el = (s:string)=>document.querySelector<HTMLElement>(s)!
const all = (s:string)=>Array.from(document.querySelectorAll<HTMLElement>(s))
const escapeText = (s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
function aggregate(dim:Dim) {
  const groups = new Map<string, Summary>()
  for (const row of records) {
    const label=String(row[dim])
    const item=groups.get(label) ?? {label,sales:0,games:0}
    item.sales+=row[4]
    item.games++
    groups.set(label,item)
  }
  return [...groups.values()]
}
const grouped=dimensions.map((_,i)=>aggregate(i as Dim))
const years=grouped[0].sort((a,b)=>Number(a.label)-Number(b.label))
const ranked=(d:Dim,m:Metric)=>[...grouped[d]].sort((a,b)=>b[m]-a[m])
const total=years.reduce((sum,r)=>sum+r.sales,0)
const peak=(m:Metric)=>ranked(0,m)[0]
function stats(){
  const genre=ranked(1,'sales')[0], platform=ranked(2,'sales')[0]
  const key=[
    [title.sales,format(total,'sales'),'juta unit'],
    [title.games,format(records.length,'games'),'catatan game'],
    ['Genre terlaris',genre.label,format(genre.sales,'sales')+' juta unit'],
    ['Platform terlaris',platform.label,format(platform.sales,'sales')+' juta unit']
  ]
  el('.stats').innerHTML=key.map(([label,value,caption],i)=>`
    <div class="stat ${metrics[i]||''}">
      <dt>${label}</dt><dd><strong>${value}</strong> <small>${caption}</small></dd>
    </div>`).join('')
}
function description(r:Summary){
  return escapeText(r.label)+' · '+format(r.sales,'sales')+' juta unit · '+format(r.games,'games')+' game'
}
function mark(r:Summary){
  return `tabindex="0" role="img" aria-label="${description(r)}" data-tip="${description(r)}"`
}
function trend(m:Metric){
  const max=m==='sales'?80000:1600
  const points=years.map((r,i)=>[100*i/(years.length-1),100-r[m]*100/max])
  const line=points.map(([x,y])=>x+','+y).join(' ')
  const ticks=[4,3,2,1,0].map(i=>`<div class="gridline" style="top:${100-i*25}%"><span>${fmt.format(i*(m==='sales'?200:400))}</span></div>`).join('')
  const best=peak(m)
  return `<article class="trend ${m}">
    <h3>${title[m]} <small>${m==='sales'?'Juta unit':'Catatan game'}</small></h3>
    <div class="plot">${ticks}
      <svg preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
        <polygon fill="currentColor" fill-opacity=".07" points="0,100 ${line} 100,100"/>
        <polyline points="${line}" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" vector-effect="non-scaling-stroke" pathLength="1"/>
      </svg>
      ${points.map(([x,y],i)=>`<div class="point ${years[i]===best?'peak':''}" ${mark(years[i])} style="left:${x}%;--y:${y}%">
        <i></i>${years[i]===best?`<b>${format(best[m],m)}</b>`:''}
        ${i%5===0?`<span>${years[i].label}</span>`:''}</div>`).join('')}
    </div>
  </article>`
}
function bars(d:Dim,m:Metric){
  const rows=ranked(d,m).slice(0,d===1?12:10)
  return `<article class="chart ${m}"><h3>${title[m]} per ${dimensions[d].toLowerCase()}</h3>
    <small>${d===1?'Semua genre':'10 teratas'} · ${m==='sales'?'Juta unit':'Catatan game'}</small>
    ${rows.map(r=>`<div class="bar" ${mark(r)}><span>${escapeText(r.label)}</span>
      <div><i style="width:${100*r[m]/rows[0][m]}%"></i></div><b>${format(r[m],m)}</b></div>`).join('')}
  </article>`
}
function comparison(d:Dim){
  const rows=ranked(d,'sales').slice(0,d===1?12:10)
  const maxima={sales:rows[0].sales,games:ranked(d,'games')[0].games}
  el('#scale').textContent=(d===1?'Semua genre':'10 '+dimensions[d].toLowerCase()+' terlaris')+
    ' diurutkan berdasarkan penjualan. Panjang batang mengikuti nilai tertinggi tiap ukuran.'
  el('#both').innerHTML=rows.map(r=>`<div class="duo" ${mark(r)}>
    <span>${escapeText(r.label)}</span>
    ${metrics.map(m=>`<div class="${m}"><i style="width:${100*r[m]/maxima[m]}%"></i></div><b class="${m}">${format(r[m],m)}</b>`).join('')}
  </div>`).join('')
}
function toggle(id:string, change:(i:number)=>void){
  const buttons=all(id+' button')
  buttons.forEach((b,i)=>b.onclick=()=>{
    if(b.getAttribute('aria-pressed')==='true')return
    buttons.forEach(a=>a.setAttribute('aria-pressed',String(a===b)))
    change(i)
  })
}
function createCharts(){
  stats()
  coverArt()
  el('#annual').innerHTML=metrics.map(trend).join('')
  el('#annualTable').innerHTML=`<table><caption>21 tahun rilis, 1995–2015. Gulir tabel untuk melihat semua tahun.</caption><thead><tr><th>Tahun</th><th>Penjualan (juta unit)</th><th>Jumlah game</th></tr></thead><tbody>${years.map(r=>`<tr><td>${r.label}</td><td>${format(r.sales,'sales')}</td><td>${format(r.games,'games')}</td></tr>`).join('')}</tbody></table>`
  toggle('#display',i=>{
    el('#annual').hidden=!!i
    el('#annualTable').hidden=!i
  })
  el('#ranks').innerHTML=([1,2,3] as const).map(d=>metrics.map(m=>bars(d,m)).join('')).join('')
  const findings=[
    'Action memimpin kedua peringkat dengan penjualan 1.631,44 juta unit dan 3.048 catatan game.',
    'DS unggul empat game dengan 2.131 catatan, sedangkan PS2 mencatat 2.127. PS2 memimpin penjualan dengan 1.233,46 juta unit, diikuti X360 dengan 968,78 juta dan PS3 dengan 946,76 juta.',
    'Nintendo memimpin penjualan dengan 1.411,44 juta unit. Electronic Arts berada di urutan kedua dengan 1.080,43 juta unit dan memimpin jumlah game dengan 1.316 catatan.'
  ]
  function showRank(index:number){
    el('#finding').textContent=findings[index]
    all('.chart').forEach((chart,i)=>chart.hidden=Math.floor(i/2)!==index)
  }
  showRank(0)
  toggle('#ranking',showRank)
  comparison(1)
  toggle('#dimension',i=>comparison((i+1) as Dim))
}
function tooltips(){
  const tip=el('#tip')
  const hide=()=>tip.hidden=true
  let width=0,height=0
  function show(item:HTMLElement,x:number,y:number){
    const value=item.dataset.tip!
    if(tip.hidden||tip.textContent!==value){
      tip.textContent=value
      tip.hidden=false
      tip.className=item.closest('.games')?'games':'sales'
      width=tip.offsetWidth
      height=tip.offsetHeight
    }
    tip.style.left=Math.max(8,Math.min(innerWidth-width-8,x+14))+'px'
    tip.style.top=(y<height+90?y+18:y-height-14)+'px'
  }
  addEventListener('resize',hide)
  document.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse')return
    const item=(e.target as Element).closest<HTMLElement>('[data-tip]')
    if(item)show(item,e.clientX,e.clientY)
    else hide()
  })
  document.addEventListener('pointermove',e=>{
    const item=(e.target as Element).closest<HTMLElement>('[data-tip]')
    if(item) show(item,e.clientX,e.clientY)
    else hide()
  })
  document.addEventListener('focusin',e=>{
    const item=e.target as HTMLElement
    if(!item.dataset.tip)return hide()
    const rect=item.getBoundingClientRect()
    show(item,rect.left,rect.top)
  })
  document.addEventListener('focusout',hide)
  document.addEventListener('scroll',hide,{passive:true})
  document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
  document.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')hide()})
}
