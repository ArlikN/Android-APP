// Original RU/PL instructions. Reference links describe related cooking techniques.
const guides = {
  0:'perfect-porridge', 18:'simple-greek-salad', 37:'ultimate-french-omelette',
  47:'carrot-tomato-soup', 56:'1502640/the-best-spaghetti-bolognese',
  61:'egg-fried-rice',77:'perfect-roast-potatoes',107:'chicken-noodle-soup',
  108:'beef-burgers-learn-make',111:'easy-banana-pancakes'
}
function addCookingDetails(){
  I.basil=['Свежий базилик','Świeża bazylia','g']
  M.basil=[23,3,.6,3];P.basil=[20,5];C.basil='#4a8126'
  R[71][5].push(['basil',6])
  R[56][5].push(['basil',3])
  R[103][3]=''
  const write=(id,ru,pl)=>{R[id][6]=ru;R[id][7]=pl}
  write(2,'Нарежьте помидор кубиками, авокадо ломтиками. Обжарьте помидор на масле 3 минуты. Вбейте яйца и готовьте под крышкой до полного схватывания. Добавьте авокадо уже на тарелке.',
    'Pokrój pomidor w kostkę, awokado w plasterki. Smaż pomidor na oliwie 3 minuty. Wbij jajka i smaż pod przykryciem do pełnego ścięcia. Dodaj awokado na talerzu.')
  write(4,'Обсушите тофу и раскрошите вилкой. На среднем огне обжарьте его на масле 4 минуты. Добавьте нарезанные томаты и готовьте ещё 3 минуты. Вмешайте шпинат и прогрейте до мягкости.',
    'Osusz tofu i rozdrobnij widelcem. Smaż na oliwie 4 minuty na średnim ogniu. Dodaj pokrojone pomidory i smaż jeszcze 3 minuty. Dodaj szpinak i podgrzewaj do miękkości.')
  write(5,'Нарежьте огурец мелкими кубиками. Разомните творог вилкой и перемешайте с огурцом. Разложите на ломтиках хлеба непосредственно перед подачей.',
    'Pokrój ogórek w drobną kostkę. Rozgnieć twaróg widelcem i wymieszaj z ogórkiem. Nałóż na kromki chleba tuż przed podaniem.')
  write(9,'Нарежьте цукини полукружьями и помидоры дольками. На отдельной доске нарежьте курицу кусочками по 2 см. На масле подрумяньте цукини 4 минуты и переложите на тарелку. В той же сковороде полностью прожарьте курицу. Верните цукини на минуту, подайте со свежими томатами.',
    'Pokrój cukinię w półplasterki, a pomidory w cząstki. Na osobnej desce pokrój kurczaka w kostkę 2 cm. Smaż cukinię na oliwie 4 minuty i odłóż. Na tej samej patelni dokładnie usmaż kurczaka. Dodaj cukinię na minutę i podaj z pomidorami.')
  write(12,'Сварите гречку по инструкции и разрыхлите вилкой. Слейте жидкость из нута. Нарежьте лук и перец кубиками, обжарьте на масле 5 минут. Добавьте нут и гречку и прогрейте 2 минуты.',
    'Ugotuj kaszę według instrukcji i rozdziel ziarna widelcem. Odsącz ciecierzycę. Pokrój cebulę i paprykę w kostkę i podsmaż na oliwie 5 minut. Dodaj kaszę i ciecierzycę, podgrzewaj 2 minuty.')
  write(13,'Сварите рис по инструкции. Обсушите тофу и нарежьте кубиками по 2 см. Обжарьте на масле 6–8 минут, переворачивая до румяной корочки. Нарежьте огурец и морковь тонкой соломкой. Выложите овощи и тофу на тёплый рис.',
    'Ugotuj ryż według instrukcji. Osusz tofu i pokrój w kostkę 2 cm. Smaż na oliwie 6–8 minut, obracając do zrumienienia. Pokrój ogórek i marchew w cienkie paski. Ułóż tofu i warzywa na ciepłym ryżu.')
  write(14,'Нарежьте картофель тонкими дольками и перемешайте с маслом. Запекайте при 190 °C 15 минут. Положите рядом филе лосося и готовьте ещё 12–18 минут до готовности рыбы и мягкости картофеля. Подайте на промытых свежих листьях шпината.',
    'Pokrój ziemniaki w cienkie łódeczki i wymieszaj z oliwą. Piecz w 190 °C przez 15 minut. Dodaj filet z łososia i piecz jeszcze 12–18 minut do pełnej gotowości ryby i miękkości ziemniaków. Podaj na umytych świeżych liściach szpinaku.')
  write(16,'Мелко нарежьте лук, томат и цукини нарежьте кубиками. На масле размягчите лук за 3 минуты. Добавьте фарш и полностью прожарьте, разбивая комки. Добавьте цукини и томаты, тушите 10 минут на среднем огне.',
    'Posiekaj cebulę, pokrój pomidor i cukinię w kostkę. Podsmaż cebulę na oliwie 3 minuty. Dodaj mięso i dokładnie usmaż, rozbijając grudki. Dodaj cukinię i pomidory, duś 10 minut na średnim ogniu.')
  write(17,'Нарежьте лук, перец, помидоры и цукини кубиками по 1 см. На масле обжарьте лук и перец 4 минуты. Добавьте цукини и томаты, тушите под крышкой 12 минут. Слейте жидкость из нута, добавьте его к овощам и прогрейте 5 минут.',
    'Pokrój cebulę, paprykę, pomidory i cukinię w kostkę 1 cm. Podsmaż cebulę i paprykę na oliwie 4 minuty. Dodaj cukinię i pomidory, duś pod przykryciem 12 minut. Dodaj odsączoną ciecierzycę i podgrzewaj 5 minut.')
  write(19,'Разберите брокколи на мелкие соцветия, нарежьте морковь и перец тонкими полосками. Обсушите тофу, нарежьте кубиками и обжарьте на масле 5 минут. Добавьте овощи и две ложки воды. Накройте на 5 минут, затем снимите крышку и выпарите жидкость.',
    'Podziel brokuły na małe różyczki, pokrój marchew i paprykę w paski. Osusz tofu, pokrój w kostkę i smaż na oliwie 5 minut. Dodaj warzywa i dwie łyżki wody. Przykryj na 5 minut, potem odkryj i odparuj płyn.')
  write(20,'Разогрейте духовку или аэрогриль до 200 °C. Нарежьте картофель и морковь кусочками по 2 см, перемешайте с половиной масла. Запекайте 15 минут. Нарежьте филе на отдельной доске, смажьте оставшимся маслом и добавьте к овощам. Готовьте ещё около 20 минут, проверьте готовность курицы и мягкость овощей.',
    'Rozgrzej piekarnik lub frytkownicę do 200 °C. Pokrój ziemniaki i marchew na kawałki 2 cm i wymieszaj z połową oliwy. Piecz 15 minut. Pokrój filet na osobnej desce, posmaruj resztą oliwy i dodaj do warzyw. Piecz około 20 minut, sprawdź temperaturę kurczaka i miękkość warzyw.')
  write(105,'Нарежьте сыр тонкими ломтиками и обсушите. Разложите между двумя кусочками хлеба. Смажьте сковороду маслом и жарьте сэндвич 2 минуты на среднем огне. Переверните лопаткой и прогрейте ещё 2 минуты под крышкой, пока сыр не расплавится.',
    'Pokrój ser w cienkie plastry i osusz. Ułóż między dwiema kromkami chleba. Natłuść patelnię i podsmaż kanapkę 2 minuty na średnim ogniu. Obróć łopatką i smaż jeszcze 2 minuty pod przykryciem, aż ser się roztopi.')
  write(112,'Нарежьте готовую курицу и перец тонкими полосками. На половине лепёшки разложите половину сыра, начинку и оставшийся сыр. Сложите пополам и прогрейте на сухой сковороде 2–3 минуты с каждой стороны. Когда сыр расплавится, переложите на доску и разрежьте на треугольники.',
    'Pokrój pieczonego kurczaka i paprykę w paski. Na połowie tortilli ułóż połowę sera, nadzienie i resztę sera. Złóż na pół i podgrzewaj na suchej patelni 2–3 minuty z każdej strony. Gdy ser się roztopi, przełóż na deskę i pokrój na trójkąty.')
  write(71,
    'Промойте и обсушите помидоры и базилик. Дайте жидкости с моцареллы стечь, затем промокните сыр. Нарежьте помидоры поперёк кружками толщиной около 5 мм. Нарежьте моцареллу ломтиками той же толщины. Выложите на плоскую тарелку внахлёст ломтики помидора и сыра, между ними положите листья базилика. Полейте оливковым маслом непосредственно перед подачей. По желанию добавьте немного орегано, соли и чёрного перца.',
    'Opłucz i osusz pomidory oraz bazylię. Odsącz mozzarellę i delikatnie osusz ją ręcznikiem. Pokrój pomidory w plastry o grubości około 5 mm. Pokrój mozzarellę w równie grube plasterki. Na płaskim talerzu ułóż na przemian pomidory i ser, wsuwając między nie listki bazylii. Skrop oliwą tuż przed podaniem. Opcjonalnie dopraw oregano, solą i czarnym pieprzem.')
  write(56,
    'Нарежьте лук кубиками по 5 мм, мелко натрите морковь. Нарежьте помидоры, сохранив сок. Разогрейте масло на среднем огне и размягчите лук с морковью за 5 минут. Добавьте говядину, разбивайте комочки лопаткой и полностью прожарьте фарш. Влейте томаты с соком, уменьшите огонь и тушите 20–25 минут, иногда помешивая. Если соус начинает пригорать, добавьте пару ложек воды. За 10 минут до готовности соуса опустите спагетти в кипящую воду и варите по инструкции. Оставьте немного воды от пасты перед сливом. Соедините спагетти с соусом, при необходимости разведите отваром и добавьте листья базилика.',
    'Pokrój cebulę w kostkę 5 mm, drobno zetrzyj marchew. Pokrój pomidory, zachowując sok. Rozgrzej oliwę na średnim ogniu i smaż cebulę z marchewką około 5 minut. Dodaj wołowinę i dokładnie usmaż, rozbijając grudki łopatką. Dodaj pomidory z sokiem i duś 20–25 minut na małym ogniu, od czasu do czasu mieszając. Jeśli sos przywiera, dolej kilka łyżek wody. Na 10 minut przed końcem gotowania sosu włóż spaghetti do wrzątku i gotuj według instrukcji. Zachowaj trochę wody z gotowania. Połącz makaron z sosem, w razie potrzeby rozcieńcz wodą z makaronu i dodaj listki bazylii.')
  write(101,
    'Промойте рис и отварите по инструкции на упаковке. Снимите с огня и оставьте под крышкой на 5 минут. Морковь натрите на крупной тёрке, филе нарежьте на отдельной доске кусочками по 2 см. Разогрейте масло на среднем огне и разложите курицу одним слоем. Подрумяньте 3 минуты, переверните и добавьте морковь. Готовьте ещё 5–7 минут, помешивая, до полной готовности мяса. Разрыхлите рис вилкой и подайте с курицей и морковью.',
    'Opłucz ryż i ugotuj zgodnie z instrukcją na opakowaniu. Odstaw pod przykryciem na 5 minut. Zetrzyj marchew na dużych oczkach, a na osobnej desce pokrój filet w kostkę 2 cm. Rozgrzej oliwę na średnim ogniu i ułóż kurczaka w jednej warstwie. Po 3 minutach obróć i dodaj marchew. Smaż jeszcze 5–7 minut, mieszając, aż mięso będzie w pełni gotowe. Rozdziel ziarna widelcem i podaj z kurczakiem i marchewką.')
  for(const id of [102,103]){
    const rice=id===102
    write(id,
      (rice?'Сварите рис по инструкции и оставьте под крышкой.':'Отварите пасту по инструкции. Перед сливом оставьте несколько ложек отвара.')+
      ' Мелко нарежьте лук, грибы нарежьте пластинками по 4 мм. На отдельной доске нарежьте филе кубиками по 2 см. На среднем огне разогрейте масло и обжарьте лук 2 минуты. Добавьте грибы, готовьте 6–8 минут, пока жидкость не выпарится. Отодвиньте грибы к краю, добавьте курицу и жарьте до полной готовности, регулярно переворачивая. Убавьте огонь, влейте сливки и прогрейте 2–3 минуты, не давая бурно кипеть. '+
      (rice?'Выложите соус с курицей поверх риса.':'Перемешайте с пастой и добавьте немного отвара, если соус густой.'),
      (rice?'Ugotuj ryż według instrukcji i odstaw pod przykryciem.':'Ugotuj makaron według instrukcji. Zachowaj kilka łyżek wody z gotowania.')+
      ' Posiekaj cebulę, pokrój pieczarki w plasterki grubości 4 mm. Na osobnej desce pokrój filet w kostkę 2 cm. Rozgrzej oliwę na średnim ogniu i smaż cebulę 2 minuty. Dodaj pieczarki i smaż 6–8 minut do odparowania płynu. Przesuń pieczarki na bok, dodaj kurczaka i dokładnie usmaż, regularnie obracając. Zmniejsz ogień, wlej śmietankę i podgrzewaj 2–3 minuty, unikając gwałtownego wrzenia. '+
      (rice?'Podaj sos z kurczakiem na ryżu.':'Wymieszaj z makaronem, w razie potrzeby dolej trochę wody z gotowania.'))
  }
  write(18,'Промойте огурец и помидоры, обсушите. Разрежьте огурец вдоль и нарежьте полукружьями. Помидоры нарежьте крупными дольками. Сложите овощи в миску и перемешайте с оливковым маслом. Выложите сверху крупные кусочки феты и подавайте сразу.',
    'Opłucz i osusz ogórek i pomidory. Przekrój ogórek wzdłuż i pokrój w półplasterki. Pokrój pomidory w ósemki. Wymieszaj warzywa w misce z oliwą. Dodaj duże kawałki fety i od razu podawaj.')
  write(69,'Слейте жидкость из банки, промойте нут и дайте воде стечь. Нарежьте огурец и томат кубиками размером с горошину нута. Смешайте овощи с нутом, полейте маслом и оставьте на 5 минут.',
    'Odcedź i opłucz ciecierzycę, poczekaj aż woda spłynie. Pokrój ogórek i pomidor w kostkę wielkości ziaren ciecierzycy. Połącz z ciecierzycą, skrop oliwą i odstaw na 5 minut.')
  write(70,'Слейте жидкость с тунца, разделите рыбу вилкой на кусочки. Нарежьте огурец полукружьями, помидор дольками. Заправьте овощи маслом и разложите сверху тунца.',
    'Odsącz tuńczyka i rozdziel widelcem na kawałki. Pokrój ogórek w półplasterki, pomidor w cząstki. Skrop warzywa oliwą i ułóż na nich tuńczyka.')
  write(72,'Нарежьте огурец и помидор кубиками по 1 см. Удалите косточку авокадо, ложкой отделите мякоть и нарежьте. Аккуратно смешайте с овощами и рублеными орехами.',
    'Pokrój ogórek i pomidor w kostkę 1 cm. Usuń pestkę awokado, wyjmij miąższ łyżką i pokrój. Delikatnie połącz z warzywami i posiekanymi orzechami.')
  write(73,'Нарежьте готовое куриное филе тонкими полосками. Нарежьте огурец и помидор небольшими кубиками, слейте лишний сок. Добавьте курицу и заправьте йогуртом перед подачей.',
    'Pokrój gotowy filet w cienkie paski. Pokrój ogórek i pomidor w drobną kostkę i odlej nadmiar soku. Dodaj kurczaka i wymieszaj z jogurtem tuż przed podaniem.')
  write(74,'Нарежьте огурец очень тонкими кружочками. Дайте постоять 5 минут и слейте сок. Смешайте с холодным йогуртом и сразу подайте.',
    'Pokrój ogórek w bardzo cienkie plasterki. Odstaw na 5 minut i odlej sok. Połącz z zimnym jogurtem i od razu podaj.')
  write(75,'Промойте и обсушите шпинат и клубнику. Удалите хвостики и разрежьте ягоды на четвертинки. Разложите на шпинате, добавьте раскрошенную фету и рубленые орехи.',
    'Opłucz i osusz szpinak i truskawki. Usuń szypułki i pokrój owoce na ćwiartki. Rozłóż na szpinaku, dodaj pokruszoną fetę i posiekane orzechy.')
  write(76,'Очистите морковь и натрите на мелкой тёрке. У яблока удалите сердцевину и крупно натрите мякоть. Смешайте с морковью и посыпьте рублеными орехами.',
    'Obierz marchew i drobno zetrzyj. Usuń gniazdo nasienne z jabłka i zetrzyj miąższ na dużych oczkach. Połącz z marchewką i posyp posiekanymi orzechami.')
}
function method(i){
  const r=R[i],keys=r[5].map(x=>x[0])
  let steps=nm(r,6).split(/(?<=[.!?])\s+(?=[А-ЯЁA-ZĄĆĘŁŃÓŚŹŻ])/)
  const between=(a,b)=>i>=a&&i<=b
  let time=NOCOOK.includes(i)?10:20
  if(i<2||between(21,23)){
    time=12
    steps=[tr('Всыпьте хлопья в небольшую кастрюлю и залейте молоком или растительным напитком из списка.','Wsyp płatki do rondelka i wlej mleko lub napój podany w składnikach.'),
      tr('Подогревайте на среднем огне до первых пузырьков. Убавьте огонь и варите по инструкции на пачке, регулярно проводя ложкой по дну.','Podgrzewaj na średnim ogniu do pojawienia się bąbelków. Zmniejsz ogień i gotuj według instrukcji z opakowania, mieszając przy dnie.'),
      tr('Когда хлопья станут мягкими, снимите с огня и оставьте на 2 минуты.','Gdy płatki zmiękną, odstaw na 2 minuty.'),
      i===0?tr('Очистите банан, нарежьте кружками. Разложите на каше и добавьте орехи.','Obierz banana i pokrój w plasterki. Ułóż na owsiance i posyp orzechami.'):
      i===1?tr('Подготовьте ягоды согласно инструкции на упаковке. Добавьте к каше вместе с орехами.','Przygotuj owoce według instrukcji z opakowania. Dodaj do owsianki z orzechami.'):steps.at(-1)]
    if(i<2&&st.eq.includes('mw')&&!st.eq.includes('stove'))steps.splice(0,3,
      tr('Залейте хлопья указанным молоком в глубокой посуде для СВЧ.','Zalej płatki mlekiem lub napojem w głębokim naczyniu do mikrofalówki.'),
      tr('Грейте по 30 секунд, осторожно перемешивая после каждого интервала, пока хлопья не размягчатся. Дайте постоять 2 минуты.','Podgrzewaj po 30 sekund, ostrożnie mieszając po każdym cyklu do miękkości. Odstaw na 2 minuty.'))
  }
  if(between(29,35)&&i!==30){
    time=8
    steps.unshift(tr('Нарежьте хлеб ломтиками толщиной около 1 см.','Pokrój chleb na kromki o grubości około 1 cm.'))
    steps.push(tr('Соберите бутерброды непосредственно перед подачей, чтобы хлеб не размок.','Złóż kanapki tuż przed podaniem, aby chleb nie nasiąkł.'))
  }
  if(i===36)steps=[tr('Нарежьте лук мелко, грибы пластинками.','Posiekaj cebulę, pieczarki pokrój w plasterki.'),tr('Подрумяньте хлеб на сухой сковороде по минуте с каждой стороны.','Podpiecz chleb na suchej patelni po minucie z każdej strony.'),...steps]
  if(between(37,44)){
    time=i===44?30:15
    steps=[tr('Разбейте яйца в миску и взбейте вилкой, пока белок и желток не смешаются.','Wbij jajka do miski i roztrzep widelcem do połączenia białka z żółtkiem.'),
      steps[0],
      tr('Убавьте огонь. Влейте яйца и наклоните сковороду так, чтобы смесь покрыла всю начинку.','Zmniejsz ogień. Wlej jajka i przechyl patelnię, aby masa przykryła dodatki.'),
      tr('Накройте крышкой на 3–5 минут. Если середина ещё жидкая, продолжайте нагревать до полного схватывания.','Przykryj na 3–5 minut. Jeśli środek jest nadal płynny, smaż do pełnego ścięcia.'),
      tr('Отделите края лопаткой и переложите омлет на тарелку.','Podważ brzegi łopatką i przełóż omlet na talerz.')]
  }
  if(between(45,52)){
    time=35
    const late={45:['bro'],47:['tom'],49:['mus'],50:['zuc'],52:['spin']}[i]||[]
    const list=ks=>ks.map(k=>nm(I[k],0)).join(', ')
    steps=[
      tr('Мелко нарежьте лук. В кастрюле с толстым дном прогрейте масло и обжарьте лук 3 минуты до прозрачности.','Posiekaj cebulę. Rozgrzej oliwę w garnku z grubym dnem i smaż cebulę 3 minuty do zeszklenia.'),
      tr('Нарежьте кубиками по 1 см и добавьте в кастрюлю','Pokrój w kostkę 1 cm i dodaj do garnka')+' — '+list(keys.filter(k=>!['oni','oil','cream',...late].includes(k)))+'.',
      tr('Добавьте примерно 300 мл воды на порцию, доведите до кипения. Варите под крышкой на слабом огне 12–15 минут.','Dodaj około 300 ml wody na porcję i zagotuj. Gotuj pod przykryciem na małym ogniu 12–15 minut.')]
    if(late.length)steps.push(list(late)+' — '+tr('измельчите и добавьте в суп. Варите ещё ','pokrój i dodaj do zupy. Gotuj jeszcze ')+({45:6,47:8,49:10,50:7,52:3}[i])+tr(' мин.',' min.'))
    steps.push(tr('Когда овощи легко прокалываются вилкой, снимите с огня и разомните толкушкой.','Gdy warzywa można łatwo nakłuć widelcem, zdejmij z ognia i rozgnieć tłuczkiem.'),
      tr('Смешайте сливки с парой ложек горячего супа, влейте обратно и прогрейте на слабом огне.','Wymieszaj śmietankę z kilkoma łyżkami gorącej zupy, wlej do garnka i podgrzej na małym ogniu.'))
  }
  if(between(53,60)&&i!==56){
    time=25
    steps.splice(0,1,tr('Вскипятите воду в большой кастрюле. Всыпьте пасту, перемешайте и варите по времени на упаковке.','Zagotuj wodę w dużym garnku. Wsyp makaron, zamieszaj i gotuj przez czas podany na opakowaniu.'),
      tr('Проверьте, чтобы середина оставалась упругой. Оставьте полчашки отвара и слейте остальную воду.','Sprawdź, czy środek jest sprężysty. Zachowaj pół szklanki wody z gotowania i odcedź makaron.'))
    steps.push(tr('Если паста суховата, добавляйте отвар по ложке, перемешивая после каждой.','Jeśli makaron jest suchy, dodawaj po łyżce wody z gotowania i mieszaj.'))
  }
  if(between(61,68)){
    time=30
    steps.splice(0,2,tr('Промойте рис, сварите по инструкции на упаковке. Дайте лишней влаге испариться и разрыхлите зёрна вилкой.','Opłucz ryż i ugotuj według instrukcji. Pozwól odparować wodzie i rozdziel ziarna widelcem.'),
      tr('Нарежьте морковь кубиками около 5 мм. На широкой сковороде разогрейте масло и жарьте морковь 4–5 минут на среднем огне.','Pokrój marchew w kostkę około 5 mm. Rozgrzej oliwę na szerokiej patelni i smaż marchew 4–5 minut na średnim ogniu.'))
    steps[steps.length-1]=tr('Выложите рис тонким слоем. Обжаривайте 2–3 минуты, помешивая лопаткой, пока весь рис не прогреется.','Dodaj ryż cienką warstwą. Smaż 2–3 minuty, mieszając łopatką, aż cały ryż będzie gorący.')
  }
  if(between(77,83)){
    time=45
    steps.unshift(tr('Разогрейте духовку до 200 °C. Нарежьте овощи кусочками примерно одного размера, чтобы они пропеклись равномерно.','Rozgrzej piekarnik do 200 °C. Pokrój warzywa na kawałki podobnej wielkości, aby równomiernie się upiekły.'))
    steps.push(tr('Проверьте самый крупный кусочек вилкой. Если он твёрдый, запекайте ещё 5 минут и проверьте снова.','Nakłuj widelcem największy kawałek. Jeśli jest twardy, piecz jeszcze 5 minut i sprawdź ponownie.'))
  }
  if(between(85,92)){
    time=35
    steps.splice(0,2,tr('Очистите картофель, нарежьте кусочками по 2 см и залейте холодной водой.','Obierz ziemniaki, pokrój na kawałki 2 cm i zalej zimną wodą.'),
      tr('После закипания варите 10–15 минут. Слейте воду, как только вилка начнёт легко входить в картофель. Дайте пару выйти.','Gotuj 10–15 minut od zagotowania. Gdy widelec łatwo wchodzi w ziemniaki, odcedź je i odparuj.'),
      tr('Разогрейте масло на широкой сковороде. Разложите картофель в один слой, жарьте 3 минуты без перемешивания и переверните.','Rozgrzej oliwę na szerokiej patelni. Ułóż ziemniaki w jednej warstwie, smaż 3 minuty bez mieszania i obróć.'))
  }
  if(between(93,100)){
    if(!NOCOOK.includes(i))time=20
    steps.pop()
    steps.push(tr('Нарежьте начинку небольшими кусочками. Дайте стечь лишней жидкости, чтобы лепёшка не размокла.','Pokrój składniki nadzienia na małe kawałki. Odlej nadmiar płynu, aby tortilla nie nasiąkła.'),
      tr('Разложите начинку полосой по центру лепёшки, оставляя по 3 см с краёв.','Rozłóż nadzienie pasem pośrodku tortilli, zostawiając po 3 cm wolnego brzegu.'),
      tr('Заверните боковые края внутрь, плотно сверните от себя и разрежьте наискосок.','Zagnij boki do środka, ciasno zwiń od siebie i przekrój ukośnie.'))
  }
  const times={0:12,1:12,6:3,7:8,8:30,10:35,12:30,14:40,20:50,25:5,56:45,71:15,84:65,101:30,102:35,103:30,104:40,105:10,107:45,108:25,109:25,112:15}
  const link=guides[i]||(between(37,44)?guides[37]:between(21,23)||i===1?guides[0]:null)
  return {steps,time:times[i]||time,link}
}
