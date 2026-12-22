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
assert.equal(R.length,113)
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
assert.equal(STEPS[st.step],'store')
assert.ok(recipeList('баланьезе').includes('болоньезе'))
assert.ok(recipeList('ryz kurczak').includes('Рис с курицей'))
assert.ok(recipeList('рис курица').includes('Рис с курицей'))
assert.equal(parseStock('молоко 1,5 л').amount,1500)
assert.equal(parseStock('ryż 0.5 kg').amount,500)
assert.equal(parseStock('яйца 6 шт.').amount,6)
assert.ok(!R[25][6].includes('Вымойте'))
for(let i=0;i<R.length;i++){
 assert.ok(!recipeUI(i).includes('undefined'))
 assert.ok(method(i).steps.every(s=>s.trim().length>0))
 assert.ok(method(i).time>0)
 if(!NOCOOK.includes(i))assert.ok(method(i).steps.length>=3,'Missing steps '+i)
 assert.equal(new Set(R[i][5].map(x=>x[0])).size,R[i][5].length)
}
st.factor[101]=1.5
assert.equal(basket([[['l',101,1]]]).sh.rice,240)
assert.ok(recipeUI(101).includes('120 г'))
assert.ok(recipeUI(101).includes('240 г'))
st.factor={}
st.likes=['chick']
assert.ok(liked(101))
st.likes=[]
for(let j=0;j<STEPS.length;j++)set('step',j)
const costs=[]
for(let j=0;j<20;j++){build();costs.push(st.res.cost);assert.ok(st.res.plan.flat().filter(x=>hasZuc(x[1])).length<=1)}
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
