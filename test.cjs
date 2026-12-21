const vm=require('vm'),fs=require('fs')
{const i=1;
const els={},el=k=>els[k]??={},db=new Map()
const ctx=vm.createContext({document:{documentElement:{removeAttribute(){},setAttribute(){}},querySelector:el,getElementById:el,querySelectorAll:()=>[]},window:{scrollTo(){}},localStorage:{getItem:k=>db.get(k),setItem:(k,v)=>db.set(k,v),removeItem:k=>db.delete(k)},console,crypto,TextEncoder,addEventListener(){},i})
ctx.assert=require('node:assert/strict')
const html=fs.readFileSync('www/index.html','utf8')
for(const [,path,inline] of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g))
  vm.runInContext(path?fs.readFileSync('www/'+path,'utf8'):inline,ctx)
vm.runInContext(`
(async()=>{
assert.equal(R.length,101)
assert.equal(PHOTO_IDS.length,R.length)
assert.equal(new Set(PHOTO_IDS).size,R.length)
for(const [i,r] of R.entries()){
  assert.ok(r[6]&&r[7]&&r[0]&&r[1])
  assert.ok(mac(r).every(Number.isFinite))
  assert.ok(dp(i)>0)
  assert.ok(!dish([r[2][0],i,0],0,0,false).includes("undefined"))
  art(i)
}
set('view','auth')
for(const [k,v] of Object.entries({nm:'Test',em:'test@example.com',pw:'abcdefg'}))$('#'+k).value=v
await auth()
assert.equal(st.view,'wiz')
for(let j=0;j<8;j++)set('step',j)
const costs=[]
for(let j=0;j<20;j++){build();costs.push(st.res.cost)}
console.log("budget",costs.filter(c=>c<=300).length,Math.min(...costs),Math.max(...costs))
for(let n of [3,4,5]){
 st.meals=n;build();assert.equal(st.res.plan.flat().length,7*n)
}
st.view='app'
for(const lang of ['ru','pl']){
 set('lang',lang)
 for(const t of ['plan','rec','prof','shop'])set('tab',t)
}
swap(0,0)
st.ppl=1
const plan=[Array(10).fill(['l',8,1])]
assert.equal(basket(plan).sh.rice,800)
st.pantry={rice:700}
assert.equal(basket(plan).sh.rice,100)
st.pantry.rice=800
assert.equal(basket(plan).sh.rice,undefined)
st.store='Żabka'
st.prices[priceKey('milk')]=4
assert.equal(pp('milk'),4)
save();st.pantry={};loadPrefs('test@example.com')
assert.equal(st.pantry.rice,800)
st.store='Lidl'
assert.equal(pp('milk'),3.6)
st.eq=['mw'];st.dis=['cuc'];build()
assert.ok(st.res.plan.flat().every(([,i])=>ok(R[i])))
console.log('OK',R.length,Object.keys(I).length)
})()`,ctx)
}
