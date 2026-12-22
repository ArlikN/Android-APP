// Run a local, disposable copy of the interface in Chrome on the Android build runner.
const fs=require('node:fs'),{execFileSync}=require('node:child_process')
function checkUI(){
  const click=selector=>document.querySelector(selector).click()
  function type(selector,value){
    const e=document.querySelector(selector)
    e.value=value
    e.dispatchEvent(new Event('input',{bubbles:true}))
  }
  function check(condition){if(!condition)throw Error('Unexpected screen')}
  st.view='wiz';st.step=4;render()
  click('#choiceslikes button')
  check(st.likes.length===1)
  st.step=5;render()
  click('#pantry summary')
  type('#stockQ','рис 500 г')
  click('#suggest button')
  click('#quantity button')
  check(st.pantry.rice===500)
  build()
  st.view='app';set('tab','rec')
  type('input[type=search]','болоньезе')
  click('.openMeal')
  check(st.recipe===56)
  click('.chips button')
  check(st.factor[56]===.5 && document.querySelectorAll('tbody tr').length===7)
  returnToList()
  check(document.querySelector('input[type=search]').value==='болоньезе')
  set('tab','prof')
  click('#choicesdis button')
  check(st.dis.length===1 && !st.likes.length)
  document.body.dataset.smoke='passed'
}
const file='www/smoke-tmp.html'
const html=fs.readFileSync('www/index.html','utf8')
fs.writeFileSync(file,html.replace('</body>','<script>('+checkUI.toString()+')()</script></body>'))
try{
  const result=execFileSync('google-chrome',['--headless','--disable-gpu','--blink-settings=imagesEnabled=false','--user-data-dir='+fs.mkdtempSync('/tmp/menu-chrome-'),'--dump-dom',require('node:url').pathToFileURL(file).href],{encoding:'utf8',timeout:45000,maxBuffer:5000000})
  if(!result.includes('data-smoke="passed"'))throw Error('Browser check failed')
  console.log('Browser interactions passed')
}finally{fs.unlinkSync(file)}
