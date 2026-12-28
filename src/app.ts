function explorer(){
  const form=el('#filters')
  form.innerHTML=dimensions.map((label,i)=>{
    const values=grouped[i].map(g=>g.label).sort((a,b)=>a.localeCompare(b,'id'))
    return `<label>${label}<select name="${label}"><option value="">Semua ${label.toLowerCase()}</option>${values.map(v=>`<option>${escapeText(v)}</option>`).join('')}</select></label>`
  }).join('')
  const selects=Array.from(form.querySelectorAll('select'))
  const prev=el('#prev') as HTMLButtonElement, next=el('#next') as HTMLButtonElement
  const search=el('#search') as HTMLInputElement
  const headers=all('.explorer th')
  const size=10
  let order=-1, direction=1
  let results:Game[]=[], page=0
  function render(){
    const start=page*size, end=Math.min(start+size,results.length)
    el('.explorer tbody').innerHTML=results.slice(start,end).map(([year,genre,platform,publisher,sales])=>
      `<tr><td>${year}</td><td>${escapeText(genre)}</td><td>${escapeText(platform)}</td><td>${escapeText(publisher)}</td><td>1</td><td>${format(sales,'sales')}</td></tr>`).join('')||
      '<tr><td colspan="6"><span>Tidak ada data. Ubah filter atau atur ulang pilihan.</span></td></tr>'
    prev.disabled=!page
    next.disabled=end>=results.length
    el('#page').textContent=results.length?`${fmt.format(start+1)}–${fmt.format(end)} dari ${fmt.format(results.length)} catatan`:'0 catatan'
  }
  function filter(){
    const values=selects.map(s=>s.value)
    const query=search.value.trim().toLocaleLowerCase('id')
    results=records.filter(row=>values.every((v,i)=>!v||String(row[i])===v)
      && (!query||row.slice(0,4).join(' ').toLocaleLowerCase('id').includes(query)))
    // Jumlah_Game bernilai 1 di setiap baris.
    if(order>=0 && order!==4){
      const index=order===5?4:order
      const collator=new Intl.Collator('id',{numeric:true})
      results.sort((a,b)=>direction*collator.compare(String(a[index]),String(b[index])))
    }
    const sum=results.reduce((a,r)=>a+r[4],0)
    el('#summary').innerHTML=`<b class="games">${fmt.format(results.length)} catatan</b><b class="sales">${format(sum,'sales')} juta unit</b>`
    page=0
    render()
  }
  headers.forEach((header,i)=>header.querySelector('button')!.onclick=()=>{
    direction=order===i?-direction:1
    order=i
    headers.forEach(h=>h.removeAttribute('aria-sort'))
    header.setAttribute('aria-sort',direction===1?'ascending':'descending')
    filter()
  })
  search.oninput=filter
  form.onchange=filter
  el('#reset').onclick=()=>{selects.forEach(s=>s.value='');search.value='';filter()}
  prev.onclick=()=>{page--;render()}
  next.onclick=()=>{page++;render()}
  filter()
}
function download(){
  const rows=records.map(([year,genre,platform,publisher,sales])=>
    [platform,'01/01/'+year,genre,publisher,(sales/100).toFixed(2).replace('.',','),1]
      .map(v=>'"'+String(v).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"').join(';'))
  const csv='\uFEFFPlatform;Tahun;Genre;Penerbit;Total_Penjualan;Jumlah_Game\r\n'+rows.join('\r\n')
  const a=document.createElement('a')
  a.download='Penjualan-Video-Game-1995-2015.csv'
  a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}))
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
function setupNav(){
  const menu=el('#menu'),nav=el('nav'),links=all('nav a')
  const sections=links.map(link=>el(link.getAttribute('href')!))
  function expand(open:boolean){
    menu.setAttribute('aria-expanded',String(open))
    nav.classList.toggle('open',open)
  }
  menu.onclick=()=>expand(!nav.classList.contains('open'))
  document.addEventListener('click',e=>{if(!menu.contains(e.target as Node))expand(false)})
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&nav.classList.contains('open')){expand(false);menu.focus()}
  })
  document.addEventListener('focusin',e=>{
    if(!nav.contains(e.target as Node)&&e.target!==menu)expand(false)
  })
  let active=-1
  function sync(){
    const current=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.32).length-1
    if(current!==active){
      links.forEach(l=>l.removeAttribute('aria-current'))
      links[Math.max(0,current)].setAttribute('aria-current','location')
      active=current
    }
  }
  sync()
  addEventListener('scroll',sync,{passive:true})
  addEventListener('resize',sync)
}
// Loaded from the local browser scripts. Charts also work without animation.
declare const ScrollTrigger:{refresh():void}
type TweenOptions=Record<string,unknown>
interface Timeline {from(target:string,options:TweenOptions,position?:string):Timeline}
declare const gsap:{
  registerPlugin(plugin:typeof ScrollTrigger):void
  matchMedia():{add(query:string,setup:()=>()=>void):void,revert():void}
  timeline(options:TweenOptions):Timeline
  from(target:HTMLElement,options:TweenOptions):void
}
function motion(){
  if(typeof gsap==='undefined'||typeof ScrollTrigger==='undefined')return
  gsap.registerPlugin(ScrollTrigger)
  const media=gsap.matchMedia()
  media.add('(prefers-reduced-motion: no-preference)',()=>{
    const entrance={duration:.55,ease:'power2.out',clearProps:'opacity,transform'}
    gsap.timeline({defaults:entrance})
      .from('.intro h1',{y:10,opacity:.78})
      .from('#cover',{y:14,opacity:.45},'<0.06')
      .from('.intro p,.actions',{y:6,opacity:.6,stagger:.05},'<0.05')
    for(const trigger of all('.history,.schema,.conclusion')){
      gsap.from(trigger,{...entrance,y:12,opacity:.65,immediateRender:false,
        scrollTrigger:{trigger,start:'top 92%',once:true}})
    }
    const observer=new ResizeObserver(()=>ScrollTrigger.refresh())
    observer.observe(el('main'))
    return ()=>observer.disconnect()
  })
  addEventListener('pagehide',e=>{if(!e.persisted)media.revert()})
}
createCharts()
tooltips()
explorer()
setupNav()
el('#download').onclick=download
motion()
