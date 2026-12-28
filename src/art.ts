function coverArt(){
  const mountains = `
    <circle cx="88" cy="201" r="43" fill="var(--ink)"/>
    <path fill="var(--accent)" mask="url(#lines)" d="M36 184h120v61H36z"/>
    <path d="M0 217l33-14 30 12 27-12 20 7 44-40 55 64 53-38 22 8 55-51 61 49v126H0Z" fill="url(#dots)"/>
    <path d="M0 194l26-19 17 17 18-12 50 51 33-17 22 21 21 9 89-82 19 19 23-7 21 22 26-28 35 12v220H0Z"/>
    <path fill="currentColor" d="M61 180l2 24 13 5-3 8 38 14-34-29ZM276 162l-54 74 29-17-13 22 36-29-3-18 9-11 15-2ZM318 174l-14 16 7 3-13 24 26-20 15-1Z"/>
    <path fill="currentColor" d="M0 208l65 17 26 13 39-21 47 19 21 8 32-17 54-13 33 10 83 7v53H0Z"/>
    <path d="M0 244l44 7 77 5 51 10 35-8 96-7 97-24v173H0Z"/>
    <defs><g id="fir"><path d="M0 0l-7 25 4-2-9 18 5-2-10 18h34L7 39l5 2-9-18 4 2Z"/></g></defs>
    ${[1.2,.88,1.34,.75,.62,.5,.63,.54,.32,.18,.26,.47,.6,.4,.84,.65,1.06].map((s,i)=>
      `<use href="#fir" transform="translate(${15+18*i} ${271-s*55}) scale(${s} ${s*1.2})"/>`).join('')}`
  const city = `
    <circle cx="295" cy="209" r="51" fill="var(--ink)"/>
    <path fill="var(--accent)" mask="url(#lines)" d="M230 185h128v77H230z"/>
    <path fill="url(#dots)" d="M0 179h105v36h21v-21h20v25h27v20h63v-42h25v-19h18v53h35v-35h27v-34h32v65h27v95H0Z"/>
    <path d="M0 210h24v-60h29v62h11v-31h16v-16h5v-11h2v11h5v16h7v54h8v-38h28v42h12v-21h16v32h26v7h21v-11h19v-24h11v-18h12v29h17v-42h23v49h8v-73h5v-12h6v-23h2v23h5v12h7v49h4v-13h29v27h11v-76h31v246H0Z"/>
    <path fill="url(#windows)" d="M26 159h20v90H26zM72 190h23v56H72zM111 202h18v35h-18zM271 198h15v42h-15zM304 170h16v80h-16zM331 209h21v46h-21z"/>
    <path fill="currentColor" d="M0 231l198 32L0 248zm400 0-198 32 198-15zM80 293l116-28-82 28zm240 0-116-28 82 28zm-123-21 3-6 3 6zm-4 20 3-14h8l3 14z"/>`
  function disc(m:Metric, art:string, position:string){
    const best=peak(m)
    const label=m==='sales'?'Puncak penjualan':'Jumlah game terbanyak'
    const value=format(best[m],m)+(m==='sales'?' juta unit':' catatan')
    return `<g transform="${position}" class="${m}">
      <circle cx="200" cy="204" r="201" stroke="var(--bg)" stroke-width="6"/>
      <circle cx="200" cy="200" r="199" fill="var(--muted)"/>
      <circle cx="200" cy="200" r="195" stroke-width="3" stroke="var(--line)"/>
      <g clip-path="url(#disc)">
        <circle cx="200" cy="200" r="191" fill="currentColor"/>
        <circle cx="200" cy="200" r="190" fill="url(#dots)" opacity=".18"/>
        ${art}
        <text font-size="14" font-weight="700" letter-spacing="2.5"><textPath href="#arc" startOffset="50%">${label.toUpperCase()}</textPath></text>
        <text x="200" y="153" class="year">${best.label}</text>
        <text x="200" y="328" font-size="25" font-weight="700" fill="var(--ink)">${value}</text>
        <path d="M155 345h90" stroke="currentColor" stroke-width="3" stroke-dasharray="2 4"/>
      </g>
      <circle cx="200" cy="200" r="40" stroke="var(--bg)" fill="none"/>
      <circle cx="200" cy="200" r="35" fill="var(--muted)" stroke="var(--bg)" stroke-width="3"/>
      <circle cx="200" cy="200" r="29" stroke="var(--line)" stroke-width="4" fill="none"/>
      <circle cx="200" cy="200" r="23" stroke="var(--ink)" stroke-width="2"/>
    </g>`
  }
  el('#cover').innerHTML=`<svg viewBox="-4 -4 745 538" role="img" aria-label="${description(peak('sales'))}. ${description(peak('games'))}.">
    <defs>
      <clipPath id="disc"><circle cx="200" cy="200" r="190"/></clipPath>
      <path id="arc" d="M30 200a170 170 0 0 1 340 0"/>
      <pattern id="dots" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="2" cy="2" r="1.2"/></pattern>
      <pattern id="hatch" width="4" height="6" patternUnits="userSpaceOnUse"><path d="M0 0h4v2H0z" fill="white"/></pattern>
      <mask id="lines"><rect width="400" height="400" fill="url(#hatch)"/></mask>
      <pattern id="windows" width="7" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h3v4H0z" fill="currentColor"/></pattern>
    </defs>
    ${disc('sales',mountains,'rotate(-10 200 200)')}
    ${disc('games',city,'translate(335 125) rotate(10 200 200)')}
  </svg>`
}
