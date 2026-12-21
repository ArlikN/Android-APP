function priceKey(k){return st.store+':'+k}
function pp(k){return st.prices[priceKey(k)] ?? P[k][1]*STORES[st.store]}
function price(r,p){return r[5].reduce((a,[k,q])=>a+q*p/P[k][0]*pp(k),0)}
function dp(i){return price(R[i],st.ppl)}
function packs(k,q){return Math.ceil(Math.max(0,q)/P[k][0]-1e-9)||0}
function basket(plan){
  const required={},sh={}
  let cost=0
  for(const day of plan) for(const [,i] of day) for(const [k,q] of R[i][5])
    required[k]=(required[k]||0)+q*st.ppl
  for(const [k,q] of Object.entries(required)){
    const missing=q-(st.pantry[k]||0)
    if(missing>0){
      sh[k]=missing
      cost+=packs(k,missing)*pp(k)
    }
  }
  return {sh,cost:Math.round(cost*100)/100}
}
function total(){
  const old=st.res.sh||{}
  Object.assign(st.res,basket(st.res.plan))
  for(const k of Object.keys(st.done)) if(old[k]!==st.res.sh[k]) delete st.done[k]
}
function build(){
  const options=MT[st.meals].map(([ty,label])=>({
    ty,label,ids:R.map((_,i)=>i).filter(i=>R[i][2].includes(ty)&&ok(R[i]))
  }))
  const miss=options.some(o=>!o.ids.length)
  let best
  // Compare incremental pack costs with several levels of repetition penalty.
  for(const penalty of [0,0.5,1,2,3,5,8,12,20,40]){
    const balance={...st.pantry},freq={},plan=[]
    for(let d=0;d<7;d++){
      const day=[]
      for(const {ty,label,ids} of options){
        let choice,lowest=Infinity
        for(const i of ids){
          let score=(freq[i]||0)*penalty+Math.random()*(penalty ? 3 : .15)
          if(day.some(x=>x[1]===i)) score+=penalty*5
          for(const [k,q] of R[i][5]){
            const need=q*st.ppl-(balance[k]||0)
            score+=packs(k,need)*pp(k)+Math.max(0,need)/P[k][0]*pp(k)*.25
          }
          if(score<lowest){lowest=score;choice=i}
        }
        if(choice===undefined)continue
        for(const [k,q] of R[choice][5]){
          const need=q*st.ppl-(balance[k]||0)
          balance[k]=packs(k,need)*P[k][0]-need
        }
        freq[choice]=(freq[choice]||0)+1
        day.push([ty,choice,label])
      }
      plan.push(day)
    }
    const candidate={plan,miss,...basket(plan)}
    const diversity=Object.keys(freq).length
    const rank=candidate.cost>st.bud?candidate.cost-st.bud:-diversity+candidate.cost/10000
    if(!best||rank<best.rank)best={rank,candidate}
  }
  st.res=best.candidate
  st.done={}
  save()
}
function pantryUI(){
  const ru=st.lang==='ru'
  const fields=Object.keys(I).sort((a,b)=>nm(I[a],0).localeCompare(nm(I[b],0),st.lang)).map(k=>{
    const unit=I[k][2]
    return `<label class="stock">${nm(I[k],0)} (${ru?({g:'г',ml:'мл',pc:'шт.'})[unit]:unit==='pc'?'szt.':unit})
      <input type="number" min="0" max="99999" step="${unit==='pc'?0.5:1}" inputmode="decimal" data-stock="${k}" value="${st.pantry[k]||''}" placeholder="0"></label>`
  }).join('')
  return `<details class="pantry"><summary>${ru?'Уже есть дома':'Mam w domu'} · ${Object.keys(st.pantry).length} ＋</summary>
    <p class="mut sm">${ru?'Вычтем запасы из покупок на неделю. После готовки обновите остатки вручную.':'Odliczymy zapasy od zakupów na tydzień. Po gotowaniu zaktualizuj ilości ręcznie.'}</p>
    <form onsubmit="saveStock(event)"><div class="stocklist">${fields}</div>
    <button class="btn" type="submit">${ru?'Сохранить запасы':'Zapisz zapasy'}</button></form></details>`
}
function saveStock(event){
  event.preventDefault()
  st.pantry={}
  for(const input of event.target.querySelectorAll('[data-stock]'))
    if(input.valueAsNumber>0)st.pantry[input.dataset.stock]=input.valueAsNumber
  if(st.res)total()
  save()
  render()
  document.querySelector('.pantry').open=false
}
