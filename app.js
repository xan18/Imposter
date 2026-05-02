const QUESTION_CYCLE_KEY = "spy_question_cycle_v7";
const CATEGORY_SELECTION_KEY = "spy_category_selection_v1";

const CATEGORY_ORDER = ["adult18", "movies", "series", "animation", "creators", "numeric", "absurd"];

const CATEGORY_META = {
  adult18: {
    label: "18+",
    subtitle: "Дерзкие взрослые темы"
  },
  movies: {
    label: "Фильмы",
    subtitle: "Полнометражное кино"
  },
  series: {
    label: "Сериалы",
    subtitle: "Многосерийные шоу"
  },
  animation: {
    label: "Анимация",
    subtitle: "Мультфильмы, аниме и мультсериалы"
  },
  creators: {
    label: "Актеры и режиссеры",
    subtitle: "Лица и авторы индустрии"
  },
  numeric: {
    label: "Числа",
    subtitle: "Все ответы только числами"
  },
  absurd: {
    label: "Бредовые",
    subtitle: "Максимально странные и смешные"
  }
};

const QUESTION_BANK = {
  adult18: [
    { agent: "Какой поступок после первого свидания показывает, что человек реально заинтересован?", imposter: "Какой поступок после первого свидания показывает, что человек просто вежлив?" },
    { agent: "Какой вопрос в переписке для тебя слишком личный в самом начале?", imposter: "Какой вопрос в переписке для тебя уместен уже в первый день общения?" },
    { agent: "Какой комплимент звучит настолько горячо, что запоминается надолго?", imposter: "Какой комплимент звучит слишком натянуто и неловко?" },
    { agent: "Какую тему о прошлом важно обсудить до серьезных отношений?", imposter: "Какую тему о прошлом лучше оставить на этап крепкой дружбы?" },
    { agent: "В какой момент отношений ты считаешь нормальным знакомство с друзьями?", imposter: "В какой момент отношений ты считаешь нормальным знакомство с родителями?" },
    { agent: "Что в поведении делает человека максимально притягательным на свидании?", imposter: "Что в поведении делает человека максимально некомфортным на свидании?" },
    { agent: "Какая фраза после ссоры помогает быстро вернуть тепло?", imposter: "Какая фраза после ссоры звучит как манипуляция?" },
    { agent: "Какой стиль переписки лучше всего поддерживает искру?", imposter: "Какой стиль переписки чаще всего убивает искру?" },
    { agent: "Какая привычка партнера в соцсетях кажется тебе тревожным сигналом?", imposter: "Какая привычка партнера в соцсетях кажется тебе безобидной?" },
    { agent: "Какой разговор стоит провести до совместной жизни под одной крышей?", imposter: "Какой разговор стоит провести до первой совместной поездки?" },
    { agent: "По какому признаку ты понимаешь, что это уже флирт, а не дружелюбие?", imposter: "По какому признаку ты понимаешь, что это дружелюбие, а не флирт?" },
    { agent: "Какой жест заботы для тебя выглядит по-настоящему интимным?", imposter: "Какой жест заботы для тебя выглядит чисто дружеским?" },
    { agent: "Какой подарок в начале отношений ты считаешь слишком интенсивным?", imposter: "Какой подарок в начале отношений ты считаешь очень продуманным?" },
    { agent: "Какой страх о близости нужно обсуждать как можно раньше?", imposter: "Какой страх о близости лучше обсуждать только после доверия?" },
    { agent: "Какой тип юмора на свидании ты считаешь особенно привлекательным?", imposter: "Какой тип юмора на свидании ты считаешь отталкивающим?" },
    { agent: "Какое признание сильнее всего укрепляет отношения?", imposter: "Какое признание сильнее всего охлаждает отношения?" },
    { agent: "Какой сценарий вечера лучше всего показывает совместимость пары?", imposter: "Какой сценарий вечера быстрее всего показывает несовместимость пары?" },
    { agent: "Какой личный принцип делает отношения устойчивыми на дистанции?", imposter: "Какой личный принцип делает дружбу устойчивой на дистанции?" },
    { agent: "Какой сигнал показывает, что человек готов к серьезным отношениям?", imposter: "Какой сигнал показывает, что человек пока не готов к серьезным отношениям?" },
    { agent: "Какой первый шаг после конфликта должен сделать взрослый партнер?", imposter: "Какой первый шаг после конфликта лучше не делать вообще?" }
  ],
  movies: [
    { agent: "Какой фильм ты включаешь, когда хочешь почувствовать мощный заряд мотивации?", imposter: "Какой фильм ты включаешь, когда хочешь просто выключить мозг?" },
    { agent: "Какой фильм ты считаешь эталоном идеального финала?", imposter: "Какой фильм ты считаешь примером провального финала?" },
    { agent: "Какой фильм идеально подходит для кинотеатра с большим залом?", imposter: "Какой фильм идеально подходит для просмотра под пледом дома?" },
    { agent: "Какой фильм ты советуешь человеку, который вообще не любит кино?", imposter: "Какой фильм ты точно не советуешь человеку, который вообще не любит кино?" },
    { agent: "Какой фильм для тебя работает как эмоциональная перезагрузка?", imposter: "Какой фильм для тебя работает как эмоциональный перегруз?" },
    { agent: "Какой фильм ты считаешь самым недооцененным за последние годы?", imposter: "Какой фильм ты считаешь самым переоцененным за последние годы?" },
    { agent: "Какой фильм ты бы выбрал для знакомства с твоим вкусом в кино?", imposter: "Какой фильм вообще не отражает твой вкус в кино?" },
    { agent: "Какой фильм держит тебя в напряжении без единой пустой сцены?", imposter: "Какой фильм кажется тебе слишком затянутым почти в каждой сцене?" },
    { agent: "Какой фильм ты пересматриваешь ради атмосферы, а не сюжета?", imposter: "Какой фильм ты не пересматриваешь из-за атмосферы, даже при хорошем сюжете?" },
    { agent: "Какой фильм ты считаешь идеальным для обсуждения после просмотра?", imposter: "Какой фильм ты считаешь почти невозможным для обсуждения после просмотра?" },
    { agent: "Какой фильм ты бы поставил на закрытый показ для друзей?", imposter: "Какой фильм ты бы оставил строго для одиночного просмотра?" },
    { agent: "Какой фильм, по-твоему, заслуживает культового статуса?", imposter: "Какой фильм, по-твоему, культовый статус не заслуживает?" },
    { agent: "Какой фильм лучше всего показывает взросление героя?", imposter: "Какой фильм лучше всего показывает распад героя?" },
    { agent: "Какой фильм ты смотришь, когда нужен смелый импульс что-то менять?", imposter: "Какой фильм ты смотришь, когда хочешь принять паузу и ничего не менять?" },
    { agent: "Какой фильм с простым сюжетом сделан по-настоящему гениально?", imposter: "Какой фильм со сложным сюжетом сделан, по-твоему, бессмысленно?" },
    { agent: "Какой фильм ты считаешь своим главным guilty pleasure?", imposter: "Какой фильм ты считаешь чужим массовым guilty pleasure, которое не понимаешь?" },
    { agent: "Какой фильм ты бы взял в личный топ на всю жизнь?", imposter: "Какой фильм ты бы отправил в личный антитоп на всю жизнь?" },
    { agent: "Какой фильм лучше всего поднимает планку к качеству кино?", imposter: "Какой фильм сильнее всего роняет ожидания от качества кино?" },
    { agent: "Какой фильм ты включил бы перед важным решением?", imposter: "Какой фильм ты включил бы после важной ошибки?" },
    { agent: "Какой фильм ты бы стер из памяти, чтобы пережить его впервые заново?", imposter: "Какой фильм ты бы стер из памяти, чтобы больше к нему не возвращаться?" }
  ],
  series: [
    { agent: "Какой сериал ты можешь смотреть по три серии подряд без пауз?", imposter: "Какой сериал ты выдерживаешь только по одной серии в день?" },
    { agent: "Какой сериал для тебя начинается мощно уже с пилота?", imposter: "Какой сериал для тебя начинает работать только после долгого раскачивания?" },
    { agent: "Какой сериал дает самые болезненные клиффхэнгеры?", imposter: "Какой сериал дает самые предсказуемые переходы между сериями?" },
    { agent: "Какой сериал ты советуешь смотреть в компании для жарких обсуждений?", imposter: "Какой сериал ты советуешь смотреть в одиночку и молча?" },
    { agent: "Какой сериал лучше включать, когда нужна интеллектуальная нагрузка?", imposter: "Какой сериал лучше включать, когда нужна легкая разгрузка?" },
    { agent: "Какой сериал ты считаешь лучшим по развитию персонажей?", imposter: "Какой сериал ты считаешь слабым по развитию персонажей?" },
    { agent: "Какой сериал ты готов пересматривать сезон за сезоном?", imposter: "Какой сериал ты бы никогда не стал пересматривать повторно?" },
    { agent: "Какой сериал стоило завершить раньше, чтобы сохранить качество?", imposter: "Какой сериал стоило продолжать дольше, чтобы раскрыть потенциал?" },
    { agent: "Какой сериал идеально подходит для длинной поездки?", imposter: "Какой сериал идеально подходит для просмотра только дома в тишине?" },
    { agent: "Какой сериал ты выбираешь, когда хочешь почувствовать азарт?", imposter: "Какой сериал ты выбираешь, когда хочешь полное спокойствие?" },
    { agent: "Какой сериал ты считаешь неожиданно недооцененным?", imposter: "Какой сериал ты считаешь неожиданно переоцененным?" },
    { agent: "Какой сериал неловко включать при родственниках?", imposter: "Какой сериал безопасно включать при родственниках?" },
    { agent: "Какой сериал ты бы показал человеку, который думает, что сериалы затянуты?", imposter: "Какой сериал ты бы не показал человеку, который думает, что сериалы затянуты?" },
    { agent: "Какой сериал впечатлил тебя визуально сильнее, чем ожидалось?", imposter: "Какой сериал визуально разочаровал тебя сильнее, чем ожидалось?" },
    { agent: "Какой сериал ты бы выбрал для марафона на бессонную ночь?", imposter: "Какой сериал ты бы выбрал для фонового просмотра без вовлечения?" },
    { agent: "Какой сериал лучше всего держит темп от начала до конца?", imposter: "Какой сериал теряет темп уже после старта?" },
    { agent: "Какой сериал сделал из второстепенного героя любимого?", imposter: "Какой сериал слил перспективного второстепенного героя?" },
    { agent: "Какой сериал ты бы включил другу после тяжелого дня?", imposter: "Какой сериал ты бы включил другу, если хочешь добить его морально?" },
    { agent: "Какой сериал ты считаешь лучшим примером сильного финального сезона?", imposter: "Какой сериал ты считаешь лучшим примером провального финального сезона?" },
    { agent: "Какой сериал ты бы стер из памяти ради эффекта первого просмотра?", imposter: "Какой сериал ты бы стер из памяти, чтобы больше не вспоминать?" }
  ],
  animation: [
    { agent: "Какой анимационный проект лучше всего доказывает, что жанр не только для детей?", imposter: "Какой анимационный проект, по-твоему, рассчитан почти только на детей?" },
    { agent: "Какой анимационный фильм сильнее всего бьет по эмоциям?", imposter: "Какой анимационный фильм выглядит ярко, но не трогает эмоции?" },
    { agent: "Какой анимационный персонаж был бы лучшим напарником в реальной жизни?", imposter: "Какой анимационный персонаж был бы худшим напарником в реальной жизни?" },
    { agent: "Какой анимационный мир ты бы выбрал для недельного отпуска?", imposter: "Какой анимационный мир ты бы точно избегал для жизни?" },
    { agent: "Какой анимационный саундтрек ты узнаешь мгновенно?", imposter: "Какой анимационный саундтрек ты вообще не можешь вспомнить?" },
    { agent: "Какого анимационного злодея ты считаешь самым харизматичным?", imposter: "Какого анимационного злодея ты считаешь самым плоским?" },
    { agent: "Какую анимацию ты бы посоветовал человеку, который не смотрит мультфильмы?", imposter: "Какую анимацию ты бы точно не советовал человеку, который не смотрит мультфильмы?" },
    { agent: "Какой анимационный сериал идеально подходит для марафона?", imposter: "Какой анимационный сериал не стоит смотреть запоем?" },
    { agent: "Какой анимационный проект ты считаешь недооцененным?", imposter: "Какой анимационный проект ты считаешь переоцененным?" },
    { agent: "Какой анимационный герой лучше всего проходит путь взросления?", imposter: "Какой анимационный герой, по-твоему, почти не развивается?" },
    { agent: "Какой анимационный проект ты включаешь для душевного уюта?", imposter: "Какой анимационный проект ты включаешь, когда хочешь выплеснуть тревогу?" },
    { agent: "Какая анимационная студия чаще всего попадает в твой вкус?", imposter: "Какая анимационная студия чаще всего проходит мимо твоего вкуса?" },
    { agent: "Какой анимационный фильм лучше всего смотреть с друзьями?", imposter: "Какой анимационный фильм лучше всего смотреть в одиночестве?" },
    { agent: "Какой анимационный проект ты бы хотел увидеть в игровой экранизации?", imposter: "Какой анимационный проект лучше оставить без экранизации?" },
    { agent: "Какой персонаж аниме тебе кажется самым жизненным?", imposter: "Какой персонаж аниме тебе кажется самым неестественным?" },
    { agent: "Какую анимацию ты бы рекомендовал на семейный вечер?", imposter: "Какую анимацию ты бы рекомендовал только взрослой компании?" },
    { agent: "Какой анимационный эпизод ты считаешь образцом драматургии?", imposter: "Какой анимационный эпизод ты считаешь образцом комфорта и расслабления?" },
    { agent: "Какой анимационный проект ты показал бы иностранцу как визитную карточку жанра?", imposter: "Какой анимационный проект ты бы не выбрал для знакомства с жанром?" },
    { agent: "Какой анимационный фильм ты бы пересмотрел сегодня же?", imposter: "Какой анимационный фильм ты бы не пересматривал вообще?" },
    { agent: "Какой анимационный проект лучше всего работает на взрослые темы?", imposter: "Какой анимационный проект лучше всего работает только как развлечение без глубины?" }
  ],
  creators: [
    { agent: "Какой актер, по-твоему, может удержать внимание одним взглядом?", imposter: "Какой актер, по-твоему, теряется даже в сильных сценах?" },
    { agent: "Какой режиссер умеет нагнетать напряжение без дешевых приемов?", imposter: "Какой режиссер, по-твоему, чаще всего уходит в дешевые приемы?" },
    { agent: "Какого актера ты бы рискнул отправить в роль полного антагониста?", imposter: "Какого актера ты бы точно не отправлял в роль полного антагониста?" },
    { agent: "Какой режиссер заслуживает полный творческий карт-бланш?", imposter: "Какому режиссеру ты бы не дал снимать даже короткий метр?" },
    { agent: "Какой актер лучше всего передает внутренний конфликт героя?", imposter: "Какой актер, по-твоему, хуже всего передает внутренний конфликт героя?" },
    { agent: "Какой режиссер узнается тобой по почерку уже в первой сцене?", imposter: "Какого режиссера ты почти не узнаешь по почерку даже к середине фильма?" },
    { agent: "Какой актерский дуэт дает самую живую экранную химию?", imposter: "Какой актерский дуэт дает самую неубедительную экранную химию?" },
    { agent: "Какой актер способен спасти посредственный сценарий?", imposter: "Какой актер, по-твоему, не спасает даже сильный сценарий?" },
    { agent: "Какой режиссер особенно тонко работает с тишиной в кадре?", imposter: "Какой режиссер, по-твоему, плохо работает с паузами и тишиной в кадре?" },
    { agent: "Какой актер заслуживает громкого возвращения в большой кинохит?", imposter: "Какой актер, по-твоему, уже исчерпал себя в больших кинохитах?" },
    { agent: "Какой режиссер смог бы снять выдающуюся научную фантастику?", imposter: "Какой режиссер точно провалил бы научную фантастику?" },
    { agent: "Какую актрису ты считаешь эталонной в психологической драме?", imposter: "Какую актрису ты считаешь эталонной в легкой романтической комедии?" },
    { agent: "Какой актер идеально сыграл бы тебя в байопике о твоей жизни?", imposter: "Какой режиссер идеально снял бы байопик о твоей жизни?" },
    { agent: "Какой режиссер лучше всего раскрывает молодых актеров?", imposter: "Какой режиссер лучше всего работает только с уже суперзвездами?" },
    { agent: "Какое кастинг-решение ты считаешь почти безупречным?", imposter: "Какое кастинг-решение ты считаешь почти катастрофическим?" },
    { agent: "Какой актер особенно силен в роли харизматичного злодея?", imposter: "Какой актер особенно силен в роли безупречного героя?" },
    { agent: "Какой режиссер мог бы снять лучший фильм о твоем городе?", imposter: "Какой режиссер снял бы самый чужой фильм о твоем городе?" },
    { agent: "Какой актер умеет играть молчание лучше долгих монологов?", imposter: "Какой актер, по-твоему, раскрывается только в длинных монологах?" },
    { agent: "Какой режиссер лучше всего работает с масштабными экшен-сценами?", imposter: "Какой режиссер лучше всего работает с камерными диалоговыми сценами?" },
    { agent: "Какой актер, по-твоему, станет новой иконой ближайших лет?", imposter: "Какой актер, по-твоему, уже движется к забвению ближайших лет?" }
  ],
  numeric: [
    { agent: "Сколько дней ты продержишься без мессенджеров?", imposter: "Выбери число дней от 1 до 365." },
    { agent: "Сколько рублей нужно, чтобы ты пошел на караоке и спел соло перед залом?", imposter: "Выбери сумму от 500 до 1 000 000 рублей." },
    { agent: "Сколько минут опоздания друга для тебя еще простительно?", imposter: "Выбери число минут от 1 до 180." },
    { agent: "В каком возрасте, по-твоему, лучше всего выходить на пенсию?", imposter: "Выбери возраст от 30 до 75." },
    { agent: "Сколько людей ты реально пригласил бы на день рождения мечты?", imposter: "Выбери число от 5 до 300." },
    { agent: "Сколько дней ты сможешь прожить без сладкого?", imposter: "Выбери число от 1 до 365." },
    { agent: "Сколько часов сна тебе нужно, чтобы быть в форме?", imposter: "Выбери число часов от 3 до 12." },
    { agent: "Сколько километров ты максимум пройдешь за один час?", imposter: "Выбери число от 1 до 25." },
    { agent: "Сколько хот-догов ты способен съесть за час?", imposter: "Выбери число от 1 до 60." },
    { agent: "Сколько попыток ты даешь новому хобби, прежде чем бросить?", imposter: "Выбери число от 1 до 20." },
    { agent: "Сколько рублей в месяц тебе нужно для комфортной жизни?", imposter: "Выбери сумму от 30 000 до 800 000 рублей." },
    { agent: "Сколько сообщений без ответа заставят тебя переживать?", imposter: "Выбери число от 1 до 200." },
    { agent: "Сколько часов ты можешь провести в дороге без музыки?", imposter: "Выбери число часов от 1 до 30." },
    { agent: "Сколько дней ты сможешь не покупать ничего лишнего?", imposter: "Выбери число от 1 до 365." },
    { agent: "В каком возрасте ты бы хотел завести детей?", imposter: "Выбери возраст от 18 до 80." },
    { agent: "Сколько дней отпуска подряд для тебя идеальны?", imposter: "Выбери число от 2 до 60." },
    { agent: "Сколько раз в неделю ты готов заниматься спортом в реальной жизни?", imposter: "Выбери число от 0 до 14." },
    { agent: "Сколько лет ты хотел бы прожить, если бы выбирал сам?", imposter: "Выбери число лет от 40 до 130." },
    { agent: "Сколько рублей максимум ты потратил бы на ужин мечты?", imposter: "Выбери сумму от 1 000 до 500 000 рублей." },
    { agent: "Сколько дней ты сможешь прожить без кофеина?", imposter: "Выбери число от 1 до 180." }
  ],
  absurd: [
    { agent: "Какой предмет мебели первым устроил бы переворот в квартире?", imposter: "Какой бытовой прибор первым устроил бы переворот в квартире?" },
    { agent: "Как бы назывался твой личный орден по борьбе с понедельниками?", imposter: "Как бы назывался твой личный орден по борьбе с будильниками?" },
    { agent: "Какой мем должен стать официальным языком интернета?", imposter: "Какой мем должен быть пожизненно депортирован из интернета?" },
    { agent: "Какой звук должен издавать лифт, когда считает тебя легендой?", imposter: "Какой звук должен издавать лифт, когда считает тебя катастрофой?" },
    { agent: "Какое мифическое существо ты бы взял в команду для ремонта квартиры?", imposter: "Какое мифическое существо ты бы взял в команду для ведения переговоров?" },
    { agent: "Какой абсурдный налог нужно ввести для любителей спойлеров?", imposter: "Какой абсурдный налог нужно ввести для любителей опозданий?" },
    { agent: "Какой саундтрек должен играть, когда ты находишь деньги в старой куртке?", imposter: "Какой саундтрек должен играть, когда ты находишь неоплаченный штраф?" },
    { agent: "Как назывался бы твой фирменный прием в битве за последний кусок пиццы?", imposter: "Как назывался бы твой фирменный прием в битве за последний плед?" },
    { agent: "Какую суперспособность стоит дать человеку, который всегда теряет ключи?", imposter: "Какую суперспособность стоит дать человеку, который всегда забывает имена?" },
    { agent: "Какой город первым выбрали бы коты столицей своей империи?", imposter: "Какой город первым выбрали бы голуби столицей своей империи?" },
    { agent: "Какой штраф нужно выписывать за голосовые длиннее пяти минут?", imposter: "Какой штраф нужно выписывать за сообщения из одного слова?" },
    { agent: "Какая работа идеально подходит твоему внутреннему хаосу?", imposter: "Какая работа идеально подходит твоему внутреннему зануде?" },
    { agent: "Какой слоган был бы у твоей партии ленивых гениев?", imposter: "Какой слоган был бы у твоей партии тревожных перфекционистов?" },
    { agent: "Как выглядел бы мировой чемпионат по откладыванию дел на завтра?", imposter: "Как выглядел бы мировой чемпионат по гиперконтролю каждой мелочи?" },
    { agent: "Как называлась бы кнопка, которая возвращает потраченные деньги на импульсивные покупки?", imposter: "Как называлась бы кнопка, которая добавляет бонусную харизму перед важной встречей?" },
    { agent: "Какое приложение первым объявит себя верховным правителем смартфона?", imposter: "Какое приложение первым организует сопротивление и спасет смартфон?" },
    { agent: "Какой напиток станет главной валютой после офисного апокалипсиса?", imposter: "Какая еда станет главной валютой после офисного апокалипсиса?" },
    { agent: "Какой эмодзи должен получить Оскар за драму в переписке?", imposter: "Какой эмодзи должен получить Оскар за пассивную агрессию в переписке?" },
    { agent: "Какое заклинание ты бы использовал только для отмены неловких встреч?", imposter: "Какое заклинание ты бы использовал только для создания неловких встреч?" },
    { agent: "Как бы назывался сериал про твою жизнь в жанре абсурдной комедии?", imposter: "Как бы назывался сериал про твою жизнь в жанре тревожного триллера?" }
  ]
};

const MIN_PLAYERS = 3;
const MAX_PLAYERS = 12;
const MAX_ANSWER_LENGTH = 180;

const state = {
  phase: "setup",
  players: [],
  newPlayerName: "",
  timerMin: 4,
  selectedCategories: [...CATEGORY_ORDER],
  setupError: "",
  revealIndex: 0,
  cardOpened: false,
  revealError: "",
  roundTimeLeft: 240,
  roundPaused: false,
  timerHandle: null,
  game: null,
  votes: {},
  result: null
};

const cycleState = {
  queues: {},
  lastByCategory: {}
};

const screenEl = document.getElementById("screen");

function escapeHtml(value) {
  return String(value || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function normalizeName(raw) {
  return String(raw || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 24);
}

function formatTime(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function shuffleArray(values) {
  const next = values.slice();
  for (let i = next.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [next[i], next[j]] = [next[j], next[i]];
  }
  return next;
}

function saveSelectedCategories() {
  try {
    localStorage.setItem(CATEGORY_SELECTION_KEY, JSON.stringify(state.selectedCategories));
  } catch (_) {}
}

function hydrateSelectedCategories() {
  try {
    const raw = localStorage.getItem(CATEGORY_SELECTION_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return;
    const normalized = parsed.filter((id) => CATEGORY_ORDER.includes(id));
    if (normalized.length) {
      state.selectedCategories = normalized;
    }
  } catch (_) {}
}

function normalizeQueue(catId, rawQueue) {
  const max = QUESTION_BANK[catId].length;
  if (!Array.isArray(rawQueue)) return [];
  const seen = new Set();
  const output = [];
  for (const value of rawQueue) {
    const index = Number(value);
    const valid = Number.isInteger(index) && index >= 0 && index < max;
    if (!valid || seen.has(index)) continue;
    seen.add(index);
    output.push(index);
  }
  return output;
}

function saveCycleState() {
  try {
    localStorage.setItem(
      QUESTION_CYCLE_KEY,
      JSON.stringify({
        queues: cycleState.queues,
        lastByCategory: cycleState.lastByCategory
      })
    );
  } catch (_) {}
}

function refillCategoryQueue(catId) {
  const count = QUESTION_BANK[catId].length;
  const deck = shuffleArray(Array.from({ length: count }, (_, i) => i));
  const last = cycleState.lastByCategory[catId];

  if (
    Number.isInteger(last) &&
    deck.length > 1 &&
    deck[0] === last
  ) {
    const swapWith = 1 + Math.floor(Math.random() * (deck.length - 1));
    [deck[0], deck[swapWith]] = [deck[swapWith], deck[0]];
  }

  cycleState.queues[catId] = deck;
}

function hydrateCycleState() {
  let parsed = null;
  try {
    const raw = localStorage.getItem(QUESTION_CYCLE_KEY);
    if (raw) parsed = JSON.parse(raw);
  } catch (_) {}

  for (const catId of CATEGORY_ORDER) {
    const normalized = normalizeQueue(catId, parsed?.queues?.[catId]);
    cycleState.queues[catId] = normalized;

    const maybeLast = Number(parsed?.lastByCategory?.[catId]);
    const validLast =
      Number.isInteger(maybeLast) &&
      maybeLast >= 0 &&
      maybeLast < QUESTION_BANK[catId].length;
    cycleState.lastByCategory[catId] = validLast ? maybeLast : null;

    if (!cycleState.queues[catId].length) {
      refillCategoryQueue(catId);
    }
  }

  saveCycleState();
}

function getRemainingQuestionsForSelected() {
  const selected = state.selectedCategories;
  if (!selected.length) return 0;
  return selected.reduce((sum, catId) => {
    const queue = cycleState.queues[catId] || [];
    return sum + queue.length;
  }, 0);
}

function ensureAtLeastOneCategory() {
  if (state.selectedCategories.length > 0) return;
  state.selectedCategories = [...CATEGORY_ORDER];
}

function setOnlyCategory(catId) {
  if (!CATEGORY_ORDER.includes(catId)) return;
  state.selectedCategories = [catId];
  state.setupError = "";
  saveSelectedCategories();
  render();
}

function toggleCategory(catId) {
  if (!CATEGORY_ORDER.includes(catId)) return;

  const exists = state.selectedCategories.includes(catId);
  if (exists) {
    state.selectedCategories = state.selectedCategories.filter((id) => id !== catId);
  } else {
    state.selectedCategories = [...state.selectedCategories, catId];
  }

  state.setupError = "";
  saveSelectedCategories();
  render();
}

function selectAllCategories() {
  state.selectedCategories = [...CATEGORY_ORDER];
  state.setupError = "";
  saveSelectedCategories();
  render();
}

function clearCategories() {
  state.selectedCategories = [];
  saveSelectedCategories();
  render();
}

function reshuffleSelectedCategoryDecks() {
  const targets = state.selectedCategories.length ? state.selectedCategories : CATEGORY_ORDER;
  for (const catId of targets) {
    refillCategoryQueue(catId);
  }
  saveCycleState();
  render();
}

function takeNextQuestionPair(selectedCategoryIds) {
  if (!selectedCategoryIds.length) return null;

  let available = selectedCategoryIds.filter((catId) => (cycleState.queues[catId] || []).length > 0);
  if (!available.length) {
    for (const catId of selectedCategoryIds) {
      refillCategoryQueue(catId);
    }
    available = selectedCategoryIds.slice();
  }

  const categoryId = available[Math.floor(Math.random() * available.length)];
  const queue = cycleState.queues[categoryId];
  const index = queue.shift();

  cycleState.lastByCategory[categoryId] = index;
  saveCycleState();

  return {
    categoryId,
    questionIndex: index,
    pair: QUESTION_BANK[categoryId][index]
  };
}

function stopTimer() {
  if (state.timerHandle) {
    clearInterval(state.timerHandle);
    state.timerHandle = null;
  }
}

function startDiscussionTimer() {
  stopTimer();
  state.timerHandle = setInterval(() => {
    if (state.phase !== "discussion") {
      stopTimer();
      return;
    }
    if (state.roundPaused) return;

    state.roundTimeLeft -= 1;
    if (state.roundTimeLeft <= 0) {
      state.roundTimeLeft = 0;
      stopTimer();
      state.phase = "vote";
    }
    render();
  }, 1000);
}

function roleDisplay(role) {
  return role === "imposter" ? "Импостер" : "Агент";
}

function addPlayerFromInput() {
  const name = normalizeName(state.newPlayerName);
  if (!name) return;
  if (state.players.length >= MAX_PLAYERS) return;

  const duplicate = state.players.some((player) => player.toLowerCase() === name.toLowerCase());
  if (duplicate) return;

  state.players.push(name);
  state.newPlayerName = "";
  render();
}

function quickFillPlayers() {
  const defaults = ["Алина", "Тимур", "София", "Данияр", "Марина", "Арсен"];
  for (const name of defaults) {
    if (state.players.length >= 6) break;
    if (!state.players.includes(name)) {
      state.players.push(name);
    }
  }
  render();
}

function buildRound() {
  if (state.players.length < MIN_PLAYERS) return;
  if (!state.selectedCategories.length) {
    state.setupError = "Выбери хотя бы одну категорию вопросов.";
    render();
    return;
  }

  const picked = takeNextQuestionPair(state.selectedCategories);
  if (!picked) return;

  const imposterIndex = Math.floor(Math.random() * state.players.length);
  const assignments = state.players.map((name, index) => {
    const isImposter = index === imposterIndex;
    return {
      index,
      name,
      role: isImposter ? "imposter" : "agent",
      question: isImposter ? picked.pair.imposter : picked.pair.agent,
      answer: ""
    };
  });

  state.game = {
    categoryId: picked.categoryId,
    categoryLabel: CATEGORY_META[picked.categoryId].label,
    pair: picked.pair,
    questionIndex: picked.questionIndex,
    imposterIndex,
    assignments
  };

  state.setupError = "";
  state.revealIndex = 0;
  state.cardOpened = false;
  state.revealError = "";
  state.roundPaused = false;
  state.roundTimeLeft = state.timerMin * 60;
  state.votes = {};
  state.result = null;
  state.phase = "reveal";
}

function beginDiscussion() {
  state.phase = "discussion";
  state.roundPaused = false;
  state.roundTimeLeft = state.timerMin * 60;
  startDiscussionTimer();
}

function goToVote() {
  stopTimer();
  state.phase = "vote";
}

function skipRound() {
  stopTimer();
  buildRound();
}

function calculateResult() {
  const everyoneVoted = state.players.every((_, i) => Number.isInteger(state.votes[i]));
  if (!everyoneVoted) return;

  const counts = Array.from({ length: state.players.length }, () => 0);
  for (const suspectIndex of Object.values(state.votes)) {
    counts[suspectIndex] += 1;
  }

  const maxVotes = Math.max(...counts);
  const leaders = counts
    .map((votes, index) => ({ votes, index }))
    .filter((entry) => entry.votes === maxVotes)
    .map((entry) => entry.index);

  const tie = leaders.length > 1;
  const imposterIndex = state.game.imposterIndex;
  const agentsWin = !tie && leaders[0] === imposterIndex;

  let summary = "";
  if (agentsWin) {
    summary = "Команда вычислила импостера по ответам.";
  } else if (tie) {
    summary = "Ничья по голосам. При ничьей импостер уходит от подозрений.";
  } else {
    summary = "Голос ушел в невиновного игрока, импостер остался незамеченным.";
  }

  state.result = {
    counts,
    leaders,
    tie,
    agentsWin,
    imposterIndex,
    summary
  };
  state.phase = "result";
}

function renderSetup() {
  const timerOptions = [2, 3, 4, 5, 6, 8]
    .map((m) => `<option value="${m}" ${state.timerMin === m ? "selected" : ""}>${m} мин</option>`)
    .join("");

  const playersMarkup = state.players.length
    ? state.players
        .map(
          (name, i) =>
            `<span class="pill">${escapeHtml(name)} <button data-action="remove-player" data-player-index="${i}">x</button></span>`
        )
        .join("")
    : `<p class="muted">Добавьте минимум ${MIN_PLAYERS} игроков.</p>`;

  const selectedSet = new Set(state.selectedCategories);
  const categoriesMarkup = CATEGORY_ORDER.map((catId) => {
    const active = selectedSet.has(catId);
    const meta = CATEGORY_META[catId];
    return `
      <label class="category-chip ${active ? "active" : ""}">
        <input type="checkbox" data-cat-toggle="${catId}" ${active ? "checked" : ""}>
        <div>
          <div class="category-chip-title">${escapeHtml(meta.label)}</div>
          <div class="category-chip-sub">${escapeHtml(meta.subtitle)}</div>
        </div>
      </label>
    `;
  }).join("");

  const remaining = getRemainingQuestionsForSelected();
  const canStart = state.players.length >= MIN_PLAYERS && state.selectedCategories.length > 0;
  const selectedNames = state.selectedCategories.length
    ? state.selectedCategories.map((id) => CATEGORY_META[id].label).join(", ")
    : "ничего не выбрано";

  return `
    <div class="stack">
      <h2 class="title">Настройка раунда</h2>
      <p class="subtitle">Один игрок получает другой вопрос. Все пишут ответы, потом вы обсуждаете и голосуете.</p>
      <p class="subtitle">Выбрано категорий: <strong>${state.selectedCategories.length}</strong> (${escapeHtml(selectedNames)}).</p>
      <p class="subtitle">Вопросов до повторов в выбранных категориях: <strong>${remaining}</strong></p>

      ${
        state.setupError
          ? `<p class="result-banner bad" style="margin:0;">${escapeHtml(state.setupError)}</p>`
          : ""
      }

      <div class="line"></div>

      <div class="grid-two">
        <div>
          <label for="playerNameInput">Имя игрока</label>
          <input id="playerNameInput" type="text" maxlength="24" autocomplete="off" placeholder="Например: Айбек" value="${escapeHtml(
            state.newPlayerName
          )}">
        </div>
        <div class="actions" style="align-items:end;">
          <button class="btn-main" data-action="add-player">Добавить игрока</button>
          <button class="btn-secondary" data-action="quick-fill">Быстрый состав</button>
          <button class="btn-danger" data-action="clear-players" ${state.players.length ? "" : "disabled"}>Очистить список</button>
        </div>
      </div>

      <div class="pill-list">${playersMarkup}</div>

      <div class="line"></div>

      <div class="stack">
        <label>Категории вопросов (можно выбрать несколько)</label>
        <div class="category-grid">${categoriesMarkup}</div>
        <div class="actions">
          <button class="btn-secondary" data-action="select-all-cats">Все категории</button>
          <button class="btn-secondary" data-action="only-adult18">Только 18+</button>
          <button class="btn-secondary" data-action="only-movies">Только фильмы</button>
          <button class="btn-secondary" data-action="only-series">Только сериалы</button>
          <button class="btn-secondary" data-action="only-animation">Только анимация</button>
          <button class="btn-secondary" data-action="only-creators">Только актеры/режиссеры</button>
          <button class="btn-secondary" data-action="only-numeric">Только числа</button>
          <button class="btn-secondary" data-action="only-absurd">Только бредовые</button>
          <button class="btn-danger" data-action="clear-cats">Снять все</button>
          <button class="btn-secondary" data-action="reshuffle-cats">Перемешать колоду выбранных</button>
        </div>
      </div>

      <div class="line"></div>

      <div>
        <label for="timerSelect">Время на обсуждение после раскрытия вопроса</label>
        <select id="timerSelect">${timerOptions}</select>
      </div>

      <div class="actions">
        <button class="btn-accent" data-action="start-game" ${canStart ? "" : "disabled"}>Начать раунд</button>
      </div>

      <span class="subtitle">Игроков: ${state.players.length}/${MAX_PLAYERS}</span>
    </div>
  `;
}

function renderReveal() {
  const current = state.game.assignments[state.revealIndex];
  const stepText = `${state.revealIndex + 1} из ${state.players.length}`;
  const answerValue = escapeHtml(current.answer || "");

  const closedState = `
    <div>
      <p class="subtitle">Категория: ${escapeHtml(state.game.categoryLabel)}</p>
      <p class="subtitle">Передайте устройство игроку:</p>
      <p class="big">${escapeHtml(current.name)}</p>
      <p class="muted">Нажми «Показать мой вопрос», когда экран видит только этот игрок.</p>
    </div>
  `;

  const openedState = `
    <div class="stack" style="width:min(640px,100%);">
      <p class="subtitle">Категория: ${escapeHtml(state.game.categoryLabel)}</p>
      <p class="subtitle">Твой личный вопрос:</p>
      <p class="word">${escapeHtml(current.question)}</p>
      <div>
        <label for="currentAnswerInput">Твой ответ (кратко)</label>
        <textarea id="currentAnswerInput" rows="3" maxlength="${MAX_ANSWER_LENGTH}" placeholder="Напиши свой ответ...">${answerValue}</textarea>
      </div>
      ${
        state.revealError
          ? `<p class="result-banner bad" style="margin:0;">${escapeHtml(state.revealError)}</p>`
          : ""
      }
    </div>
  `;

  return `
    <div class="stack">
      <h2 class="title">Личный вопрос игрока</h2>
      <p class="subtitle">Шаг ${stepText}</p>

      <div class="reveal-card">${state.cardOpened ? openedState : closedState}</div>

      <div class="actions">
        ${
          state.cardOpened
            ? `<button class="btn-main" data-action="reveal-save">${
                state.revealIndex + 1 === state.players.length ? "Перейти к обсуждению" : "Сохранить и передать"
              }</button>`
            : `<button class="btn-main" data-action="reveal-show">Показать мой вопрос</button>`
        }
        <button class="btn-danger" data-action="skip-round">Скип раунда</button>
        <button class="btn-secondary" data-action="back-setup">Отмена</button>
      </div>
    </div>
  `;
}

function renderDiscussion() {
  const total = state.timerMin * 60;
  const progress = total ? ((total - state.roundTimeLeft) / total) * 100 : 0;
  const pauseLabel = state.roundPaused ? "Продолжить" : "Пауза";

  const answersRows = state.game.assignments
    .map(
      (a) => `
        <tr>
          <td>${escapeHtml(a.name)}</td>
          <td>${escapeHtml(a.answer || "—")}</td>
        </tr>
      `
    )
    .join("");

  return `
    <div class="stack">
      <h2 class="title">Обсуждение ответов</h2>
      <p class="subtitle">Категория: <strong>${escapeHtml(state.game.categoryLabel)}</strong></p>
      <p class="subtitle">Основной вопрос раунда (правильный):</p>
      <p class="round-main-question">${escapeHtml(state.game.pair.agent)}</p>

      <div class="timer-wrap">
        <div class="timer-value">${formatTime(state.roundTimeLeft)}</div>
        <div class="timer-bar"><div class="timer-fill" style="width:${progress.toFixed(2)}%"></div></div>
      </div>

      <table class="table table-discussion">
        <thead><tr><th>Игрок</th><th>Ответ</th></tr></thead>
        <tbody>${answersRows}</tbody>
      </table>

      <div class="actions">
        <button class="btn-main" data-action="go-vote">Перейти к голосованию</button>
        <button class="btn-secondary" data-action="toggle-pause">${pauseLabel}</button>
        <button class="btn-danger" data-action="skip-round">Скип раунда</button>
      </div>

      <p class="subtitle">Сравните ответы: у импостера был похожий, но другой вопрос.</p>
    </div>
  `;
}

function renderVote() {
  const rows = state.players
    .map((voterName, voterIndex) => {
      const options = state.players
        .map((suspectName, suspectIndex) => {
          const selected = state.votes[voterIndex] === suspectIndex ? "selected" : "";
          const disabled = voterIndex === suspectIndex ? "disabled" : "";
          return `<option value="${suspectIndex}" ${selected} ${disabled}>${escapeHtml(suspectName)}</option>`;
        })
        .join("");

      const selectedValue = Number.isInteger(state.votes[voterIndex]) ? String(state.votes[voterIndex]) : "";
      return `
        <div class="vote-row">
          <strong>${escapeHtml(voterName)}</strong>
          <select data-vote-for="${voterIndex}">
            <option value="" ${selectedValue === "" ? "selected" : ""}>Выбери подозреваемого</option>
            ${options}
          </select>
        </div>
      `;
    })
    .join("");

  const votesDone = Object.keys(state.votes).length;
  const everyoneVoted = state.players.every((_, i) => Number.isInteger(state.votes[i]));

  return `
    <div class="stack">
      <h2 class="title">Голосование</h2>
      <p class="subtitle">Каждый голосует за одного подозреваемого. Заполнено: ${votesDone}/${state.players.length}.</p>

      <div class="vote-grid">${rows}</div>

      <div class="actions">
        <button class="btn-main" data-action="count-votes" ${everyoneVoted ? "" : "disabled"}>Подсчитать результат</button>
        <button class="btn-secondary" data-action="back-discussion">Вернуться к обсуждению</button>
        <button class="btn-danger" data-action="skip-round">Скип раунда</button>
      </div>
    </div>
  `;
}

function renderResult() {
  const imposterName = state.players[state.result.imposterIndex];
  const winnerText = state.result.agentsWin ? "Победа агентов" : "Победа импостера";
  const winnerClass = state.result.agentsWin ? "ok" : "bad";
  const scoreText = state.result.counts
    .map((count, i) => `${escapeHtml(state.players[i])}: ${count}`)
    .join(" • ");

  const rolesRows = state.game.assignments
    .map(
      (a) => `
        <tr>
          <td>${escapeHtml(a.name)}</td>
          <td>${escapeHtml(roleDisplay(a.role))}</td>
          <td>${escapeHtml(a.question)}</td>
          <td>${escapeHtml(a.answer || "—")}</td>
        </tr>
      `
    )
    .join("");

  const votesRows = state.players
    .map((voterName, voterIndex) => {
      const suspectIndex = state.votes[voterIndex];
      const suspectName = Number.isInteger(suspectIndex) ? state.players[suspectIndex] : "нет голоса";
      return `
        <tr>
          <td>${escapeHtml(voterName)}</td>
          <td>${escapeHtml(suspectName)}</td>
        </tr>
      `;
    })
    .join("");

  return `
    <div class="stack">
      <h2 class="title">Итоги раунда</h2>

      <div class="result-banner ${winnerClass}">
        ${winnerText}. ${escapeHtml(state.result.summary)}<br>
        Импостер: <strong>${escapeHtml(imposterName)}</strong>.
      </div>

      <p class="subtitle"><strong>Категория:</strong> ${escapeHtml(state.game.categoryLabel)}</p>
      <p class="subtitle"><strong>Основной вопрос:</strong> ${escapeHtml(state.game.pair.agent)}</p>
      <p class="subtitle"><strong>Вопрос импостера:</strong> ${escapeHtml(state.game.pair.imposter)}</p>
      <p class="subtitle">${scoreText}</p>

      <div class="line"></div>

      <div class="stack">
        <h3 class="subtitle">Роли, вопросы и ответы</h3>
        <table class="table">
          <thead><tr><th>Игрок</th><th>Роль</th><th>Вопрос</th><th>Ответ</th></tr></thead>
          <tbody>${rolesRows}</tbody>
        </table>
      </div>

      <div class="stack">
        <h3 class="subtitle">Таблица голосования</h3>
        <table class="table">
          <thead><tr><th>Голосующий</th><th>Выбор</th></tr></thead>
          <tbody>${votesRows}</tbody>
        </table>
      </div>

      <div class="actions">
        <button class="btn-main" data-action="rematch">Новый раунд</button>
        <button class="btn-danger" data-action="skip-round">Скип раунда</button>
        <button class="btn-secondary" data-action="back-setup">К настройке</button>
      </div>
    </div>
  `;
}

function render() {
  if (!screenEl) return;

  if (state.phase === "setup") {
    screenEl.innerHTML = renderSetup();
    return;
  }
  if (state.phase === "reveal") {
    screenEl.innerHTML = renderReveal();
    return;
  }
  if (state.phase === "discussion") {
    screenEl.innerHTML = renderDiscussion();
    return;
  }
  if (state.phase === "vote") {
    screenEl.innerHTML = renderVote();
    return;
  }
  if (state.phase === "result") {
    screenEl.innerHTML = renderResult();
  }
}

function bindEvents() {
  if (!screenEl) return;

  screenEl.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-action]");
    if (!trigger) return;

    const action = trigger.dataset.action;

    if (action === "add-player") {
      addPlayerFromInput();
      return;
    }
    if (action === "quick-fill") {
      quickFillPlayers();
      return;
    }
    if (action === "clear-players") {
      state.players = [];
      render();
      return;
    }
    if (action === "remove-player") {
      const index = Number(trigger.dataset.playerIndex);
      if (Number.isInteger(index)) {
        state.players.splice(index, 1);
        render();
      }
      return;
    }
    if (action === "select-all-cats") {
      selectAllCategories();
      return;
    }
    if (action === "clear-cats") {
      clearCategories();
      return;
    }
    if (action === "only-adult18") {
      setOnlyCategory("adult18");
      return;
    }
    if (action === "only-movies") {
      setOnlyCategory("movies");
      return;
    }
    if (action === "only-series") {
      setOnlyCategory("series");
      return;
    }
    if (action === "only-animation") {
      setOnlyCategory("animation");
      return;
    }
    if (action === "only-creators") {
      setOnlyCategory("creators");
      return;
    }
    if (action === "only-numeric") {
      setOnlyCategory("numeric");
      return;
    }
    if (action === "only-absurd") {
      setOnlyCategory("absurd");
      return;
    }
    if (action === "reshuffle-cats") {
      reshuffleSelectedCategoryDecks();
      return;
    }
    if (action === "start-game") {
      buildRound();
      render();
      return;
    }
    if (action === "skip-round") {
      skipRound();
      render();
      return;
    }
    if (action === "reveal-show") {
      state.cardOpened = true;
      state.revealError = "";
      render();
      return;
    }
    if (action === "reveal-save") {
      const current = state.game.assignments[state.revealIndex];
      const answer = String(current.answer || "").trim();
      if (!answer) {
        state.revealError = "Нужно вписать ответ, иначе игрок пропустит ход.";
        render();
        return;
      }
      current.answer = answer;
      state.revealError = "";

      if (state.revealIndex + 1 < state.players.length) {
        state.revealIndex += 1;
        state.cardOpened = false;
      } else {
        beginDiscussion();
      }
      render();
      return;
    }
    if (action === "go-vote") {
      goToVote();
      render();
      return;
    }
    if (action === "toggle-pause") {
      state.roundPaused = !state.roundPaused;
      render();
      return;
    }
    if (action === "count-votes") {
      calculateResult();
      render();
      return;
    }
    if (action === "back-discussion") {
      state.phase = "discussion";
      startDiscussionTimer();
      render();
      return;
    }
    if (action === "rematch") {
      buildRound();
      render();
      return;
    }
    if (action === "back-setup") {
      stopTimer();
      state.phase = "setup";
      state.cardOpened = false;
      state.revealError = "";
      state.setupError = "";
      render();
    }
  });

  screenEl.addEventListener("input", (event) => {
    const target = event.target;

    if (target.id === "playerNameInput") {
      state.newPlayerName = target.value;
      return;
    }

    if (target.id === "currentAnswerInput" && state.phase === "reveal" && state.cardOpened) {
      const current = state.game.assignments[state.revealIndex];
      current.answer = target.value.slice(0, MAX_ANSWER_LENGTH);
      if (state.revealError && current.answer.trim()) {
        state.revealError = "";
      }
    }
  });

  screenEl.addEventListener("change", (event) => {
    const target = event.target;

    if (target.id === "timerSelect") {
      const next = Number(target.value);
      if (Number.isInteger(next) && next > 0) {
        state.timerMin = next;
      }
      return;
    }

    if (target.matches("[data-cat-toggle]")) {
      const catId = target.dataset.catToggle;
      toggleCategory(catId);
      return;
    }

    if (target.matches("[data-vote-for]")) {
      const voterIndex = Number(target.dataset.voteFor);
      const suspectIndex = Number(target.value);
      if (Number.isInteger(voterIndex) && Number.isInteger(suspectIndex)) {
        state.votes[voterIndex] = suspectIndex;
      } else {
        delete state.votes[voterIndex];
      }
      render();
    }
  });

  screenEl.addEventListener("keydown", (event) => {
    const target = event.target;
    if (event.key === "Enter" && target && target.id === "playerNameInput") {
      event.preventDefault();
      addPlayerFromInput();
    }
  });
}

hydrateSelectedCategories();
ensureAtLeastOneCategory();
hydrateCycleState();
bindEvents();
render();
