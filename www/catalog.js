// Append only: saved menus reference recipes by position.
function extendCatalog() {
  const extra = {
    apple:['Яблоко','Jabłko',1000,4,52,.3,.2,14],
    cocoa:['Какао','Kakao',100,7,320,23,11,14],
    pb:['Арахисовая паста','Masło orzechowe',350,12,600,26,49,15],
    gran:['Гранола','Granola',350,9,450,10,16,65],
    straw:['Клубника','Truskawki',250,9,32,.7,.3,8],
    kiwi:['Киви','Kiwi',500,8,61,1,.5,15],
    blue:['Голубика','Borówki',125,7,57,.7,.3,14],
    hum:['Хумус','Hummus',160,6,240,7,16,17],
    moz:['Моцарелла','Mozzarella',125,4,250,18,19,2],
    mus:['Шампиньоны','Pieczarki',250,5,22,3,.3,3],
    cream:['Сливки 18%','Śmietanka 18%',200,4,190,3,18,4],
    pump:['Тыква','Dynia',500,6,26,1,.1,7],
    tuna:['Тунец консервированный','Tuńczyk z puszki',120,7,116,26,1,0],
    pesto:['Песто','Pesto',190,8,480,5,48,7],
    peas:['Горошек консервированный','Groszek konserwowy',240,4,70,5,.5,12],
    shrimp:['Варёные очищенные креветки','Krewetki gotowane obrane',200,18,99,24,.3,0],
    caul:['Цветная капуста','Kalafior',450,7,25,2,.3,5],
    aub:['Баклажан','Bakłażan',350,5,25,1,.2,6],
    saus:['Варёная колбаса','Kiełbasa parzona',250,8,260,13,22,2],
    wrap:['Лепёшки тортилья','Placki tortilla',360,7,310,8,8,52],
    cooked:['Готовое куриное филе','Pieczony filet z kurczaka',200,10,165,31,4,0]
  }
  for(const [k,[ru,pl,size,cost,...macros]] of Object.entries(extra)){
    I[k]=[ru,pl,k==='cream'?'ml':'g']
    P[k]=[size,cost]
    M[k]=macros
    C[k]='#ddae74'
  }
  function group(type,equipment,base,ru,pl,rows){
    for(const line of rows.trim().split('\n')){
      const [name,title,items,flags='',step='',krok='']=line.trim().split('|')
      const ingredients=(base+' '+items).trim().split(/ +/).map(x=>{
        const [,key,q]=x.match(/^([a-z]+)([.\d]+)$/)
        return [key,Number(q)]
      })
      const id=R.length
      if(equipment==='cold') NOCOOK.push(id)
      R.push([name,title,type,flags,equipment==='cold'?[]:[equipment],ingredients,
        ru.replace('@',step).trim(),pl.replace('@',krok).trim()])
    }
  }
  group('b','stove','oats60 milk220','Варите хлопья в молоке по инструкции, помешивая. @','Gotuj płatki w mleku według instrukcji, mieszając. @',`
Овсянка с яблоком|Owsianka z jabłkiem|apple130 nuts15|v|Вмешайте тёртое яблоко и посыпьте орехами.|Dodaj starte jabłko i posyp orzechami.
Шоколадная овсянка|Owsianka kakaowa|cocoa5 ban1|v|Добавьте какао и размятый банан.|Dodaj kakao i rozgniecionego banana.
Арахисовая овсянка|Owsianka orzechowa|pb20 blue60|v|Смешайте с пастой, сверху выложите голубику.|Wymieszaj z masłem orzechowym i dodaj borówki.`)
  group('bs','cold','yog180','Вымойте и нарежьте фрукты или ягоды. Выложите слоями с йогуртом, сверху добавьте сухие ингредиенты.','Umyj i pokrój owoce. Ułóż warstwami z jogurtem, na wierzchu dodaj suche składniki.',`
Гранола с яблоком|Granola z jabłkiem|apple120 gran45|v
Банановая гранола|Granola z bananem|ban1 gran40|v
Клубничное парфе|Parfait truskawkowe|straw120 gran40|v
Йогурт с киви|Jogurt z kiwi|kiwi100 nuts20|v
Голубика с йогуртом и мюсли|Borówki z jogurtem i płatkami|blue80 gran40|v`)
  group('bs','cold','bread80','Нарежьте хлеб. @','Pokrój chleb. @',`
Авокадо с томатом на хлебе|Kanapki z awokado i pomidorem|avo0.5 tom100|v vg lf|Разомните авокадо, намажьте, добавьте ломтики томата.|Rozgnieć awokado, posmaruj chleb i dodaj pomidor.`)
  group('b','stove','bread80 egg2 oil5','Поджарьте хлеб. На масле приготовьте яйца до полного схватывания и выложите на хлеб.','Podpiecz chleb. Usmaż jajka na oliwie do pełnego ścięcia i połóż na chlebie.',`Хлеб с яичницей|Grzanki z jajkiem|tom80|v lf`)
  group('bs','cold','bread80','@','@',`
Творожные бутерброды с клубникой|Kanapki z twarogiem i truskawkami|cott100 straw80|v|Разомните творог на хлебе, добавьте ломтики клубники.|Rozgnieć twaróg na chlebie i dodaj plasterki truskawek.
Банан и арахисовая паста на хлебе|Kanapki z bananem i masłem orzechowym|pb25 ban1|v vg lf|Намажьте хлеб пастой, добавьте кружочки банана.|Posmaruj chleb masłem orzechowym i dodaj banana.
Бутерброд с хумусом|Kanapka z hummusem|hum60 cuc100|v vg lf|Намажьте хумус, добавьте тонкие ломтики огурца.|Posmaruj chleb hummusem i dodaj plasterki ogórka.
Моцарелла с томатом на хлебе|Kanapki z mozzarellą|moz60 tom100|v|Чередуйте ломтики томата и сыра на хлебе.|Ułóż na chlebie na przemian pomidor i ser.
Бутерброд с фетой и авокадо|Kanapka z fetą i awokado|avo0.5 feta40|v|Разомните авокадо с фетой и распределите по хлебу.|Rozgnieć awokado z fetą i rozsmaruj na chlebie.`)
  group('b','stove','bread80','Обжарьте лук и нарезанные грибы на масле 8–10 минут, выложите на подрумяненный хлеб.','Smaż cebulę i pokrojone pieczarki na oliwie 8–10 minut. Podaj na grzankach.',`Грибные гренки|Grzanki z pieczarkami|mus150 oni30 oil5|v vg lf`)
  group('b','stove','egg2 oil5','@ Залейте взбитыми яйцами и готовьте под крышкой на слабом огне до полного схватывания.','@ Wlej roztrzepane jajka i smaż pod przykryciem na małym ogniu do pełnego ścięcia.',`
Омлет со шпинатом|Omlet ze szpinakiem|spin80 feta30|v|Припустите шпинат на масле и добавьте фету.|Poddusz szpinak na oliwie i dodaj fetę.
Омлет с грибами|Omlet z pieczarkami|mus120 oni30|v lf|Обжарьте нарезанные грибы и лук на масле 8 минут.|Smaż pokrojone pieczarki i cebulę na oliwie 8 minut.
Омлет с помидорами|Omlet z pomidorami|tom120|v lf|Прогрейте помидоры на масле 3 минуты.|Podsmaż pomidory na oliwie 3 minuty.
Омлет с брокколи|Omlet z brokułami|bro120|v lf|Отварите соцветия 5 минут, переложите на смазанную сковороду.|Gotuj różyczki 5 minut i przełóż na natłuszczoną patelnię.
Сырный омлет|Omlet serowy|moz50|v|Распределите кусочки сыра по смазанной сковороде.|Rozłóż kawałki sera na natłuszczonej patelni.
Омлет с перцем|Omlet z papryką|pep100 oni30|v lf|Обжарьте кубики перца и лука на масле 5 минут.|Smaż pokrojoną paprykę i cebulę na oliwie 5 minut.
Омлет с цукини|Omlet z cukinią|zuc130|v lf|Подрумяньте тёртый цукини на масле 5 минут.|Podsmaż startą cukinię na oliwie 5 minut.
Картофельная тортилья|Tortilla ziemniaczana|pot180 oni40|v lf|Отварите картофель, нарежьте и подрумяньте с луком на масле.|Ugotuj ziemniaki, pokrój i podsmaż z cebulą na oliwie.`)
  group('ld','stove','oni35 oil5 cream35','Обжарьте лук на масле. Мелко нарежьте остальные овощи или грибы, добавьте к луку и залейте водой вровень. Варите до мягкости, разомните толкушкой, влейте сливки и прогрейте.','Podsmaż cebulę na oliwie. Drobno pokrój pozostałe warzywa lub grzyby, dodaj do cebuli i zalej wodą do poziomu składników. Gotuj do miękkości, rozgnieć tłuczkiem, dodaj śmietankę i podgrzej.',`
Суп с брокколи|Zupa brokułowa|bro200 pot100|v
Морковный суп|Zupa marchewkowa|car220 pot80|v
Томатный суп|Zupa pomidorowa|tom300 car60|v
Картофельный суп|Zupa ziemniaczana|pot250 car60|v
Грибной суп|Zupa pieczarkowa|mus200 pot100|v
Суп из цукини|Zupa z cukinii|zuc220 pot100|v
Тыквенный суп|Zupa dyniowa|pump250 car60|v
Шпинатный суп|Zupa szpinakowa|spin150 pot150|v`)
  group('ld','stove','pasta90','Сварите пасту по инструкции. @ Перемешайте с пастой.','Ugotuj makaron według instrukcji. @ Wymieszaj z makaronem.',`
Паста с шампиньонами|Makaron z pieczarkami|mus150 oil5 cream60|v|Обжарьте грибы на масле 8 минут и добавьте сливки.|Smaż pieczarki na oliwie 8 minut i dodaj śmietankę.
Паста с брокколи|Makaron z brokułami|bro150 cream50|v|Отварите брокколи до мягкости, разомните со сливками.|Ugotuj brokuły do miękkości i rozgnieć ze śmietanką.
Паста с цукини|Makaron z cukinią|zuc180 oil10 pep80|v vg lf|Подрумяньте полоски овощей на масле.|Podsmaż paski warzyw na oliwie.
Паста с говядиной|Makaron z wołowiną|beef120 tom180 oni40|lf|Полностью прожарьте фарш с луком, затем тушите с томатами 12 минут.|Dokładnie usmaż mięso z cebulą, następnie duś z pomidorami 12 minut.
Паста с тунцом|Makaron z tuńczykiem|tuna100 tom150|lf|Тушите томаты 8 минут, добавьте тунца без жидкости.|Duś pomidory 8 minut, dodaj odsączonego tuńczyka.
Сливочная паста с лососем|Makaron z łososiem|salm120 cream60 spin60||Потушите кусочки рыбы со шпинатом в сливках до полной готовности рыбы.|Duś kawałki ryby ze szpinakiem w śmietance, aż ryba będzie całkowicie ugotowana.
Паста с фетой|Makaron z fetą|feta60 tom180|v|Потушите томаты до мягкости и раскрошите фету.|Duś pomidory do miękkości i dodaj pokruszoną fetę.
Паста с песто|Makaron z pesto|pesto35 tom100||Смешайте песто с ложкой воды от пасты и нарезанными томатами.|Wymieszaj pesto z łyżką wody z makaronu i pokrojonymi pomidorami.`)
  group('ld','stove','rice80 car50 oil8','Сварите рис. Нарежьте морковь мелкими кубиками и обжарьте на масле. @ Добавьте рис и прогрейте, помешивая.','Ugotuj ryż. Pokrój marchew w drobną kostkę i podsmaż na oliwie. @ Dodaj ryż i podgrzej, mieszając.',`
Рис с яйцом|Ryż z jajkiem|egg2 peas50|v lf|Добавьте горошек и яйца, перемешивайте до полного схватывания.|Dodaj groszek i jajka, mieszaj do pełnego ścięcia.
Рис с курицей и перцем|Ryż z kurczakiem i papryką|cooked120 pep80|lf|Обжарьте полоски перца и прогрейте с готовой курицей.|Podsmaż paprykę i podgrzej z pieczonym kurczakiem.
Рис с хрустящим тофу|Ryż z chrupiącym tofu|tofu130 peas60|v vg lf|Подрумяньте тофу, добавьте горошек.|Zrumień tofu i dodaj groszek.
Рис с грибами|Ryż z pieczarkami|mus150 oni40|v vg lf|Обжарьте лук и грибы 8 минут.|Smaż cebulę i pieczarki 8 minut.
Рис с брокколи|Ryż z brokułami|bro150 nuts20|v vg lf|Добавьте варёную брокколи и орехи.|Dodaj ugotowane brokuły i orzechy.
Рис с говядиной|Ryż z wołowiną|beef120 oni40|lf|Добавьте лук и фарш, полностью прожарьте мясо.|Dodaj cebulę i mięso, dokładnie je usmaż.
Рис с креветками|Ryż z krewetkami|shrimp120 peas50|lf|Прогрейте варёные креветки с горошком.|Podgrzej gotowane krewetki z groszkiem.
Рис с овощами|Ryż z warzywami|peas60 pep90 zuc80|v vg lf|Обжарьте перец и цукини до мягкости, добавьте горошек.|Podsmaż paprykę i cukinię do miękkości, dodaj groszek.`)
  group('ld','cold','','Вымойте и нарежьте свежие продукты. Слейте жидкость из консервов, если они есть. Смешайте компоненты перед подачей.','Umyj i pokrój świeże składniki. Jeśli używasz konserw, odsącz je. Wymieszaj składniki tuż przed podaniem.',`
Салат из нута|Sałatka z ciecierzycą|chp150 tom100 cuc100 oil10|v vg lf
Салат с тунцом|Sałatka z tuńczykiem|tuna120 cuc100 tom100 oil10|lf
Капрезе|Caprese|tom200 moz125 oil5|v
Салат с авокадо|Sałatka z awokado|avo1 tom100 cuc100 nuts15|v vg lf
Салат с курицей|Sałatka z kurczakiem|cooked130 cuc100 tom100 yog50
Огурцы с йогуртом|Mizeria z jogurtem|cuc200 yog80|v
Шпинат с клубникой|Szpinak z truskawkami|spin70 straw120 feta50 nuts15|v
Салат из моркови и яблока|Surówka z marchwi i jabłka|car120 apple120 nuts20|v vg lf`)
  for(const id of [74,75,76]) R[id][2]='s'
  group('d','oven','oil10','@ Запекайте при 200 °C до мягкости, примерно 20–35 минут.','@ Piecz w 200 °C do miękkości, około 20–35 minut.',`
Картофельные дольки|Pieczone ziemniaki|pot300 oni70|v vg lf|Перемешайте дольки с луком и маслом.|Wymieszaj ćwiartki ziemniaków z cebulą i oliwą.
Запечённая цветная капуста|Pieczony kalafior|caul250 chp100|v vg lf|Смешайте соцветия с нутом и маслом.|Wymieszaj różyczki z ciecierzycą i oliwą.
Брокколи под сыром|Brokuły pod serem|bro250 moz80|v|Положите соцветия в смазанную форму, посыпьте сыром.|Włóż różyczki do natłuszczonej formy i posyp serem.
Цукини с томатами|Cukinia z pomidorami|zuc200 tom120 feta50|v|В смазанную форму уложите кружки овощей и фету.|Ułóż plasterki warzyw i fetę w natłuszczonej formie.
Морковь с нутом|Marchew z ciecierzycą|car200 chp150|v vg lf|Смешайте тонкие брусочки моркови с нутом и маслом.|Wymieszaj cienkie słupki marchwi z ciecierzycą i oliwą.
Тыква с фетой|Dynia z fetą|pump250 feta60 nuts15|v|Смешайте кубики тыквы с маслом, добавьте фету и орехи.|Wymieszaj dynię z oliwą, dodaj fetę i orzechy.
Баклажан с моцареллой|Bakłażan z mozzarellą|aub220 moz80 tom100|v|Смажьте ломтики маслом, накройте томатом и сыром.|Posmaruj plastry oliwą, przykryj pomidorem i serem.
Фаршированный перец|Papryka faszerowana|pep200 rice60 chp100 tom80|v vg lf|Начините половинки перца варёным рисом, нутом и томатом, сбрызните маслом.|Napełnij połówki papryki ugotowanym ryżem, ciecierzycą i pomidorem, skrop oliwą.`)
  group('ld','stove','pot250 oil10','Отварите картофель до мягкости. Нарежьте ломтиками и подрумяньте на масле. @','Ugotuj ziemniaki do miękkości. Pokrój w plastry i zrumień na oliwie. @',`
Картошка с луком|Ziemniaki z cebulą|oni70|v vg lf|Добавьте лук и обжарьте до золотистого цвета.|Dodaj cebulę i smaż na złoty kolor.
Картофель с грибами|Ziemniaki z pieczarkami|mus150|v vg lf|Отдельно обжарьте грибы 8 минут и смешайте.|Osobno smaż pieczarki 8 minut i wymieszaj.
Картофель с яйцами|Ziemniaki z jajkami|egg2|v lf|Вбейте яйца, накройте и готовьте до полного схватывания.|Wbij jajka i smaż pod przykryciem do pełnego ścięcia.
Картофель с курицей|Ziemniaki z kurczakiem|cooked120 oni40|lf|Обжарьте лук, добавьте кусочки готовой курицы и прогрейте.|Podsmaż cebulę, dodaj pieczonego kurczaka i podgrzej.
Картофель с колбасой|Ziemniaki z kiełbasą|saus100 oni30||Подрумяньте с ломтиками колбасы и луком.|Podsmaż z plasterkami kiełbasy i cebulą.
Картофель с перцем|Ziemniaki z papryką|pep150 oni40|v vg lf|Добавьте перец и лук, жарьте ещё 6 минут.|Dodaj paprykę i cebulę, smaż jeszcze 6 minut.
Картофель со шпинатом|Ziemniaki ze szpinakiem|spin120 feta50|v|Припустите шпинат и добавьте фету.|Poddusz szpinak i dodaj fetę.
Картофель с цукини|Ziemniaki z cukinią|zuc160|v vg lf|Обжарьте с кубиками цукини до мягкости.|Podsmaż z kostkami cukinii do miękkości.`)
  const wrap=(eq,rows)=>group('ld',eq,'wrap60','@ Нарежьте начинку, выложите в центр готовой лепёшки, подогните края и сверните.','@ Pokrój składniki, ułóż na środku gotowej tortilli, zagnij brzegi i zwiń.',rows)
  wrap('cold',`Ролл с курицей|Tortilla z kurczakiem|cooked110 cuc70 yog30
Ролл с тунцом|Tortilla z tuńczykiem|tuna100 tom80 yog25||Слейте жидкость из тунца.|Odsącz tuńczyka.
Ролл с хумусом|Tortilla z hummusem|hum70 pep70 cuc60|v vg lf`)
  wrap('stove',`Яичный ролл|Tortilla z jajkiem|egg2 spin50 oil5|v lf|Обжарьте яйца со шпинатом на масле до полного схватывания.|Usmaż jajka ze szpinakiem na oliwie do pełnego ścięcia.
Ролл с говядиной|Tortilla z wołowiną|beef120 tom80 oni30|lf|Полностью прожарьте фарш с луком.|Dokładnie usmaż mięso z cebulą.
Ролл с тофу|Tortilla z tofu|tofu120 oil5 pep80|v vg lf|Подрумяньте полоски тофу на масле.|Zrumień paski tofu na oliwie.`)
  wrap('cold',`Ролл с моцареллой|Tortilla z mozzarellą|moz80 tom100|v
Ролл с авокадо|Tortilla z awokado|avo0.5 cooked100 cuc60|lf`)
}
