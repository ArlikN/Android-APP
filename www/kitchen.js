function tr(ru,pl){return st.lang==='ru'?ru:pl}
const aliases={chick:'курица куриное грудка kurczak chicken',cooked:'курица куриное kurczak',pasta:'спагетти макароны лапша spaghetti makaron',zuc:'кабачок цукини cukinia',mus:'грибы grzyby',tom:'томат помидор pomidor',pot:'картошка ziemniak',egg:'яйцо яйца jajko',oil:'масло oliwa',beef:'говядина фарш wołowina',rice:'рис ryż',ban:'банан banan',moz:'сыр ser',oni:'лук cebula'}
function norm(x){return x.toLowerCase().replaceAll('ё','е').replaceAll('ł','l').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
function ingredientText(k){return norm(I[k].slice(0,2).join(' ')+' '+(aliases[k]||''))}
function matches(q,text){return norm(q).split(/\s+/).every(w=>w.length<3?text.includes(w):text.includes(w.replace(/(ами|ом|ой|ей|ью|ка|ку|ки|ы|а|у|е)$/,'')||w))}
function ingredients(q){return Object.keys(I).filter(k=>matches(q,ingredientText(k))).sort((a,b)=>Number(ingredientText(b).startsWith(norm(q)))-Number(ingredientText(a).startsWith(norm(q))))}
function recipeList(q){
  const ids=R.map((_,i)=>i).filter(i=>ok(R[i])&&matches(q,norm(R[i][0]+' '+R[i][1]+' '+(i===56?'болоньезе баланьезе болоньезе болонезе bolognese ':'')+R[i][5].map(([k])=>ingredientText(k)).join(' '))))
  ids.sort((a,b)=>Number(basic(b))-Number(basic(a))||Number(liked(b))-Number(liked(a)))
  return `<p class="mut sm">${ids.length} / ${R.length} · ${tr('С учётом настроек','Według ustawień')}</p>`+(ids.length?ids.map(i=>dish(['',i,0])).join(''):`<p>${tr('Ничего не найдено. Проверьте запрос и фильтры.','Brak wyników. Sprawdź wyszukiwanie i filtry.')}</p>`)
}
function catalogUI(){
  return `<h1>${t('rec')}</h1><input type="search" aria-label="${t('rec')}" placeholder="${tr('Название или продукт','Nazwa lub składnik')}" value="${esc(st.query)}" oninput="st.query=this.value;document.getElementById('results').innerHTML=recipeList(this.value)"><section id="results">${recipeList(st.query)}</section>`
}
function dish([ty,i,lb],d,j,sw){
  return `<article class="meal"><button class="openMeal" onclick="showRecipe(${i})"><img loading="lazy" src="${pic(i)}" alt="" onerror="fallbackPhoto(this,${i})"><span><strong>${nm(R[i],0)}</strong><small>≈ ${method(i).time} ${tr("мин","min")} · ${(st.factor[i]||1)}× · ${st.ppl} ${t('pp')} · ${dp(i).toFixed(2)} zł</small></span></button>${sw?`<button class="sw" aria-label="${t('swap')}" onclick="swap(${d},${j})">${ic('sw')}</button>`:''}</article>`
}
function showRecipe(i){
  st.recipe=i;st.originY=window.scrollY
  try{history.pushState({recipe:i},'')}catch{}
  render()
}
function leaveRecipe(){
  if(typeof history!=='undefined'&&history.state?.recipe===st.recipe)return history.back()
  returnToList()
}
function returnToList(){
  st.recipe=null;render();window.scrollTo(0,st.originY||0)
}
function changeFactor(n){
  st.factor[st.recipe]=n
  if(st.res)total()
  save();render()
}
function recipeUI(i){
  const r=R[i],factor=st.factor[i]||1
  const {steps:lines,time,link}=method(i)
  const ref=i===71?['RussianFood · Tatianna','https://www.russianfood.com/recipes/recipe.php?rid=129555']:link?['Good Food','https://www.bbcgoodfood.com/recipes/'+link]:null
  const heat=r[5].some(([k])=>k==='chick')?74:r[5].some(([k])=>k==='beef')?71:r[5].some(([k])=>k==='salm')?63:null
  return `<button class="bk" onclick="leaveRecipe()" aria-label="${t('back')}">←</button>
    <h1>${nm(r,0)}</h1><p class="mut">≈ ${time} ${tr("мин","min")} · ${lines.length} ${tr("шаг.","krok.")}</p><img class="foodPhoto" src="${pic(i)}" alt="${nm(r,0)}" onerror="fallbackPhoto(this,${i})">
    <small class="mut">${tr('Пример подачи','Propozycja podania')} · Pexels</small>
    <h2>${tr('Размер порции','Wielkość porcji')}</h2>
    <div class="chips">${[.5,.75,1,1.25,1.5,2].map(n=>chip(n===factor,n+'×',`changeFactor(${n})`)).join('')}</div>
    <p>≈ ${price(r,factor).toFixed(2)} zł × ${st.ppl} · <b>${dp(i).toFixed(2)} zł</b></p>
    <table class="portion"><thead><tr><th>${tr('Продукт','Składnik')}</th><th>${tr('На 1 чел.','1 os.')}</th><th>${tr('Всего','Razem')} × ${st.ppl}</th></tr></thead>
    <tbody>${r[5].map(([k,q])=>`<tr><td>${nm(I[k],0)}</td><td>${fmt(k,q*factor)}</td><td>${fmt(k,q*portions(i))}</td></tr>`).join('')}</tbody></table>
    ${i===71?'<p>'+tr('По вкусу — соль, чёрный перец, сушёный орегано.','Do smaku — sól, czarny pieprz, suszone oregano.')+'</p>':''}
    <p class="mut sm">${tr('Коэффициент действует на все порции этого блюда в меню. Вода для варки в покупки не входит.','Mnożnik dotyczy wszystkich porcji tego dania w menu. Wody do gotowania nie doliczamy do zakupów.')}</p>
    <h2>${tr('Приготовление','Przygotowanie')}</h2><ol class="method">${lines.map(x=>`<li>${x}</li>`).join('')}</ol>
    ${heat?`<p class="card">${tr('Проверьте термометром температуру в центре','Sprawdź termometrem temperaturę w środku')} ≥ ${heat} °C · <a class="reference" href="https://www.foodsafety.gov/food-safety-charts/safe-minimum-internal-temperatures" target="_blank" rel="noopener noreferrer">FoodSafety.gov</a></p>`:''}
    <p class="mut sm">${tr('Версия приложения','Wersja aplikacji')}${ref?` · ${i===71?tr('По мотивам','Inspiracja'):tr('Похожая техника','Podobna technika')} <a class="reference" href="${ref[1]}" target="_blank" rel="noopener noreferrer">${ref[0]}</a>`:''} · <a class="reference" href="https://www.pexels.com/photo/${PHOTO_IDS[i]}/" target="_blank" rel="noopener noreferrer">Pexels</a></p>`
}
function preferences(kind,q=''){
  const selected=st[kind]
  const ids=[...new Set([...selected,...ingredients(q)])]
  return ids.filter(k=>matches(q,ingredientText(k))).map(k=>chip(selected.includes(k),nm(I[k],0),`prefer('${kind}','${k}')`,kind==='dis'?'bad':'')).join('')
}
function prefer(kind,k){
  const other=kind==='likes'?'dis':'likes'
  st[other]=st[other].filter(key=>key!==k)
  st[kind]=st[kind].includes(k)?st[kind].filter(key=>key!==k):[...st[kind],k]
  save()
  for(const name of ['likes','dis']){
    const box=document.getElementById('choices'+name)
    if(box)box.innerHTML=preferences(name,document.getElementById('find'+name).value)
  }
}
function preferenceUI(kind){
  return `<input type="search" id="find${kind}" placeholder="${t('srch')}" oninput="document.getElementById('choices${kind}').innerHTML=preferences('${kind}',this.value)"><div class="chips" id="choices${kind}">${preferences(kind)}</div>`
}
function settingsUI(){
  return `<details class="pantry"><summary>${t('likes')}</summary>${preferenceUI('likes')}</details>
  <details class="pantry"><summary>${tr('Исключить продукты','Wyklucz produkty')}</summary><p>${tr('Изменения применятся при следующей генерации меню.','Zmiany zostaną uwzględnione przy kolejnym planowaniu.')}</p>${preferenceUI('dis')}</details>`
}
function stockUnit(k){return I[k][2]==='pc'?tr('шт.','szt.'):I[k][2]==='g'?tr('г','g'):tr('мл','ml')}
function pantryUI(){
  return `<details class="pantry" id="pantry"><summary>${tr('Уже есть дома','Mam w domu')} · ${Object.keys(st.pantry).length+st.notes.length} ＋</summary>
  <input type="search" id="stockQ" autocomplete="off" placeholder="${tr('Например, рис 500 г','Np. ryż 500 g')}" oninput="stockSearch(this.value)">
  <div id="suggest" class="chips"></div><div id="quantity"></div>
  ${Object.entries(st.pantry).map(([k,q])=>`<div class="row"><button class="plain" onclick="chooseStock('${k}')">${nm(I[k],0)} · ${fmt(k,q)} ✎</button><button class="bk" onclick="deleteStock('${k}')">×</button></div>`).join('')}
  ${st.notes.map((s,i)=>`<div class="row"><span>${esc(s)}</span><button class="bk" onclick="st.notes.splice(${i},1);refreshStock()">×</button></div>`).join('')}
  <p class="mut sm">${tr('Выберите подсказку и введите количество. Продукты вне каталога сохраняются как заметки и не влияют на покупки.','Wybierz podpowiedź i wpisz ilość. Produkty spoza katalogu są notatkami i nie zmieniają zakupów.')}</p></details>`
}
function parseStock(q){
  const m=norm(q).match(/^(.+?)\s*(\d+(?:[.,]\d+)?)\s*(кг|г|мл|л|шт|kg|g|ml|l|szt)?\.?$/)
  if(!m)return {name:q.trim()}
  const unit=m[3],multiplier=['kg','кг','л','l'].includes(unit)?1000:1
  return {name:m[1],amount:Number(m[2].replace(',','.'))*multiplier,
    unit:!unit?null:['шт','szt'].includes(unit)?'pc':['мл','л','ml','l'].includes(unit)?'ml':'g'}
}
function stockSearch(q){
  $('#quantity').innerHTML=''
  const {name}=parseStock(q)
  const keys=name?ingredients(name).slice(0,7):[]
  $('#suggest').innerHTML=keys.map(k=>chip(false,nm(I[k],0),`chooseStock('${k}')`)).join('')+(q.trim()?chip(false,tr('Как заметку','Jako notatkę'),`addNote()`):'')
}
function addNote(){
  const s=$('#stockQ').value.trim().slice(0,120)
  if(s&&!st.notes.includes(s))st.notes.push(s)
  refreshStock()
}
function chooseStock(k){
  const parsed=parseStock($('#stockQ').value)
  const amount=parsed.unit&&parsed.unit!==I[k][2]?'':parsed.amount??st.pantry[k]??''
  $('#stockQ').value=nm(I[k],0);$('#suggest').innerHTML=''
  $('#quantity').innerHTML=`<form onsubmit="event.preventDefault();putStock('${k}',this.elements.amount.valueAsNumber)"><label>${nm(I[k],0)} · ${stockUnit(k)}<input name="amount" class="amount" type="number" step="any" min="0.001" max="99999" required inputmode="decimal" value="${amount}"></label><button class="btn">${t('sv')}</button></form>`
  $('.amount').focus()
}
function putStock(k,q){if(Number.isFinite(q)&&q>0){st.pantry[k]=q;refreshStock()}}
function deleteStock(k){delete st.pantry[k];refreshStock()}
function refreshStock(){if(st.res)total();save();render();$('#pantry').open=true}

