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
  // Preserve ids of recipes already saved on devices.
  function steps(id,ru,pl){R[id][6]=ru;R[id][7]=pl}
  steps(6,'Очистите банан, нарежьте кружками. Посыпьте рублеными орехами.','Obierz banana i pokrój w plasterki. Posyp posiekanymi orzechami.')
  steps(7,'Подготовьте ягоды по инструкции на упаковке. Остудите и добавьте орехи.','Przygotuj owoce według instrukcji na opakowaniu. Ostudź i dodaj orzechy.')
  steps(3,'Подготовьте ягоды по инструкции на упаковке и остудите. Выложите на йогурт, посыпьте орехами.','Przygotuj owoce według instrukcji na opakowaniu i ostudź. Ułóż na jogurcie i posyp orzechami.')
  steps(8,'Сварите рис по инструкции. Отварите соцветия брокколи до мягкости. Нарежьте курицу кубиками и обжарьте на масле до полной готовности. Выложите на рис вместе с брокколи.','Ugotuj ryż według instrukcji. Ugotuj różyczki brokułów do miękkości. Pokrój kurczaka w kostkę i dokładnie usmaż na oliwie. Podaj z ryżem i brokułami.')
  steps(10,'Обжарьте лук и морковь на масле. Добавьте промытую чечевицу, кубики картофеля и 400 мл воды на порцию. Варите до мягкости чечевицы и картофеля.','Podsmaż cebulę i marchew na oliwie. Dodaj wypłukaną soczewicę, pokrojone ziemniaki i 400 ml wody na porcję. Gotuj do miękkości.')
  steps(11,'Сварите пасту. На масле прогрейте нарезанные томаты и шпинат. Смешайте с пастой и раскрошите сверху фету.','Ugotuj makaron. Na oliwie podgrzej pokrojone pomidory ze szpinakiem. Dodaj makaron i posyp pokruszoną fetą.')
  steps(15,'Смажьте рыбу маслом. Запеките или обжарьте до готовности вместе с небольшими соцветиями брокколи. Подайте с ломтиками авокадо.','Posmaruj rybę oliwą. Upiecz lub usmaż do pełnej gotowości z małymi różyczkami brokułów. Podaj z plasterkami awokado.')
  steps(24,'Удалите сердцевину яблока и нарежьте мякоть кубиками. Добавьте к йогурту. Посыпьте гранолой перед подачей.','Usuń gniazdo nasienne i pokrój jabłko w kostkę. Dodaj do jogurtu. Przed podaniem posyp granolą.')
  steps(25,'Очистите банан и нарежьте кружочками. Выложите в стакан слоями йогурт и банан. Завершите слоем хрустящей гранолы.','Obierz banana i pokrój w plasterki. Układaj w szklance warstwy jogurtu i banana. Na wierzchu rozsyp granolę.')
  steps(26,'Удалите хвостики у чистой клубники. Нарежьте ягоды, чередуйте слои йогурта, клубники и гранолы.','Usuń szypułki z umytych truskawek. Pokrój owoce i układaj warstwy jogurtu, truskawek i granoli.')
  steps(27,'Очистите киви и нарежьте кубиками. Смешайте с йогуртом и добавьте рубленые орехи.','Obierz kiwi i pokrój w kostkę. Wymieszaj z jogurtem i posyp posiekanymi orzechami.')
  R[28][0]='Голубика с йогуртом и гранолой';R[28][1]='Borówki z jogurtem i granolą'
  steps(28,'Промойте и обсушите голубику. Добавьте её в йогурт вместе с гранолой.','Opłucz i osusz borówki. Dodaj do jogurtu razem z granolą.')
  steps(30,'Подрумяньте хлеб. На масле обжарьте яйца до полного схватывания. Выложите на хлеб и подайте с ломтиками помидора.','Podpiecz chleb. Usmaż jajka na oliwie do pełnego ścięcia. Połóż na tostach i podaj z plasterkami pomidora.')
  R[56][0]='Спагетти болоньезе по-домашнему';R[56][1]='Spaghetti bolognese po domowemu'
  R[56][5].push(['car',50],['oil',5])
  steps(56,'Нарежьте лук, натрите морковь и обжарьте их на масле 5 минут. Добавьте говяжий фарш, разбейте комочки и полностью прожарьте. Добавьте мелко нарезанные томаты и тушите 20 минут. Сварите спагетти по инструкции, слейте воду и смешайте с соусом.','Posiekaj cebulę, zetrzyj marchew i podsmaż na oliwie 5 minut. Dodaj mieloną wołowinę i dokładnie usmaż, rozbijając grudki. Dodaj pokrojone pomidory i duś 20 minut. Ugotuj spaghetti według instrukcji, odcedź i połącz z sosem.')
  steps(84,'Разрежьте перец вдоль, удалите семена. Смешайте сухой рис, нут и измельчённый томат, наполните половинки. Сбрызните маслом, добавьте в форму 150 мл кипятка на порцию. Плотно накройте и запекайте при 190 °C до мягкости риса, около 50 минут.','Przekrój paprykę i usuń nasiona. Wypełnij połówki suchym ryżem z ciecierzycą i pomidorem. Skrop oliwą i wlej do naczynia 150 ml wrzątku na porcję. Szczelnie przykryj i piecz w 190 °C do miękkości ryżu, około 50 minut.')
  I.flour=['Мука пшеничная','Mąka pszenna','g'];P.flour=[1000,4];M.flour=[364,10,1,76];C.flour='#eee'
  I.bun=['Булочка для бургера','Bułka do burgera','pc'];P.bun=[4,6];M.bun=[205,7,4,36];C.bun='#c96'
  group('ld','stove','','@','@',`
Рис с курицей|Ryż z kurczakiem|rice80 chick160 oil8 car60|lf gf|Сварите рис. Нарежьте курицу полосками и обжарьте на масле. Добавьте тёртую морковь и готовьте до полной готовности курицы. Смешайте с рисом.|Ugotuj ryż. Pokrój kurczaka w paski i podsmaż na oliwie. Dodaj startą marchew i smaż do pełnej gotowości mięsa. Wymieszaj z ryżem.
Рис с курицей и шампиньонами в сливках|Ryż z kurczakiem i pieczarkami w śmietance|rice80 chick150 mus100 cream60 oni40 oil5||Отварите рис. Обжарьте на масле лук и ломтики грибов, пока жидкость не выпарится. Добавьте кусочки курицы и полностью прожарьте. Влейте сливки и тушите 3 минуты. Выложите на рис.|Ugotuj ryż. Smaż cebulę i pieczarki na oliwie do odparowania wody. Dodaj kawałki kurczaka i dokładnie usmaż. Wlej śmietankę i duś 3 minuty. Podaj z ryżem.
Макароны с курицей в томатном соусе|Makaron z kurczakiem w pomidorach|pasta90 chick140 tom180 oni35 oil5|lf|Сварите макароны. Обжарьте лук на масле, добавьте кубики курицы и полностью прожарьте. Тушите с томатами 8 минут. Перемешайте с макаронами.|Ugotuj makaron. Podsmaż cebulę na oliwie i dokładnie usmaż pokrojonego kurczaka. Duś z pomidorami 8 minut. Wymieszaj z makaronem.
Тефтели с картофельным пюре|Pulpety z purée ziemniaczanym|beef150 pot250 milk60 oni30 oil5||Отварите картофель и разомните с тёплым молоком. Смешайте фарш с мелко нарезанным луком, скатайте небольшие шарики. Подрумяньте на масле, добавьте немного воды и тушите под крышкой до полной готовности.|Ugotuj ziemniaki i rozgnieć z ciepłym mlekiem. Wymieszaj mięso z posiekaną cebulą i uformuj małe kulki. Obsmaż na oliwie, dolej trochę wody i duś pod przykryciem do pełnej gotowości.`)
  group('bs','stove','','@','@',`
Горячий сэндвич с сыром|Grzanki z serem|bread80 moz60 oil5|v|Положите моцареллу между двумя ломтиками хлеба. Смажьте сковороду маслом и обжарьте с обеих сторон до расплавления сыра.|Włóż mozzarellę między kromki chleba. Natłuść patelnię i podsmaż z obu stron do roztopienia sera.
Яблочные оладьи|Placuszki z jabłkiem|apple120 flour70 egg1 milk70 oil8|v|Размешайте яйцо с молоком и мукой. Добавьте тёртое яблоко. Выкладывайте ложкой на смазанную сковороду и жарьте с обеих сторон до готовности внутри.|Roztrzep jajko z mlekiem i mąką. Dodaj starte jabłko. Nakładaj łyżką na natłuszczoną patelnię i smaż z obu stron aż środek się zetnie.`)
  group('ld','stove','','@','@',`
Куриный суп с лапшой|Zupa z kurczakiem i makaronem|chick120 pasta50 oni30 car70 pot100|lf|Залейте кусочки курицы водой, около 500 мл на порцию. Доведите до кипения и снимите пену. Добавьте кубики картофеля, моркови и лука. Варите до готовности курицы и овощей. Добавьте лапшу и варите по инструкции.|Zalej kawałki kurczaka wodą, około 500 ml na porcję. Zagotuj i zbierz pianę. Dodaj pokrojone ziemniaki, marchew i cebulę. Gotuj do miękkości warzyw i pełnej gotowości mięsa. Dodaj makaron i gotuj według instrukcji.
Домашний чизбургер|Domowy cheeseburger|bun1 beef140 moz30 tom50 oni20 cuc30||Сформируйте плоскую котлету и полностью прожарьте с обеих сторон. Накройте сыром, дайте ему расплавиться. Подрумяньте разрезанную булочку. Соберите бургер с котлетой, луком, помидором и огурцом.|Uformuj płaski kotlet i dokładnie usmaż z obu stron. Połóż ser i poczekaj aż się roztopi. Podpiecz przekrojoną bułkę. Złóż burgera z kotletem, cebulą, pomidorem i ogórkiem.
Макароны по-флотски|Makaron z mięsem mielonym i cebulą|pasta90 beef130 oni60 oil5|lf|Сварите макароны, оставьте ложку воды. Обжарьте лук на масле. Добавьте фарш и полностью прожарьте, разбивая комочки. Добавьте макароны и воду, перемешайте.|Ugotuj makaron, zachowaj łyżkę wody. Podsmaż cebulę na oliwie. Dodaj mięso i dokładnie usmaż, rozbijając grudki. Dodaj makaron i wodę, wymieszaj.`)
  group('b','stove','','@','@',`
Яичница с помидорами|Jajecznica z pomidorami|egg2 tom120 oil5 bread60|v lf|Потушите нарезанные томаты на масле 4 минуты. Добавьте яйца и перемешивайте до полного схватывания. Подайте с хлебом.|Duś pokrojone pomidory na oliwie 4 minuty. Dodaj jajka i mieszaj do pełnego ścięcia. Podaj z chlebem.
Банановые панкейки|Placuszki bananowe|ban1 egg1 flour50 milk40 oil5|v|Очистите банан и разомните вилкой. Вмешайте яйцо, молоко и муку. На смазанной сковороде жарьте небольшие панкейки с обеих сторон до готовности внутри.|Obierz i rozgnieć banana widelcem. Dodaj jajko, mleko i mąkę. Na natłuszczonej patelni smaż małe placuszki z obu stron aż środek się zetnie.`)
  group('ld','stove','','@','@',`Кесадилья с курицей|Quesadilla z kurczakiem|wrap60 cooked100 moz50 pep60||На половину лепёшки положите готовую курицу, тонкие полоски перца и сыр. Сложите пополам и прогрейте на сухой сковороде с двух сторон до расплавления сыра.|Na połowie tortilli ułóż pieczonego kurczaka, paski papryki i ser. Złóż na pół i podgrzej z obu stron na suchej patelni do roztopienia sera.`)
}
