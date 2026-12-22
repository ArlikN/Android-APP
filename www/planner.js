function priceKey(k){return st.store+':'+k}
function pp(k){return st.prices[priceKey(k)] ?? P[k][1]*STORES[st.store]}
function price(r,p){return r[5].reduce((a,[k,q])=>a+q*p/P[k][0]*pp(k),0)}
function portions(i){return st.ppl*(st.factor[i]||1)}
function dp(i){return price(R[i],portions(i))}
function hasZuc(i){return R[i][5].some(([k])=>k==='zuc')}
function liked(i){return R[i][5].some(([k])=>st.likes.includes(k))}
function basic(i){return i>=101||[8,11,30,56,62,85,87,88].includes(i)}
function choices(ids,used){
  let pool=ids
  if(used.some(hasZuc)&&pool.some(i=>!hasZuc(i)))pool=pool.filter(i=>!hasZuc(i))
  return pool
}
function swap(d,j){
  const [ty,cur,lb]=st.res.plan[d][j]
  const used=st.res.plan.flat().map(x=>x[1]).filter(x=>x!==cur)
  const pool=choices(R.map((_,i)=>i).filter(i=>i!==cur&&ok(R[i])&&R[i][2].includes(ty)),used)
  const fresh=pool.filter(i=>!used.includes(i))
  const list=fresh.length?fresh:pool
  if(!list.length)return
  st.res.plan[d][j]=[ty,list[Math.floor(Math.random()*list.length)],lb]
  total();save();render()
}
function packs(k,q){return Math.ceil(Math.max(0,q)/P[k][0]-1e-9)||0}
function basket(plan){
  const required={},sh={}
  let cost=0
  for(const day of plan) for(const [,i] of day) for(const [k,q] of R[i][5])
    required[k]=(required[k]||0)+q*portions(i)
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
function family(i){
  if([10,107].includes(i)||i>=45&&i<=52)return 'soup'
  if(i>=37&&i<=44)return 'omelet'
  if(i>=69&&i<=76||i===18)return 'salad'
  return R[i][5].find(([k])=>['pasta','pot','wrap','rice','bread','oats','yog','flour'].includes(k))?.[0]||i
}
function build(){
  const options=MT[st.meals].map(([ty,label])=>({
    ty,label,ids:R.map((_,i)=>i).filter(i=>R[i][2].includes(ty)&&ok(R[i]))
  }))
  const miss=options.some(o=>!o.ids.length)
  const families=R.map((_,i)=>family(i))
  let best
  // Compare incremental pack costs with several levels of repetition penalty.
  for(const penalty of [0,1,2,3,4,5,6,8,10,12,15,20,30,45,65,90]){
    const balance={...st.pantry},freq={},plan=[],used=[],counts={},groups={}
    for(let d=0;d<7;d++){
      const day=[]
      for(const {ty,label,ids} of options){
        let choice,lowest=Infinity
        for(const i of choices(ids,used)){
          let score=(freq[i]||0)*penalty+Math.random()*(penalty ? 9 : .15)
          if(day.some(x=>x[1]===i)) score+=1000
          if(plan[d-1]?.some(x=>x[1]===i))score+=penalty
          if(penalty){
            const f=families[i]
            if(day.some(x=>families[x[1]]===f))score+=35
            if(plan[d-1]?.some(x=>families[x[1]]===f))score+=6
            score+=(groups[f]||0)*2
            if(liked(i))score-=12
            if(basic(i))score-=penalty%2?14:7
            if([8,56,101,102,103,104,109].includes(i))score-=penalty%2?15:6
          }
          for(const [k,q] of R[i][5]){
            if(penalty&&k!=='oil'&&!st.likes.includes(k)) score+=Math.max(0,(counts[k]||0)-3)*.65
            const need=q*portions(i)-(balance[k]||0)
            score+=packs(k,need)*pp(k)+Math.max(0,need)/P[k][0]*pp(k)*.25
          }
          if(score<lowest){lowest=score;choice=i}
        }
        if(choice===undefined)continue
        for(const [k,q] of R[choice][5]){
          counts[k]=(counts[k]||0)+1
          const need=q*portions(choice)-(balance[k]||0)
          balance[k]=packs(k,need)*P[k][0]-need
        }
        freq[choice]=(freq[choice]||0)+1
        groups[families[choice]]=(groups[families[choice]]||0)+1
        used.push(choice)
        day.push([ty,choice,label])
      }
      plan.push(day)
    }
    const candidate={plan,miss,...basket(plan)}
    const diversity=Object.keys(freq).length
    const quality=diversity+Object.keys(groups).length*.5+Math.min(4,used.filter(i=>[8,56,101,102,103,104,109].includes(i)).length)*.9+Math.min(7,used.filter(liked).length)*.55+Math.min(7,used.filter(basic).length)*.45
    const rank=candidate.cost>st.bud?candidate.cost-st.bud:-quality+candidate.cost/10000
    if(!best||rank<best.rank)best={rank,candidate}
  }
  st.res=best.candidate
  st.done={}
  save()
}
