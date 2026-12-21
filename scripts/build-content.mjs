import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const canonicalOrigin = "https://www.lumina-88.com";
const appOrigin = "https://logitruck.lumina-88.com";
const published = "2026-08-23";

const featurePages = [
  {
    path: "/funkcii/upravlenie-na-kursove/",
    title: "Управление на транспортни курсове | LogiTruck",
    description: "Планирайте транспортни курсове, маршрути, междинни точки, товари, шофьори, камиони, разходи и CMR в един свързан процес.",
    eyebrow: "Курсове без хаос",
    h1: "Управление на транспортни курсове от заявката до печалбата",
    lead: "Съберете маршрут, товар, клиент, шофьор, превозно средство, документи и финансов резултат в един курс — без разпилени таблици.",
    problem: "Когато маршрутът, ресурсите и разходите се водят на различни места, диспечерът губи време, а важни детайли лесно се пропускат. LogiTruck пази цялата оперативна история на курса в един запис.",
    benefits: [
      ["Ясно планиране", "Начален адрес, крайна точка и номерирани междинни спирки се виждат в правилния ред."],
      ["Подходящи ресурси", "Свързвате шофьор, камион и ремарке и виждате наличността им за периода."],
      ["Финансов резултат", "Приходите и разходите остават свързани с курса, за да проследите маржа."],
    ],
    steps: [
      ["Създайте курса", "Въведете клиент, адреси, товар, дати и договорена цена."],
      ["Планирайте маршрута", "Изберете камион и шофьор и изчислете маршрут за реалния профил на превозното средство."],
      ["Завършете и отчетете", "Добавете документи и разходи, генерирайте CMR и проследете резултата."],
    ],
    capabilities: ["Календар и статуси на курсовете", "HERE маршрут за камион с размери, тегло и ADR ограничения", "Начална, крайна и междинни точки върху картата", "Запазени клиентски маршрути", "Приходи, разходи и марж по курс", "CMR и свързани фактури"],
    image: "/assets/screens/trips-demo.png",
    imageAlt: "Екран на LogiTruck за управление и планиране на транспортни курсове",
    faqs: [
      ["Може ли курсът да има междинни точки?", "Да. Междинните точки се подреждат последователно и се показват с номерирани пинове между началото и края."],
      ["Маршрутът съобразен ли е с камиона?", "При налични данни за превозното средство маршрутът използва размери, тегло, оси, ремарке и ADR параметри. Ограниченията трябва да бъдат прегледани от диспечера."],
      ["Мога ли да видя печалбата по конкретен курс?", "Да. Приходите и въведените разходи се обобщават към курса и участват във финансовите отчети."],
    ],
    related: ["/funkcii/razhodi-i-pechalba/", "/funkcii/cmr/", "/funkcii/upravlenie-na-avtopark/"],
  },
  {
    path: "/funkcii/upravlenie-na-avtopark/",
    title: "Софтуер за управление на автопарк | LogiTruck",
    description: "Управлявайте камиони, ремаркета, документи, пробег, сервизни дейности и наличност на автопарка с LogiTruck.",
    eyebrow: "Автопарк под контрол",
    h1: "Софтуер за управление на камиони и ремаркета",
    lead: "Поддържайте на едно място техническите данни, документите, пробега, сервизната история и използването на всяко превозно средство.",
    problem: "Разпръснатите файлове и бележки не показват навреме кой камион е свободен, какъв пробег има и кой документ или сервизна дейност наближава.",
    benefits: [
      ["Един профил за всяко МПС", "Регистрационни, технически и оперативни данни без дублиране."],
      ["История на обслужването", "Сервизни записи, разходи и пробег остават свързани с превозното средство."],
      ["По-добро планиране", "Диспечерът вижда ресурсите и ги свързва с конкретните курсове."],
    ],
    steps: [["Добавете ресурса", "Въведете камион или ремарке и неговите технически характеристики."], ["Качете документите", "Запишете валидност и основна информация за документите."], ["Следете използването", "Пробегът и сервизните записи се актуализират спрямо реалната работа."]],
    capabilities: ["Камиони и ремаркета", "Технически профил и товароносимост", "Пробег и история", "Сервизни записи и разходи", "Документи и срокове", "Използване в курсове"],
    image: "/assets/screens/dashboard-demo.png",
    imageAlt: "Екран на LogiTruck с обобщение на автопарк и оперативни показатели",
    faqs: [["Поддържат ли се ремаркета?", "Да. Ремаркетата се водят като отделни ресурси и могат да се свързват с планираните курсове."], ["Може ли да се следи сервизна история?", "Да. Сервизните дейности, пробегът и свързаните разходи се пазят в историята на превозното средство."], ["Има ли GPS позициониране?", "Production продуктът не включва GPS позициониране. LogiTruck управлява оперативните статуси, ресурсите, документите и историята на курсовете."]],
    related: ["/funkcii/izvestiya-za-srokove/", "/funkcii/upravlenie-na-kursove/", "/funkcii/shofyori-i-dokumenti/"],
  },
  {
    path: "/funkcii/shofyori-i-dokumenti/",
    title: "Управление на шофьори и документи | LogiTruck",
    description: "Организирайте профили, категории, документи, заетост и курсове на шофьорите в транспортната фирма.",
    eyebrow: "Шофьори и документи",
    h1: "Управлявайте шофьори, категории и заетост без отделни таблици",
    lead: "Виждайте необходимата информация за водача, неговите документи, категории и планирана заетост преди да го назначите към курс.",
    problem: "Назначаването на неподходящ или зает водач води до пренареждане на графика. Различните срокове и категории допълнително усложняват проверката.",
    benefits: [["Подредени профили", "Контакти, категории и документи са събрани в профила на водача."], ["Видима заетост", "Планираните курсове и ръчно отбелязаните периоди на заетост се виждат преди назначаване."], ["По-малко пропуски", "Сроковете и липсващата информация могат да бъдат прегледани преди тръгване."]],
    steps: [["Създайте профил", "Добавете основните данни и притежаваните категории."], ["Запишете документите", "Въведете срокове и приложете наличните файлове."], ["Планирайте работата", "Проверете заетостта и свържете водача с подходящ курс."]],
    capabilities: ["Профили на шофьори", "Категории за правоуправление", "Документи и файлове", "Периоди на заетост", "История на курсовете", "Свързване с превозни средства"],
    image: "/assets/screens/dashboard-demo.png",
    imageAlt: "Оперативно табло на LogiTruck за планиране на ресурси и шофьори",
    faqs: [["Може ли да се отбележи, че шофьорът е зает?", "Да. Освен планираните курсове могат да се добавят отделни периоди, в които водачът не е наличен."], ["Системата проверява ли категориите?", "Категориите се съхраняват в профила и подпомагат избора, но окончателната проверка и отговорност остават на транспортната фирма."], ["Качват ли се файлове към документите?", "Да. Поддържат се защитени файлове към профилите и оперативните записи."]],
    related: ["/funkcii/izvestiya-za-srokove/", "/funkcii/upravlenie-na-kursove/", "/funkcii/upravlenie-na-avtopark/"],
  },
  {
    path: "/funkcii/izvestiya-za-srokove/",
    title: "Известия за изтичащи документи | LogiTruck",
    description: "Следете срокове на документи и сервизни дейности за шофьори, камиони и ремаркета с LogiTruck.",
    eyebrow: "Срокове и напомняния",
    h1: "Не пропускайте изтичащи документи и важни срокове",
    lead: "Съберете датите към реалния шофьор или автомобил и преглеждайте наближаващите срокове в работния си процес.",
    problem: "Календарите и бележките извън системата лесно се разминават с актуалните ресурси. Когато срокът е част от профила, проверката е по-бърза и проследима.",
    benefits: [["Срокът е до ресурса", "Няма нужда да търсите на кого принадлежи документът."], ["По-ранна реакция", "Наближаващите дати могат да бъдат прегледани преди планиране на курс."], ["По-ясна отговорност", "Екипът работи с една и съща актуална информация."]],
    steps: [["Въведете документа", "Запишете вид, валидност и свързан ресурс."], ["Преглеждайте напомнянията", "Следете наближаващите дати от системата."], ["Обновете след подновяване", "Сменете срока и приложете актуалния файл."]],
    capabilities: ["Срокове към шофьори", "Срокове към превозни средства", "Напомняния за документи", "Сервизни интервали", "История на обновяванията", "Защитени файлове"],
    image: "/assets/screens/dashboard-demo.png",
    imageAlt: "Табло на LogiTruck с оперативни известия и задачи",
    faqs: [["Изпращат ли се напомняния?", "Системата показва оперативни известия за наближаващи срокове. Конкретният канал зависи от активната конфигурация на фирмения профил."], ["Замества ли това законовата проверка?", "Не. Напомнянията подпомагат организацията, но фирмата остава отговорна за валидността и пълнотата на документите."], ["Може ли документът да се обнови?", "Да. Срокът и файлът могат да бъдат актуализирани след подновяване."]],
    related: ["/funkcii/shofyori-i-dokumenti/", "/funkcii/upravlenie-na-avtopark/", "/blog/dokumenti-na-shofyor-i-kamion/"],
  },
  {
    path: "/funkcii/razhodi-i-pechalba/",
    title: "Разходи и печалба по транспортен курс | LogiTruck",
    description: "Събирайте приходи, гориво, тол такси, фактури и други разходи и виждайте печалбата по всеки транспортен курс.",
    eyebrow: "Финансова яснота",
    h1: "Виждайте реалните разходи и печалбата по всеки курс",
    lead: "Свържете приходите и оперативните разходи с курса, вместо да сглобявате финансовия резултат ръчно след края на месеца.",
    problem: "Оборотът не показва рентабилност. Без всички преки разходи към конкретния курс печелившият маршрут или клиент може да изглежда по-добре, отколкото е.",
    benefits: [["Разходи по курс", "Гориво, пътни такси, документи и други разходи остават към конкретната операция."], ["Марж без ръчна справка", "Сравнявате приход, общ разход и резултат на едно място."], ["По-добри решения", "Анализирате резултатите по курс, клиент, маршрут и ресурс."]],
    steps: [["Запишете договорения приход", "Добавете цената и валутата към курса."], ["Свържете разходите", "Добавете фактури и оперативни суми към съответния курс."], ["Прегледайте резултата", "Използвайте обобщението и отчетите за сравнение."]],
    capabilities: ["Приход и валута по курс", "Разходни категории", "Свързани фактури", "Марж и печалба", "Обобщения по период", "Сравнение по клиент и маршрут"],
    image: "/assets/screens/dashboard-demo.png",
    imageAlt: "Финансово табло на LogiTruck с приходи, разходи и рентабилност",
    faqs: [["Кои разходи могат да се включат?", "Могат да се записват гориво, пътни такси, командировъчни, фактури и други приложими разходи според организацията на фирмата."], ["Поддържат ли се различни валути?", "Курсовете и финансовите записи имат валутна информация. Проверявайте фирмените настройки за начина на обобщаване."], ["Това счетоводен софтуер ли е?", "Не. LogiTruck е оперативна транспортна система и не замества задължителното счетоводно отчитане."]],
    related: ["/blog/pechalba-ot-transporten-kurs/", "/blog/razhod-na-kilometar/", "/funkcii/fakturi-i-plashtania/"],
  },
  {
    path: "/funkcii/fakturi-i-plashtania/",
    title: "Фактури и плащания за транспортни фирми | LogiTruck",
    description: "Организирайте приходни и разходни фактури, OCR разпознаване, падежи, плащания и връзката им с транспортните курсове.",
    eyebrow: "Фактури и вземания",
    h1: "Свържете фактурите, плащанията и транспортните курсове",
    lead: "Следете какво е фактурирано, кои разходи принадлежат към курса и кои плащания все още се очакват.",
    problem: "Фактурата без връзка с курс или клиент затруднява проверката на себестойността и събирането на вземанията.",
    benefits: [["По-малко преписване", "OCR може да извлече основни данни от разходната фактура за последваща проверка."], ["Ясни падежи", "Статусът и плащанията показват кои суми остават открити."], ["Пълна връзка", "Документът може да бъде свързан с клиент, курс и сервизен запис."]],
    steps: [["Добавете документа", "Качете файл или въведете данните на фактурата."], ["Проверете разпознаването", "Потвърдете номер, дата, доставчик, суми и данъци."], ["Свържете и следете", "Изберете курс или клиент и актуализирайте плащанията."]],
    capabilities: ["Приходни и разходни фактури", "OCR разпознаване с човешка проверка", "Падежи и статуси", "Частични и пълни плащания", "Връзка с курс и клиент", "PDF документи"],
    image: "/assets/screens/invoices-demo.png",
    imageAlt: "Екран на LogiTruck за фактури, падежи и плащания",
    faqs: [["OCR записва ли автоматично фактурата?", "Разпознаването предлага извлечени стойности, които трябва да бъдат прегледани преди окончателното записване."], ["Може ли фактура да се свърже с курс?", "Да. Това позволява разходът или приходът да участва във финансовия резултат на курса."], ["Следят ли се частични плащания?", "Да. Плащанията и оставащата сума се отразяват в статуса на фактурата."]],
    related: ["/funkcii/razhodi-i-pechalba/", "/funkcii/upravlenie-na-kursove/", "/blog/pechalba-ot-transporten-kurs/"],
  },
  {
    path: "/funkcii/cmr/",
    title: "Създаване и управление на CMR | LogiTruck",
    description: "Подгответе CMR товарителница от данните за курса, клиента, товара, превозвача и адресите и запазете документа към операцията.",
    eyebrow: "CMR без повторно въвеждане",
    h1: "Създавайте CMR товарителници от данните на курса",
    lead: "Използвайте вече въведената оперативна информация, прегледайте документа и го запазете към съответния транспортен курс.",
    problem: "Ръчното преписване на една и съща информация увеличава риска от пропуски и различия между заявката, курса и товарителницата.",
    benefits: [["По-малко повторно въвеждане", "Основните страни, адреси, товар и превозвач идват от курса."], ["Документът остава към операцията", "Екипът намира CMR там, където са маршрутът и останалите файлове."], ["Преглед преди използване", "Полетата могат да бъдат проверени и допълнени преди генериране."]],
    steps: [["Отворете курса", "Уверете се, че клиентът, адресите и товарът са попълнени."], ["Прегледайте CMR", "Потвърдете страните, превозвача, стоката и особените условия."], ["Генерирайте документа", "Създайте файла и го запазете към курса за последваща работа."]],
    capabilities: ["Данни от курса и клиента", "Изпращач и получател", "Описание на товара", "Превозвач и превозно средство", "Допълнителни условия", "Генериран документ към курса"],
    image: "/assets/screens/trips-demo.png",
    imageAlt: "Курс в LogiTruck, от който се подготвя CMR товарителница",
    faqs: [["CMR попълва ли се изцяло автоматично?", "Системата използва наличните данни, но потребителят трябва да прегледа и допълни приложимите полета преди използване."], ["Замества ли LogiTruck правната проверка на CMR?", "Не. Превозвачът носи отговорност документът да е правилен и съобразен с конкретния превоз."], ["Документът остава ли към курса?", "Да. Генерираният CMR може да бъде съхранен и намерен от оперативния запис."]],
    related: ["/blog/cmr-tovaritelnitsa-rakovodstvo/", "/funkcii/upravlenie-na-kursove/", "/funkcii/fakturi-i-plashtania/"],
  },
];

const audiencePage = {
  path: "/za-kogo/malki-transportni-firmi/",
  title: "TMS за малки транспортни фирми | LogiTruck",
  description: "Практичен TMS софтуер за малки транспортни фирми, които искат да управляват курсове, автопарк, документи, фактури и печалба без множество таблици.",
  eyebrow: "За растящи транспортни екипи",
  h1: "TMS за малки транспортни фирми без излишна сложност",
  lead: "LogiTruck събира ежедневната работа на диспечера, управителя и администрацията в една система, която следва реалния транспортен процес.",
  problem: "Когато фирмата расте, отделните Excel файлове, чатове и папки започват да дават различни отговори. Един общ оперативен запис намалява повторната работа и улеснява контрола.",
  benefits: [["Бърз общ преглед", "Курсове, ресурси, фактури и срокове са достъпни от едно табло."], ["Работа по реалния процес", "От заявката и маршрута до документите и финансовия резултат."], ["Постепенно въвеждане", "Започвате с основните модули и добавяте данните на екипа поетапно."]],
  steps: [["Регистрирайте фирмения профил", "Подайте заявка и потвърдете необходимите условия."], ["Добавете основните ресурси", "Въведете клиенти, шофьори, камиони и ремаркета."], ["Започнете с реален курс", "Проследете целия поток и настройте начина на работа на екипа."]],
  capabilities: ["Курсове и календар", "Клиенти и маршрути", "Шофьори и автопарк", "Документи и срокове", "Фактури и плащания", "Разходи, марж и отчети"],
  image: "/assets/screens/dashboard-demo.png",
  imageAlt: "Начално табло на LogiTruck за малка транспортна фирма",
  faqs: [["За колко камиона е подходящ LogiTruck?", "Системата е предназначена за транспортни екипи, които искат централизирана оперативна работа. Подходящият план се определя според реалните ресурси и нужди."], ["Трябва ли да прехвърлим всичко наведнъж?", "Не. Практичният подход е да започнете с активните клиенти, ресурси и курсове и постепенно да добавите останалите данни."], ["Има ли безплатен тест?", "Да. След одобрение на регистрацията тестовият план е за един месец и не изисква безсрочно обвързване."]],
  related: ["/bezplaten-test/", "/funkcii/upravlenie-na-kursove/", "/blog/excel-ili-transporten-softuer/"],
};

const articles = [
  {
    path: "/blog/pechalba-ot-transporten-kurs/",
    title: "Как се изчислява печалбата от транспортен курс | LogiTruck",
    description: "Практична формула за приход, преки и разпределени разходи, печалба и марж при международен или вътрешен транспортен курс.",
    h1: "Как се изчислява реалната печалба от транспортен курс",
    intro: "Положителната разлика между навлото и горивото не е реалната печалба. За надежден резултат трябва да включите всички разходи, които курсът е предизвикал, и подходящ дял от постоянните разходи.",
    sections: [
      ["1. Започнете с нетния приход", ["Използвайте договорения приход без възстановими данъци и суми, които само преминават през фирмата. Ако плащането е в друга валута, запишете използвания курс и датата на преизчисление.", "Приход от курса = договорено навло + допълнително договорени услуги − отстъпки и корекции."]],
      ["2. Съберете преките разходи", ["Включете гориво, тол такси, фериботи, тунели, паркинги, командировъчни, разходи за конкретния товар, претоварване и други суми, възникнали заради курса.", "Не използвайте средна стойност, когато разполагате с реална фактура или отчет за конкретния курс."]],
      ["3. Добавете разхода за ресурсите", ["Тук влизат възнаграждението на водача за периода, амортизацията или лизингът, застраховките, гумите и сервизният разход на километър. Методът трябва да е еднакъв за всички курсове, за да могат резултатите да се сравняват."]],
      ["4. Изчислете печалбата и маржа", ["Печалба = нетен приход − преки разходи − разпределени разходи.", "Марж (%) = печалба ÷ нетен приход × 100. Маржът показва каква част от прихода остава след включените разходи."]],
      ["5. Сравнявайте по еднакви правила", ["Един курс може да е печеливш, но да блокира ресурс за твърде дълго. Затова сравнявайте и печалба на километър, на ден, по клиент и по маршрут.", "LogiTruck свързва приходите и разходите с курса, така че правилата за отчитане да се прилагат последователно."]],
    ],
    takeaway: "Най-важното е всеки разход да има ясен източник и да не се пропуска само защото не е платен в деня на курса.",
    related: ["/funkcii/razhodi-i-pechalba/", "/blog/razhod-na-kilometar/"],
  },
  {
    path: "/blog/razhod-na-kilometar/",
    title: "Разход на километър за камион: практична формула | LogiTruck",
    description: "Как да изчислите разхода на километър за камион с гориво, тол такси, водач, лизинг, сервиз, гуми, застраховки и празен пробег.",
    h1: "Разход на километър: кои транспортни разходи трябва да включите",
    intro: "Разходът на километър е полезен само ако формулата включва както променливите, така и постоянните разходи и използва реалния общ пробег, включително празните километри.",
    sections: [
      ["Променливи разходи", ["Горивото, AdBlue, пътните такси, фериботите и част от сервизните разходи се променят с пробега и маршрута. Използвайте реален среден разход и актуална цена, а не единично зареждане."]],
      ["Постоянни и периодични разходи", ["Лизингът, застраховките, данъците, заплатите, софтуерът и администрацията трябва да се разпределят върху реалистичен годишен или месечен пробег.", "Ако планираният пробег е завишен, изчисленият разход на километър ще изглежда изкуствено нисък."]],
      ["Празен пробег", ["Цената на платения километър трябва да покрива и придвижването без товар. Изчислявайте общ разход ÷ всички километри, а при офериране разпределяйте празния пробег към съответната работа."]],
      ["Примерна формула", ["Разход на километър = всички разходи за периода ÷ общ реален пробег за периода.", "За конкретен курс добавете маршрутните тол такси и особените разходи отделно, вместо да ги скривате в обща средна стойност."]],
      ["Колко често да обновявате", ["Следете горивото и пътните такси поне месечно, а постоянните разходи — при всяка промяна на договор, лизинг или възнаграждение. Сравнявайте прогнозата с приключените курсове."]],
    ],
    takeaway: "Добрата ставка не започва от цената на конкурента, а от вашия проверим разход и необходимия марж.",
    related: ["/funkcii/razhodi-i-pechalba/", "/blog/pechalba-ot-transporten-kurs/"],
  },
  {
    path: "/blog/cmr-tovaritelnitsa-rakovodstvo/",
    title: "CMR товарителница: практично ръководство | LogiTruck",
    description: "Практично ръководство за данните в CMR товарителницата, проверките преди подписване и организирането на документа към транспортния курс.",
    h1: "CMR товарителница: практично ръководство за подготовка и проверка",
    intro: "CMR товарителницата придружава международния автомобилен превоз и описва страните, стоката и важните условия. Тя трябва да отразява конкретния превоз, а не да се попълва механично по стар образец.",
    sections: [
      ["Подгответе данните предварително", ["Проверете изпращача, получателя, мястото и датата на товарене, мястото на доставка, превозвача, регистрационните номера и описанието на стоката."]],
      ["Опишете товара точно", ["Посочете брой колети, вид опаковка, маркировка, брутно тегло и приложимите специални условия. При опасни товари използвайте изискваното ADR описание и документите за конкретния товар."]],
      ["Проверете различията", ["Данните в заявката, фактурата, опаковъчния лист и CMR трябва да бъдат съгласувани. Ако има забележка за състоянието или количеството, тя трябва да бъде отразена преди подписване."]],
      ["Подписи и екземпляри", ["Проверете кой подписва от името на изпращача, превозвача и получателя и как се разпределят екземплярите. Съхранявайте документа според фирмените и законовите изисквания."]],
      ["Използвайте автоматизация с човешка проверка", ["Софтуерът може да пренесе наличните данни от курса и клиента, но отговорният служител трябва да провери документа спрямо реалния товар и договорените условия."]],
    ],
    takeaway: "Автоматизацията намалява преписването; тя не отменя проверката на документа и отговорността на страните по превоза.",
    related: ["/funkcii/cmr/", "/funkcii/upravlenie-na-kursove/"],
  },
  {
    path: "/blog/dokumenti-na-shofyor-i-kamion/",
    title: "Документи на шофьор и камион: практически чеклист | LogiTruck",
    description: "Практичен организационен чеклист за документи на професионален шофьор, камион, ремарке, товар и международен транспорт.",
    h1: "Документи на шофьора и камиона: организационен чеклист",
    intro: "Точният комплект зависи от държавите, товара, превозното средство и вида на превоза. Този списък е организационна отправна точка, а не правен съвет или заместител на проверката на приложимите правила.",
    sections: [
      ["Документи на водача", ["Проверявайте валидното свидетелство за управление и необходимите категории, карта за квалификация, карта за дигитален тахограф, лични документи и приложимите удостоверения за конкретния превоз."]],
      ["Документи на камиона и ремаркето", ["Организирайте регистрационни документи, технически прегледи, застраховки, разрешителни и доказателства за съответствие според превозното средство и маршрута."]],
      ["Документи за товара", ["Транспортна заявка, CMR, фактура, опаковъчен лист, сертификати и специални документи трябва да съответстват на реалния товар. ADR и температурните превози имат допълнителни изисквания."]],
      ["Проверка преди тръгване", ["Не проверявайте само дали файлът съществува. Проверете валидност, правилен регистрационен номер, държави по маршрута, четливост и наличност на изисквания оригинал."]],
      ["Следене на сроковете", ["Записвайте срока към конкретния водач или автомобил, определете отговорник и време за реакция. След подновяване архивирайте стария документ и обновете активния запис."]],
    ],
    takeaway: "Най-надеждният чеклист е свързан с реалния ресурс, маршрут и товар и се проверява преди всяко назначаване.",
    related: ["/funkcii/izvestiya-za-srokove/", "/funkcii/shofyori-i-dokumenti/"],
  },
  {
    path: "/blog/excel-ili-transporten-softuer/",
    title: "Excel или софтуер за транспортна фирма | LogiTruck",
    description: "Сравнение между Excel и специализиран транспортен софтуер за курсове, ресурси, документи, фактури, срокове и рентабилност.",
    h1: "Excel или специализиран софтуер за управление на транспортна фирма",
    intro: "Excel е полезен и гъвкав инструмент. Проблемът започва, когато едни и същи данни се копират в много файлове и различните хора работят с различна версия.",
    sections: [
      ["Кога Excel е достатъчен", ["При малък брой редки курсове, един потребител и прост отчет добре подготвена таблица може да бъде напълно практична. Тя изисква ясна структура, резервни копия и дисциплина."]],
      ["Кога се появява оперативен риск", ["Сигналите са дублиране на клиенти и адреси, ръчно прехвърляне към фактури, пропуснати срокове, конфликтни версии и невъзможност да се види кой ресурс е зает."]],
      ["Какво добавя специализираната система", ["TMS свързва курса с клиента, маршрута, водача, автомобила, документите, фактурите и резултата. Промяната на едно място е видима в свързания процес."]],
      ["Не мигрирайте хаоса", ["Преди въвеждане изчистете дублираните клиенти, определете отговорници и решете кои полета са задължителни. Започнете с активните данни, вместо с целия архив."]],
      ["Как да измерите ефекта", ["Следете времето за създаване на курс, броя корекции, просрочените документи, срока до фактуриране и дела на курсовете с пълен финансов отчет."]],
    ],
    takeaway: "Преминаването към софтуер има смисъл, когато цената на повторната работа и липсата на обща картина надхвърлят удобството на отделната таблица.",
    related: ["/za-kogo/malki-transportni-firmi/", "/bezplaten-test/"],
  },
];

const allFeatures = [...featurePages, audiencePage];
const byPath = new Map([...allFeatures, ...articles].map((page) => [page.path, page]));

function esc(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function header() {
  return `<header class="site-header content-header" data-header>
    <div class="shell header-inner">
      <a class="brand" href="/" aria-label="LogiTruck — начало"><img src="/logo black.svg" alt="" width="46" height="42"><span>LogiTruck</span></a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="primary-navigation" aria-label="Отвори менюто" data-menu-toggle><span></span><span></span><span></span></button>
      <nav id="primary-navigation" class="primary-nav" aria-label="Основна навигация" data-menu>
        <a href="/#oferta">Оферта</a><a href="/funkcii/upravlenie-na-kursove/">Функции</a><a href="/za-kogo/malki-transportni-firmi/">За кого</a><a href="/blog/">Ръководства</a><a href="/#roi">Калкулатор</a>
      </nav>
      <div class="header-actions"><a class="text-link" href="${appOrigin}/login">Вход</a><a class="button button-small button-primary" href="/bezplaten-test/" data-analytics-event="trial_cta_click">Безплатен тест</a></div>
    </div>
  </header>`;
}

function footer() {
  return `<footer class="site-footer">
    <div class="shell footer-grid">
      <div class="footer-brand"><a class="brand brand-light" href="/"><img src="/logo white.svg" alt="" width="46" height="42"><span>LogiTruck</span></a><p>Софтуер за транспортна фирма — от курс до печалба.</p></div>
      <div><h2>Функции</h2><a href="/#oferta">Оферта 2026</a><a href="/funkcii/upravlenie-na-kursove/">Курсове</a><a href="/funkcii/upravlenie-na-avtopark/">Автопарк</a><a href="/funkcii/fakturi-i-plashtania/">Фактури</a><a href="/funkcii/cmr/">CMR</a></div>
      <div><h2>Ресурси</h2><a href="/blog/">Ръководства</a><a href="/za-kogo/malki-transportni-firmi/">За малки фирми</a><a href="/bezplaten-test/">Безплатен тест</a><button class="footer-link-button" type="button" data-cookie-settings>Настройки за бисквитки</button></div>
      <div><h2>Контакт</h2><a href="mailto:metodiev@lumina-88.com">metodiev@lumina-88.com</a><a href="tel:+359892374768" data-analytics-event="phone_click">+359&nbsp;892&nbsp;374&nbsp;768</a><span>Тутракан, България</span></div>
    </div>
    <div class="shell footer-bottom"><p>© 2026 „ЛУМИНА 88“ ЕООД. Всички права запазени.</p><div><a href="${appOrigin}/terms-of-use">Условия</a><a href="${appOrigin}/privacy-policy">Поверителност</a></div></div>
  </footer>`;
}

function documentShell({ title, description, path, body, schema, type = "website" }) {
  const canonical = `${canonicalOrigin}${path}`;
  body = body
    .replaceAll("0892 374 768", "0892&nbsp;374&nbsp;768")
    .replaceAll("Обадете се: 0892&nbsp;", "Обадете&nbsp;се:&nbsp;0892&nbsp;")
    .replaceAll('<aside class="takeaway">', '<aside class="takeaway" aria-label="Практичен извод">')
    .replaceAll('<aside class="article-aside">', '<aside class="article-aside" aria-label="Свързани страници">');
  const graph = [
    { "@type": "Organization", "@id": `${canonicalOrigin}/#organization`, name: "ЛУМИНА 88 ЕООД", alternateName: "LogiTruck", url: `${canonicalOrigin}/`, logo: `${canonicalOrigin}/logo%20black.svg`, email: "metodiev@lumina-88.com", telephone: "+359892374768", address: { "@type": "PostalAddress", addressLocality: "Тутракан", addressCountry: "BG" } },
    { "@type": "WebSite", "@id": `${canonicalOrigin}/#website`, url: `${canonicalOrigin}/`, name: "LogiTruck", inLanguage: "bg-BG", publisher: { "@id": `${canonicalOrigin}/#organization` } },
    ...(schema || []),
  ];
  return `<!doctype html>
<html lang="bg"><head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="theme-color" content="#241144">
  <link rel="canonical" href="${canonical}">
  <meta property="og:type" content="${type}"><meta property="og:locale" content="bg_BG"><meta property="og:site_name" content="LogiTruck"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${canonical}"><meta property="og:image" content="${canonicalOrigin}/assets/screens/dashboard-demo.png">
  <meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${canonicalOrigin}/assets/screens/dashboard-demo.png">
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
  <link rel="stylesheet" href="/styles.css?v=20261221-1"><link rel="stylesheet" href="/content.css?v=20261221-1">
  <script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c")}</script>
</head><body>
  <div class="promo-bar" data-promo-bar data-promo-only hidden>
    <div class="shell promo-bar-inner">
      <p><strong>99 €/месец</strong><span class="promo-bar-text"> за целия автопарк при годишен договор</span> <span class="promo-bar-days" data-promo-bar-days></span></p>
      <a href="/#oferta" data-analytics-event="promo_bar_click">Виж офертата <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
      <button type="button" class="promo-bar-close" data-promo-bar-close aria-label="Скрий лентата"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
    </div>
  </div>
  <a class="skip-link" href="#main-content">Към основното съдържание</a>${header()}
  <main id="main-content">${body}</main>${footer()}
  <script src="/analytics.js?v=20261221-1" defer></script><script src="/promo.js?v=20261221-1" defer></script><script src="/content.js?v=20261221-1" defer></script>
</body></html>`;
}

function breadcrumbs(items, current) {
  return `<nav class="breadcrumbs" aria-label="Навигационна пътека"><a href="/">Начало</a>${items.map(([label, href]) => `<span aria-hidden="true">/</span><a href="${href}">${label}</a>`).join("")}<span aria-hidden="true">/</span><span aria-current="page">${esc(current)}</span></nav>`;
}

function relatedCards(paths) {
  return paths.map((path) => {
    const item = byPath.get(path);
    return `<a class="related-card" href="${path}"><strong>${esc(item?.h1 || item?.title || path)}</strong><span>Прочетете повече <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></span></a>`;
  }).join("");
}

function featureHtml(page) {
  const canonical = `${canonicalOrigin}${page.path}`;
  const schema = [
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Начало", item: `${canonicalOrigin}/` }, { "@type": "ListItem", position: 2, name: page.path.startsWith("/za-kogo/") ? "За кого" : "Функции", item: page.path.startsWith("/za-kogo/") ? `${canonicalOrigin}/za-kogo/malki-transportni-firmi/` : `${canonicalOrigin}/funkcii/upravlenie-na-kursove/` }, { "@type": "ListItem", position: 3, name: page.h1, item: canonical }] },
    { "@type": "SoftwareApplication", name: "LogiTruck", applicationCategory: "BusinessApplication", operatingSystem: "Web", url: canonical, description: page.description, provider: { "@id": `${canonicalOrigin}/#organization` } },
  ];
  const body = `<section class="content-hero"><div class="shell">${breadcrumbs([], page.eyebrow)}<div class="content-hero-grid"><div><p class="eyebrow eyebrow-light">${esc(page.eyebrow)}</p><h1>${esc(page.h1)}</h1><p class="content-lead">${esc(page.lead)}</p><div class="hero-actions"><a class="button button-accent" href="/bezplaten-test/" data-analytics-event="trial_cta_click">Започнете 1 месец безплатен тест</a><a class="button button-ghost" href="tel:+359892374768" data-analytics-event="phone_click">Обадете се: 0892 374 768</a></div></div><div class="content-hero-panel"><span class="content-icon"><i class="fa-solid fa-truck-fast" aria-hidden="true"></i></span><strong>Един свързан работен процес</strong><p>Данните се въвеждат веднъж и остават към реалния курс, ресурс или документ.</p></div></div></div></section>
  <section class="content-section"><div class="shell narrow"><p class="eyebrow">Проблемът</p><h2>По-малко ръчно прехвърляне. Повече ясна информация.</h2><p class="section-intro">${esc(page.problem)}</p></div><div class="shell card-grid">${page.benefits.map(([title, text], index) => `<article class="benefit-card"><span>0${index + 1}</span><h3>${esc(title)}</h3><p>${esc(text)}</p></article>`).join("")}</div></section>
  <section class="content-section section-soft"><div class="shell content-split"><div><p class="eyebrow">Как работи</p><h2>От информацията до завършената задача</h2><ol class="process-list">${page.steps.map(([title, text], index) => `<li><span>${index + 1}</span><div><h3>${esc(title)}</h3><p>${esc(text)}</p></div></li>`).join("")}</ol></div><figure class="product-figure"><img src="${page.image}" alt="${esc(page.imageAlt)}" width="1440" height="900" loading="lazy"><figcaption>${esc(page.imageAlt)}</figcaption></figure></div></section>
  <section class="content-section"><div class="shell content-split capabilities"><div><p class="eyebrow">Конкретни възможности</p><h2>Какво получавате в LogiTruck</h2><p>Функциите са описани според текущия production продукт, без обещания за несъществуващо GPS позициониране или автоматични решения без човешка проверка.</p></div><ul class="check-grid">${page.capabilities.map((item) => `<li><i class="fa-solid fa-check" aria-hidden="true"></i>${esc(item)}</li>`).join("")}</ul></div></section>
  <section class="content-section section-soft"><div class="shell narrow"><p class="eyebrow">Често задавани въпроси</p><h2>Практични отговори преди да започнете</h2><div class="faq-list">${page.faqs.map(([question, answer]) => `<details><summary>${esc(question)}</summary><p>${esc(answer)}</p></details>`).join("")}</div></div></section>
  <section class="content-section"><div class="shell"><p class="eyebrow">Свързани теми</p><h2>Продължете към следващата част от процеса</h2><div class="related-grid">${relatedCards(page.related)}</div></div></section>
  <section class="content-cta"><div class="shell"><h2>Вижте как LogiTruck работи с реалния процес на вашата фирма</h2><p>Регистрирайте фирмен профил и започнете едномесечния тест след одобрение.</p><a class="button button-accent" href="/bezplaten-test/" data-analytics-event="trial_cta_click">Започнете безплатен тест</a></div></section>`;
  return documentShell({ title: page.title, description: page.description, path: page.path, body, schema });
}

function articleHtml(article) {
  const canonical = `${canonicalOrigin}${article.path}`;
  const schema = [
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Начало", item: `${canonicalOrigin}/` }, { "@type": "ListItem", position: 2, name: "Ръководства", item: `${canonicalOrigin}/blog/` }, { "@type": "ListItem", position: 3, name: article.h1, item: canonical }] },
    { "@type": "BlogPosting", headline: article.h1, description: article.description, datePublished: published, dateModified: published, inLanguage: "bg-BG", mainEntityOfPage: canonical, author: { "@id": `${canonicalOrigin}/#organization` }, publisher: { "@id": `${canonicalOrigin}/#organization` } },
  ];
  const body = `<article><header class="article-hero"><div class="shell narrow">${breadcrumbs([["Ръководства", "/blog/"]], article.h1)}<p class="eyebrow eyebrow-light">Практично ръководство</p><h1>${esc(article.h1)}</h1><p class="content-lead">${esc(article.intro)}</p><p class="article-meta">Публикувано на 23 август 2026 г. · Прегледано от екипа на LogiTruck</p></div></header><div class="shell article-layout"><div class="article-body">${article.sections.map(([heading, paragraphs]) => `<section><h2>${esc(heading)}</h2>${paragraphs.map((p) => `<p>${esc(p)}</p>`).join("")}</section>`).join("")}<aside class="takeaway"><strong>Практичен извод</strong><p>${esc(article.takeaway)}</p></aside><p class="article-disclaimer">Материалът е с информационна цел. Проверявайте приложимите договорни, счетоводни и законови изисквания за конкретния превоз и фирма.</p></div><aside class="article-aside"><strong>Свързани страници</strong>${article.related.map((path) => { const page = byPath.get(path); return `<a href="${path}">${esc(page?.h1 || page?.title || path)}</a>`; }).join("")}<a class="button button-primary" href="/bezplaten-test/" data-analytics-event="trial_cta_click">Изпробвайте LogiTruck</a></aside></div></article>`;
  return documentShell({ title: article.title, description: article.description, path: article.path, body, schema, type: "article" });
}

function blogIndexHtml() {
  const path = "/blog/";
  const body = `<section class="content-hero compact"><div class="shell narrow">${breadcrumbs([], "Ръководства")}<p class="eyebrow eyebrow-light">Практични ресурси</p><h1>Ръководства за управление на транспортна фирма</h1><p class="content-lead">Проверими формули, организационни чеклисти и практически обяснения за курсове, документи и транспортни финанси.</p></div></section><section class="content-section"><div class="shell article-grid">${articles.map((article) => `<article class="article-card"><p>Ръководство</p><h2><a href="${article.path}">${esc(article.h1)}</a></h2><p>${esc(article.description)}</p><a href="${article.path}">Прочетете ръководството <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></article>`).join("")}</div></section>`;
  return documentShell({ title: "Практични ръководства за транспортни фирми | LogiTruck", description: "Практични ръководства за печалба и разход на курс, CMR, документи и организация на малка транспортна фирма.", path, body, schema: [{ "@type": "CollectionPage", name: "Ръководства за транспортни фирми", url: `${canonicalOrigin}${path}`, inLanguage: "bg-BG" }] });
}

function trialHtml() {
  const path = "/bezplaten-test/";
  const body = `<section class="content-hero"><div class="shell">${breadcrumbs([], "Безплатен тест")}<div class="content-hero-grid"><div><p class="eyebrow eyebrow-light">Един месец за реална проверка</p><h1>Започнете едномесечен безплатен тест на LogiTruck</h1><p class="content-lead">Създайте фирмен профил, преминете проверката за регистрация и изпробвайте системата с вашите реални курсове и ресурси.</p><div class="hero-actions"><a class="button button-accent" href="${appOrigin}/register" data-analytics-event="registration_click">Към регистрацията</a><a class="button button-ghost" href="tel:+359892374768" data-analytics-event="phone_click">Обадете се: 0892 374 768</a></div></div><div class="content-hero-panel"><span class="content-icon"><i class="fa-solid fa-calendar-check" aria-hidden="true"></i></span><strong>1 месец тестов план</strong><p>Периодът започва след одобряване на фирмения профил. Условията и крайната дата се виждат в приложението.</p></div></div></div></section><section class="content-section"><div class="shell card-grid">${[["1", "Регистрация", "Въведете фирмени данни, администратор и приемете условията."], ["2", "Проверка", "Профилът се преглежда преди активиране на тестовата среда."], ["3", "Реална работа", "Добавете клиенти, ресурси и курсове и оценете целия процес."]].map(([n, t, p]) => `<article class="benefit-card"><span>0${n}</span><h2>${t}</h2><p>${p}</p></article>`).join("")}</div></section><section class="content-section section-soft"><div class="shell narrow"><h2>Какво да подготвите</h2><ul class="check-grid"><li><i class="fa-solid fa-check"></i>Основни фирмени данни</li><li><i class="fa-solid fa-check"></i>Един активен клиент и маршрут</li><li><i class="fa-solid fa-check"></i>Камион, ремарке и шофьор</li><li><i class="fa-solid fa-check"></i>Примерен приключен курс за сравнение</li></ul><p class="trial-note">Безплатният тест не е счетоводна, правна или транспортна консултация. Реалният достъп и приложимите условия се показват при регистрацията и в профила.</p></div></section>`;
  return documentShell({ title: "Безплатен едномесечен тест на LogiTruck", description: "Регистрирайте транспортната си фирма и започнете едномесечен тест на LogiTruck след одобрение на профила.", path, body, schema: [{ "@type": "WebPage", name: "Безплатен тест на LogiTruck", url: `${canonicalOrigin}${path}` }] });
}

const outputs = [
  ...allFeatures.map((page) => [page.path, featureHtml(page)]),
  ...articles.map((article) => [article.path, articleHtml(article)]),
  ["/blog/", blogIndexHtml()],
  ["/bezplaten-test/", trialHtml()],
];

for (const [path, html] of outputs) {
  const target = join(root, path.slice(1), "index.html");
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, `${html}\n`, "utf8");
}

const sitemapPaths = ["/", ...outputs.map(([path]) => path)];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapPaths.map((path) => `  <url><loc>${canonicalOrigin}${path}</loc><lastmod>${path === "/" ? "2026-12-21" : published}</lastmod></url>`).join("\n")}\n</urlset>\n`;
await writeFile(join(root, "sitemap.xml"), sitemap, "utf8");

console.log(`Generated ${outputs.length} content pages and sitemap.xml`);
