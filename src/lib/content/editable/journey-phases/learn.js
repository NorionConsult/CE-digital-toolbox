import { defineJourneyPhasePage } from '../../technical/journey-phase-page-utils.js';

/*
  PHASE 1: LEARN
  The editable blocks below follow the same order as the website page.
  Keep sectionId and id values unchanged because they connect page links.
*/

/* 1. HOME PAGE PHASE CARD AND PHASE HERO */
const phaseCard = {
  number: '01',
  slug: 'learn',
  shortName: { en: 'Phase 1', uk: 'Етап 1', ro: 'Etapa 1', hy: 'Փուլ 1' },
  title: { en: 'Learn', uk: 'Навчання', ro: 'Învață', hy: 'Ծանոթանալ' },
  colourClass: 'phase-card-green',
  description: {
    en: 'Introduces key Circular Economy (CE) and Resource Efficient and Cleaner Production (RECP) concepts, terms, and models to understand the benefits, risks, and potential of circular economy, without prior knowledge.',
    uk: 'Знайомить з ключовими поняттями, термінами та моделями циркулярної економіки (CE) і ресурсоефективного та чистого виробництва (RECP), щоб зрозуміти переваги, ризики й потенціал циркулярної економіки без попередніх знань.',
    ro: 'Introduce concepte, termeni și modele-cheie de economie circulară (CE) și producție eficientă din punctul de vedere al resurselor și mai curată (RECP), pentru a înțelege beneficiile, riscurile și potențialul economiei circulare fără cunoștințe anterioare.',
    hy: 'Ներկայացնում է շրջանաձեւ տնտեսության (CE) եւ ռեսուրսաարդյունավետ ու մաքուր արտադրության (RECP) հիմնական գաղափարները, տերմիններն ու մոդելները՝ օգնելով հասկանալ շրջանաձեւ տնտեսության օգուտները, ռիսկերը եւ ներուժը՝ առանց նախնական գիտելիքների։'
  }
};

const hero = {
  intro: {
    en: 'This phase introduces the core concepts behind circular economy and resource efficient cleaner production. It is intended as a starting point for those who need a shared language and overview before selecting specific tools.',
    uk: 'Цей етап знайомить з ключовими концепціями циркулярної економіки та ресурсоефективного й чистого виробництва. Він слугує відправною точкою для тих, кому потрібно розібратися в базових термінах і отримати загальний огляд перед вибором конкретних інструментів.',
    ro: 'Această etapă introduce conceptele de bază ale economiei circulare și ale producției mai curate și eficiente în utilizarea resurselor. Este un punct de pornire pentru cei care au nevoie de un limbaj comun și o privire de ansamblu înainte de a alege instrumente specifice.',
    hy: 'Այս փուլը ներկայացնում է շրջանաձեւ տնտեսության եւ ռեսուրսաարդյունավետ մաքուր արտադրության հիմնական գաղափարները։ Այն մեկնարկային կետ է նրանց համար, ովքեր նախքան կոնկրետ գործիքներ ընտրելը կարիք ունեն ընդհանուր լեզվի եւ ակնարկի։'
  },
  icon: '/icons/phase-icons/icon-learn.png',
  iconAlt: { en: 'Learn phase icon', uk: 'Іконка фази Навчання', ro: 'Pictograma fazei Învață', hy: 'Սովորել փուլի պատկերակ' },
  hideSectionNavigation: true,
  hidePathwayCards: true
};

/* 2. HERO SECTION BUTTONS
  Hidden for Phase 1 for now. Add buttons here later if this page needs
  quick links in the hero again.
*/
/** @type {{ sectionId: string; label: string }[]} */
const sectionButtons = [];

/* 3. PHASE OVERVIEW
  Pathway cards are hidden for Phase 1. Keep `cards` empty unless the cards
  should be shown again later.
*/
const pathwaySection = {
  title: {
    en: 'Are you new to circular economy?',
    uk: 'Тільки починаєте знайомство з циркулярною економікою?',
    ro: 'Ești la început cu economia circulară?',
    hy: 'Դուք նո՞ր եք ծանոթանում շրջանաձեւ տնտեսությանը։'
  },
  /*
    Edit the phase overview text here.
    Each quoted line inside the brackets becomes one paragraph on the page.
  */
  paragraphs: [
    {
      en: 'If you are new to Circular Economy (CE) and Resource Efficient and Cleaner Production (RECP) concepts, you can first and foremost familiarise yourself with the terminology and foundational principles. This section will provide you with a selection of introductory courses to get a comprehensive introduction to the key concepts.',
      uk: 'Якщо Ви новачок у темах циркулярної економіки (ЦЕ) та ресурсоефективного й чистого виробництва (РЕЧВ), спершу варто опанувати термінологію та базові принципи. У цьому розділі зібрано добірку вступних курсів, які допоможуть отримати ґрунтовне уявлення про ключові поняття.',
      ro: 'Dacă ești la început cu conceptele de economie circulară (CE) și producție eficientă din punctul de vedere al resurselor și mai curată (RECP), primul pas este să te familiarizezi cu terminologia și principiile de bază. Această secțiune îți oferă cursuri introductive pentru o înțelegere mai completă a conceptelor-cheie.',
      hy: 'Եթե նոր եք ծանոթանում շրջանաձեւ տնտեսության (CE) եւ ռեսուրսաարդյունավետ ու մաքուր արտադրության (RECP) գաղափարներին, նախ ծանոթացեք տերմինաբանությանը եւ հիմնարար սկզբունքներին։ Այս բաժնում ներկայացված են ներածական դասընթացներ, որոնք կօգնեն ամբողջական պատկերացում կազմել հիմնական գաղափարների մասին։'
    },
    {
      en: 'Afterwards, you can explore the practical tools and resources available to support your circular economy journey by following to the next phase in this Circular Economy Toolbox, exploring relevant sectors or accessing the tools and resources directly. The phases are designed to be flexible, allowing you to navigate through the content based on your specific needs and interests. Before you start, review your understanding of circular economy vs. linear economy.',
      uk: 'Після цього Ви зможете перейти до практичних інструментів і ресурсів для підтримки вашого циркулярного переходу: перейти до наступного етапу в цьому цифровому інструментарії, переглянути матеріали для вашої галузі або відкрити потрібні рішення безпосередньо в каталозі. Етапи розроблені гнучкими, що дає змогу обирати траєкторію відповідно до ваших потреб та інтересів. Перед початком пропонуємо порівняти принципи циркулярної та лінійної економіки.',
      ro: 'Apoi poți explora instrumentele și resursele practice care sprijină parcursul tău către economia circulară: mergând la etapa următoare, explorând sectoarele relevante sau accesând direct catalogul de instrumente. Etapele sunt flexibile, astfel încât să poți naviga în funcție de nevoile și interesele tale. Înainte de a începe, analizează diferența dintre economia circulară și economia liniară.',
      hy: 'Այնուհետեւ կարող եք ուսումնասիրել գործնական գործիքներն ու ռեսուրսները՝ անցնելով հաջորդ փուլին, դիտելով համապատասխան ոլորտները կամ անմիջապես բացելով գործիքների կատալոգը։ Փուլերը ճկուն են, որպեսզի կարողանաք շարժվել ձեր կարիքներին եւ հետաքրքրություններին համապատասխան։ Սկսելուց առաջ վերանայեք շրջանաձեւ եւ գծային տնտեսության տարբերությունը։'
    }
  ],
  /*
    Add extra blocks below the overview text here.
    Each subsection can have a subtitle, paragraph text and one optional image.
  */
  subsections: [
    {
      title: { en: 'Linear vs. circular', uk: 'Лінійна чи циркулярна економіка', ro: 'Linear versus circular', hy: 'Գծային եւ շրջանաձեւ' },
      paragraphs: [
        {
          en: 'In contrast to a linear economy, which follows a “take, make, dispose” model, a circular economy aims to keep resources in use for as long as possible and minimise waste, environmental degradation, and climate impacts.',
          uk: 'На відміну від лінійної економіки, що працює за принципом «Візьми–зроби–викинь», циркулярна економіка прагне утримувати ресурси в обігу якомога довше та звести до мінімуму утворення відходів, навантаження на довкілля і вплив на клімат.',
          ro: 'Spre deosebire de economia liniară, care urmează modelul „extrage, produce, aruncă”, economia circulară urmărește menținerea resurselor și materialelor în circuit cât mai mult timp, reducând în același timp generarea de deșeuri, presiunea asupra mediului și impactul asupra climei.',
          hy: 'Ի տարբերություն գծային տնտեսության, որը հետեւում է «վերցնել, արտադրել, թափել» մոդելին, շրջանաձեւ տնտեսությունը ձգտում է ռեսուրսները հնարավորինս երկար պահել օգտագործման մեջ եւ նվազեցնել թափոնները, շրջակա միջավայրի դեգրադացիան ու կլիմայական ազդեցությունները։'
        },
        {
          en: "A widely used way of illustrating the circular economy is the Ellen MacArthur Foundation’s **butterfly diagram** (shown below). The diagram depicts two main cycles, technical and biological, and shows how products, materials, and resources can circulate from use and consumption back into production processes, reducing waste and optimising resource use. || If you want to learn more, see the eLearning courses below to continue learning about the basic concepts of circular economy and resource efficiency.",
          uk: 'Загальновизнаним способом візуалізації циркулярної економіки вважається«діаграма метелика» Фонду Еллен Макартур (подана нижче). Вона ілюструє два головні цикли – технічний і біологічний – та пояснює, як продукція, матеріали й ресурси можуть повертатися зі стадії використання та споживання назад у виробничі процеси, скорочуючи відходи й оптимізуючи використання сировини.|| Щоб дізнатися більше, перегляньте запропоновані нижче онлайн-курси з базових концепцій циркулярної економіки та ресурсоефективності.',
          ro: 'O modalitate des folosită pentru a ilustra economia circulară este **diagrama fluture** a Fundației Ellen MacArthur (prezentată mai jos). Diagrama arată două cicluri principale, tehnic și biologic, și explică modul în care produsele, materialele și resursele pot circula de la utilizare și consum înapoi în procesele de producție, reducând deșeurile și optimizând utilizarea resurselor. || Pentru a afla mai multe, vezi cursurile eLearning de mai jos despre conceptele de bază ale economiei circulare și eficienței resurselor.',
          hy: 'Շրջանաձեւ տնտեսությունը պատկերելու տարածված ձեւերից է Էլեն ՄակԱրթուր հիմնադրամի **թիթեռի դիագրամը** (ստորեւ)։ Այն ներկայացնում է երկու հիմնական շրջափուլ՝ տեխնիկական եւ կենսաբանական, եւ ցույց է տալիս, թե ինչպես կարող են ապրանքները, նյութերն ու ռեսուրսները օգտագործումից եւ սպառումից վերադառնալ արտադրական գործընթացներ՝ նվազեցնելով թափոնները եւ օպտիմալացնելով ռեսուրսների օգտագործումը։ || Ավելին իմանալու համար դիտեք ստորեւ ներկայացված էլեկտրոնային դասընթացները շրջանաձեւ տնտեսության եւ ռեսուրսաարդյունավետության հիմնական գաղափարների վերաբերյալ։'
        }
      ],
      image: {
        /*
          BUTTERFLY DIAGRAM TRANSLATIONS:
          Upload translated artwork to static/phase-content/phase-1/, for example
          Butterfly-diagram-UK.png, Butterfly-diagram-RO.png or Butterfly-diagram-HY.png.
          Update only the matching language's `src` path below. SVG files also work:
          use the actual filename and extension. Leave the English path in place
          until the translated file is available. Omit static/ from these links.
        */
        src: {
          en: '/phase-content/phase-1/Butterfly-diagram-EN.png',
          uk: '/phase-content/phase-1/Butterfly-diagram-EN.png',
          ro: '/phase-content/phase-1/Butterfly-diagram-EN.png',
          hy: '/phase-content/phase-1/Butterfly-diagram-EN.png'
        },
        alt: {
          en: 'Circular economy butterfly diagram showing technical and biological cycles',
          uk: 'Діаграма метелика циркулярної економіки з технічним і біологічним циклами',
          ro: 'Diagrama fluture a economiei circulare cu cicluri tehnice și biologice',
          hy: 'Շրջանաձեւ տնտեսության թիթեռի դիագրամ՝ տեխնիկական եւ կենսաբանական շրջափուլերով'
        },
        caption: {
          en: 'The butterfly diagram by the Ellen MacArthur Foundation, 2019',
          uk: '«Діаграма метелика», Фонд Еллен Макартур, 2019 р.',
          ro: 'Diagrama fluture a Fundației Ellen MacArthur, 2019',
          hy: 'Էլեն ՄակԱրթուր հիմնադրամի թիթեռի դիագրամ, 2019'
        }
      }
    }
  ],
  cards: []
};

/* 4. DETAILED SECTION 1: E-COURSES AND LEARNING RESOURCES */
/*
  LEARNING RESOURCE CARDS:
  Add more cards by copying one object inside `cards` and changing the values.
  These cards do not create separate pages. Their button opens the `url` directly.
  Each card controls one full green container: card on the left, description
  text on the right.
  `courseTitle` and `provider` have `en`, `uk`, `ro` and `hy` translation slots.
  Leave a translation as '' to keep showing the original English name.
  Each card's `url` also has `en`, `uk`, `ro` and `hy` slots.
  Keep the default course link in `en`. Leave another language as '' to use it.
  To link one course to translated materials, edit only that card's matching
  language URL. The other cards and languages will keep their default links.
*/
const LearningresourcesSection = {
  id: 'learning-resources',
  title: { en: 'E-courses and learning resources', uk: 'Онлайн-курси та навчальні ресурси', ro: 'Resurse de învățare', hy: 'Էլեկտրոնային դասընթացներ եւ ուսումնական ռեսուրսներ' },
  paragraphs: [
    {
      en: 'Use this section to introduce the learning resources that can help you build a basic understanding before you continue into the more practical journey phases.',
      uk: 'У цьому розділі зібрано навчальні матеріали, які допоможуть сформувати базове розуміння теми, перш ніж переходити до суто практичних етапів шляху.',
      ro: 'Folosește această secțiune pentru a explora resursele de învățare care te pot ajuta să înțelegi conceptele de bază înainte de a trece la etapele practice.',
      hy: 'Օգտագործեք այս բաժինը՝ ծանոթանալու ուսումնական ռեսուրսներին, որոնք կօգնեն կազմել հիմնական պատկերացում նախքան ավելի գործնական փուլերին անցնելը։'
    }
  ],
  hideStepEyebrow: true,
  showRelevantTools: false,
  learningResources: {
    labels: {
      badge: { en: 'Online course', uk: 'Онлайн-курс', ro: 'Curs online', hy: 'Առցանց դասընթաց' },
      about: { en: 'What is this?', uk: 'Що це за курс?', ro: 'Ce este acesta?', hy: 'Ի՞նչ է սա։' },
      learningGoals: { en: 'Learning goals', uk: 'Чого Ви навчитеся', ro: 'Obiective de învățare', hy: 'Ուսումնական նպատակներ' },
      whyTakeCourse: { en: 'Why should I take this course?', uk: 'Чому варто переглянути цей курс?', ro: 'De ce să urmez acest curs?', hy: 'Ինչո՞ւ անցնել այս դասընթացը։' }
    },
    /* The course containers are controlled by the `cards` array below. Add more courses by copying one object and changing the values of each card property*/
    cards: [
      {
        /* Defines the course title*/
        courseTitle: {
          en: 'Circular economy for businesses',
          uk: 'Циркулярна економіка для підприємств',
          ro: 'Economia circulară pentru întreprinderi',
          hy: 'Շրջանաձև տնտեսություն ձեռնարկությունների համար'
        },
        /* Defines the short description for the course */
        shortDescription: {
          en: 'The course covers the fundamentals of the circular economy (including strategies and business models), the benefits for businesses, and approaches to implementing and measuring circularity.',
          uk: 'Курс охоплює основи циркулярної економіки (включно зі стратегіями та бізнес-моделями), переваги для підприємств, а також підходи до впровадження та оцінки циркулярності.',
          ro: 'Cursul prezintă bazele economiei circulare (inclusiv strategiile și modelele de afaceri), beneficiile pentru întreprinderi și abordările privind implementarea și măsurarea circularității.',
          hy: 'Դասընթացն ընդգրկում է շրջանաձև տնտեսության հիմունքները (ներառյալ ռազմավարություններն ու բիզնես մոդելները), ձեռնարկությունների համար դրա առավելությունները, ինչպես նաև շրջանաձևության ներդրման և չափման մոտեցումները։'
        },
        /* Translate the displayed language name here; the resource itself remains in English. */
        language: { en: 'Ukrainian', uk: 'Українська', ro: 'Ucraineană', hy: 'Ուկրաիներեն' },
        /* Specify the tool provider name here. Leave a translation as '' to keep showing the original English name. */
        provider: {
          en: 'UNIDO',
          uk: 'ЮНІДО',
          ro: 'UNIDO',
          hy: 'ՄԱԱԶԿ'
        },
        /* Course links by language. Empty values use the English (en) URL. */
        url: {
          en: 'https://www.recpc.org/circular-economy-4-companies-online-course-en/',
          uk: 'https://www.recpc.org/circular-economy-4-companies-online-course/',
          ro: '',
          hy: ''
        },
        /* Specify the button label for the course card. This is the text that appears on the button that opens the course URL. */
        buttonLabel: { en: 'Open resource', uk: 'Відкрити ресурс', ro: 'Deschide resursa', hy: 'Բացել ռեսուրսը' },
        /* Add a description of the course here keep it short and concise. This text appears in the "What is this?" section of the course card. */
        aboutCourse: [
          {
            en: 'A structured, modular, self-paced e-learning course that explains how companies can transition to a circular economy. Tailored to the Ukrainian context, the course features practical examples from both Ukrainian and international companies. Through a combination of theory, case studies, and interactive exercises, participants will gain a clear understanding of circular economy principles, strategies, and business models.', 
            uk: 'Структурований, модульний онлайн-курс пояснює, як компанії можуть перейти до циркулярної економіки. Курс адаптований до українських реалій і містить практичні приклади як з українських, так і з міжнародних компаній. Завдяки поєднанню теорії, конкретних прикладів і інтерактивних вправ учасники отримають чітке уявлення про принципи, стратегії та бізнес-моделі циркулярної економіки.',
            ro: 'Un curs online structurat și modular, care poate fi parcurs în ritm propriu și explică modul în care companiile pot face tranziția către o economie circulară. Adaptat contextului ucrainean, cursul include exemple practice din companii ucrainene și internaționale. Printr-o combinație de teorie, studii de caz și exerciții interactive, participanții vor dobândi o înțelegere clară a principiilor, strategiilor și modelelor de afaceri ale economiei circulare.',
            hy: 'Համակարգված, մոդուլային առցանց դասընթաց, որը կարելի է անցնել սեփական տեմպով և որը բացատրում է, թե ինչպես կարող են ձեռնարկություններն անցնել շրջանաձև տնտեսության։ Ուկրաինական համատեքստին հարմարեցված այս դասընթացը ներառում է գործնական օրինակներ ինչպես ուկրաինական, այնպես էլ միջազգային ձեռնարկություններից։ Տեսության, գործնական դեպքերի ուսումնասիրության և ինտերակտիվ վարժությունների համադրության միջոցով մասնակիցները հստակ պատկերացում կկազմեն շրջանաձև տնտեսության սկզբունքների, ռազմավարությունների և բիզնես մոդելների մասին։'
          }
        ],
        /* Define the learning goals for the course */
        learningGoals: [
          { en: 'Build a strong foundation in circular economy concepts and their relevance for businesses', uk: 'Сформуєте міцну базу знань щодо концепцій циркулярної економіки та їхнього значення для бізнесу', ro: 'Dobândește cunoștințe solide despre conceptele economiei circulare și relevanța lor pentru întreprinderi', hy: 'Ձևավորել ամուր գիտելիքներ շրջանաձև տնտեսության հասկացությունների և ձեռնարկությունների համար դրանց նշանակության վերաբերյալ' },
          { en: 'Learn how key circular economy strategies and business models can be applied in practice', uk: 'Дізнаєтеся, як ключові стратегії та бізнес-моделі циркулярної економіки можна застосовувати на практиці', ro: 'Află cum pot fi aplicate în practică principalele strategii și modele de afaceri ale economiei circulare', hy: 'Սովորել, թե ինչպես կարելի է գործնականում կիրառել շրջանաձև տնտեսության հիմնական ռազմավարություններն ու բիզնես մոդելները' },
          { en: 'Develop the knowledge needed to implement and assess circular economy initiatives within a company', uk: 'Отримаєте знання, необхідні для впровадження та оцінювання ініціатив із циркулярної економіки для компанії', ro: 'Dobândește cunoștințele necesare pentru implementarea și evaluarea inițiativelor de economie circulară într-o companie', hy: 'Ձեռք բերել ձեռնարկությունում շրջանաձև տնտեսության նախաձեռնությունների ներդրման և գնահատման համար անհրաժեշտ գիտելիքներ' }
        ],
        /* Define the reasons why someone should take this course. This text appears in the "Why should I take this course?" section of the course card.*/
        whyTakeCourse: [
          {
            en: "This course will help you understand how circular economy principles can create value for your business. You will learn practical strategies and business models, explore real-world examples from Ukrainian and international companies, and gain the knowledge needed to start implementing circular economy practices in your organization.",
            uk: 'Цей курс допоможе Вам зрозуміти, як принципи циркулярної економіки можуть створити додаткову цінність для Вашого бізнесу. Ви ознайомитеся з практичними стратегіями та бізнес-моделями, розглянете реальні приклади з досвіду українських та міжнародних компаній, а також отримаєте знання, необхідні для того, щоб почати впроваджувати практики циркулярної економіки у Вашій організації.',
            ro: 'Acest curs te va ajuta să înțelegi cum principiile economiei circulare pot crea valoare pentru afacerea ta. Vei învăța strategii practice și modele de afaceri, vei explora exemple concrete din companii ucrainene și internaționale și vei dobândi cunoștințele necesare pentru a începe să implementezi practici de economie circulară în organizația ta.',
            hy: 'Այս դասընթացը կօգնի Ձեզ հասկանալ, թե ինչպես կարող են շրջանաձև տնտեսության սկզբունքները արժեք ստեղծել Ձեր բիզնեսի համար։ Դուք կսովորեք գործնական ռազմավարություններ և բիզնես մոդելներ, կծանոթանաք ուկրաինական և միջազգային ձեռնարկությունների իրական օրինակներին և ձեռք կբերեք Ձեր կազմակերպությունում շրջանաձև տնտեսության գործելակերպերի ներդրումը սկսելու համար անհրաժեշտ գիտելիքները։'
          }
        ]
      },
      {
        /* Defines the course title*/
        courseTitle: {
          en: 'Circular Economy explained (video playlist)',
          uk: '',
          ro: '',
          hy: ''
        },
        /* Defines the short description for the course */
        shortDescription: {
          en: 'A short curated playlist of whiteboard-style explainer videos from the Ellen MacArthur Foundation, walking through the core idea of the circular economy and why it matters for business.',
          uk: 'Коротка тематична добірка анімаційних відеороликів від Фонду Еллен Макартур, де на простих схемах пояснюється суть циркулярної економіки та її практичне значення для бізнесу.',
          ro: 'O scurtă selecție de videoclipuri explicative de tip whiteboard de la Ellen MacArthur Foundation, care prezintă ideea de bază a economiei circulare și de ce contează pentru afaceri.',
          hy: 'Ellen MacArthur հիմնադրամի կողմից ընտրված կարճ տեսանյութերի շարք՝ սպիտակ գրատախտակի վրա պատկերազարդ բացատրությունների ձևաչափով, որոնք ներկայացնում են շրջանաձև տնտեսության հիմնական գաղափարը և դրա նշանակությունը բիզնեսի համար։'
        },
        /* Translate the displayed language name here; the resource itself remains in English. */
        language: { en: 'English', uk: 'Англійська', ro: 'Engleză', hy: 'Անգլերեն' },
        /* Specify the tool provider name here. Leave a translation as '' to keep showing the original English name. */
        provider: {
          en: 'Ellen MacArthur Foundation',
          uk: '',
          ro: '',
          hy: ''
        },
        /* Course links by language. Empty values use the English (en) URL. */
        url: {
          en: 'https://www.ellenmacarthurfoundation.org/playlist-circular-economy-explained',
          uk: '',
          ro: '',
          hy: ''
        },
        /* Specify the button label for the course card. This is the text that appears on the button that opens the course URL. */
        buttonLabel: { en: 'Open resource', uk: 'Відкрити ресурс', ro: 'Deschide resursa', hy: 'Բացել ռեսուրսը' },
        /* Add a description of the course here keep it short and concise. This text appears in the "What is this?" section of the course card. */
        aboutCourse: [
          {
            en: 'A free, bite-sized video collection that introduces the circular economy concept including the well-known explainer narrated by Dame Ellen MacArthur herself, which uses her solo round-the-world sailing experience to illustrate the difference between a linear "take-make-waste" model and a circular one.',
            uk: 'Безкоштовна серія коротких відео, що знайомлять з основами циркулярної економіки. Серед них – відоме пояснювальне відео від самої дами Еллен Макартур: на прикладі власного досвіду одиночного навколосвітнього плавання вона показує різницю між лінійною моделлю «Візьми–зроби-викинь» та циркулярним підходом.',
            ro: 'O colecție gratuită de videoclipuri scurte care introduce conceptul de economie circulară, inclusiv cunoscutul material explicativ prezentat de Dame Ellen MacArthur, care folosește experiența sa de navigație solo în jurul lumii pentru a ilustra diferența dintre modelul liniar „extrage, produce, aruncă” și unul circular.',
            hy: 'Անվճար, կարճ տեսանյութերի հավաքածու, որը ներկայացնում է շրջանաձեւ տնտեսության գաղափարը, ներառյալ հայտնի բացատրական տեսանյութը՝ Dame Ellen MacArthur-ի ձայնավորմամբ, որտեղ նա իր շուրջերկրյա միայնակ նավարկության փորձով ցույց է տալիս գծային "take-make-waste" մոդելի եւ շրջանաձեւ մոդելի տարբերությունը։'
          }
        ],
        /* Define the learning goals for the course */
        learningGoals: [
          { en: 'Understand the basic difference between a linear and a circular economy', uk: 'Зрозумієте базову відмінність між лінійною та циркулярною економікою.', ro: 'Înțelege diferența de bază dintre economia liniară și cea circulară', hy: 'Հասկանալ գծային եւ շրջանաձեւ տնտեսության հիմնական տարբերությունը' },
          { en: 'Understand why finite resources make the current "take-make-waste" model unsustainable', uk: 'Дізнаєтеся, чому вичерпність ресурсів робить сучасну лінійну модель нестабільною та безперспективною.', ro: 'Înțelege de ce resursele finite fac actualul model „extrage, produce, aruncă” nesustenabil', hy: 'Հասկանալ, թե ինչու են սահմանափակ ռեսուրսները ներկայիս "take-make-waste" մոդելը դարձնում անկայուն' },
          { en: 'See real-world examples of value retention, such as remanufacturing and cascading material use, in everyday terms', uk: 'Побачите реальні практичні приклади збереження цінності (зокрема повторне виготовлення і каскадне використання матеріалів), пояснені простими словами', ro: 'Descoperă exemple reale de păstrare a valorii, precum remanufacturarea și utilizarea în cascadă a materialelor, explicate simplu', hy: 'Տեսնել արժեքի պահպանման իրական օրինակներ, օրինակ՝ վերարտադրություն եւ նյութերի կասկադային օգտագործում, պարզ լեզվով' }
        ],
        /* Define the reasons why someone should take this course. This text appears in the "Why should I take this course?" section of the course card.*/
        whyTakeCourse: [
          {
            en: "At only a few minutes per video, this is a fast way to build a non-technical understanding of the circular economy before moving into more detailed toolbox content. It's an ideal starting point for staff who have never encountered the concept before and need a plain-language explanation.",
            uk: 'Кожне відео триває всього кілька хвилин, тому це швидкий спосіб отримати загальне уявлення про циркулярну економіку без перевантаження складною технічною термінологією перед роботою з інструментами платформи. Чудовий варіант для працівників, які раніше не стикалися із цією темою і потребують зрозумілого пояснення доступною мовою.',
            ro: 'Cu videoclipuri de doar câteva minute, aceasta este o modalitate rapidă de a construi o înțelegere non-tehnică a economiei circulare înainte de a trece la conținut mai detaliat din toolbox. Este un punct de pornire ideal pentru personalul care nu a întâlnit conceptul până acum și are nevoie de o explicație clară.',
            hy: 'Յուրաքանչյուր տեսանյութ տևում է ընդամենը մի քանի րոպե, ինչը հնարավորություն է տալիս կարճ ժամանակում ձևավորել շրջանաձև տնտեսության վերաբերյալ ընդհանուր պատկերացում՝ առանց տեխնիկական մանրամասների մեջ խորանալու, նախքան գործիքակազմի առավել մանրամասն բովանդակությանն անցնելը։ Սա հիանալի մեկնարկային նյութ է այն աշխատակիցների համար, ովքեր նախկինում ծանոթ չեն եղել այս հայեցակարգին և դրա վերաբերյալ պարզ ու մատչելի բացատրության կարիք ունեն։'
          }
        ]
      },
      {
        courseTitle: {
          en: 'Circular Economy in Industry',
          uk: '',
          ro: '',
          hy: ''
        },
        shortDescription: {
          en: 'A ten-part e-learning course covering circular economy principles and their application across industrial value chains, developed for green-transition skills building.',
          uk: 'Дистанційний курс із 10 модулів, присвячений принципам циркулярної економіки та їхньому застосуванню в промислових ланцюгах створення вартості. Розроблений для розвитку практичних навичок у межах «зеленого» переходу.',
          ro: 'Un curs e-learning în zece părți despre principiile economiei circulare și aplicarea lor în lanțurile valorice industriale, dezvoltat pentru formarea competențelor de tranziție verde.',
          hy: 'Տասը մասից բաղկացած էլեկտրոնային ուսուցման դասընթաց շրջանաձեւ տնտեսության սկզբունքների եւ դրանց կիրառման մասին արդյունաբերական արժեքի շղթաներում՝ մշակված կանաչ անցման հմտություններ զարգացնելու համար։'
        },
        language: { en: 'English', uk: 'Англійська', ro: 'Engleză', hy: 'Անգլերեն' },
        provider: {
          en: 'United Nations Industrial Development Organisation (UNIDO)',
          uk: "Організація Об'єднаних Націй з промислового розвитку (ЮНІДО)",
          ro: '',
          hy: ''
        },
        /* Course links by language. Empty values use the English (en) URL. */
        url: {
          en: 'https://www.unido.org/learning-resources/circular-economy-industry',
          uk: '',
          ro: '',
          hy: ''
        },
        buttonLabel: { en: 'Open resource', uk: 'Відкрити ресурс', ro: 'Deschide resursa', hy: 'Բացել ռեսուրսը' },
        aboutCourse: [
          {
            en: 'A structured, modular e-learning course that progresses from the economic foundations of the circular economy through to applied industrial topics: circular design, value retention strategies such as remanufacturing, reconditioning and refurbishing, recycling processes, circularity in use and consumption, the circular bioeconomy, trade and environment linkages, and the role of renewable energy in circular, low-carbon industrial systems.',
            uk: 'Структурований модульний онлайн-курс, що веде від економічних основ циркулярної економіки до прикладних промислових тем: циркулярного дизайну, стратегій збереження цінності (зокрема повторного виготовлення, капітального ремонту й модернізації виробів), процесів вторинного перероблення, циркулярності на етапах використання та споживання, циркулярної біоекономіки, взаємозвʼязку торгівлі й довкілля, а також ролі відновлюваної енергетики в циркулярних низьковуглецевих промислових системах.',
            ro: 'Un curs e-learning structurat și modular care pornește de la fundamentele economiei circulare și ajunge la teme industriale aplicate: design circular, strategii de păstrare a valorii precum remanufacturarea, recondiționarea și refurbishing-ul, procese de reciclare, circularitate în utilizare și consum, bioeconomia circulară, legături între comerț și mediu și rolul energiei regenerabile în sistemele industriale circulare cu emisii reduse de carbon.',
            hy: 'Կառուցվածքային, մոդուլային էլեկտրոնային դասընթաց, որը սկսվում է շրջանաձեւ տնտեսության տնտեսական հիմքերից եւ անցնում կիրառական արդյունաբերական թեմաների՝ շրջանաձեւ դիզայն, արժեքի պահպանման ռազմավարություններ, ինչպիսիք են վերարտադրությունը, վերականգնումը եւ թարմացումը, վերամշակման գործընթացներ, շրջանաձեւություն օգտագործման եւ սպառման մեջ, շրջանաձեւ կենսատնտեսություն, առեւտրի եւ շրջակա միջավայրի կապեր, ինչպես նաեւ վերականգնվող էներգիայի դերը շրջանաձեւ եւ ցածր ածխածնային արդյունաբերական համակարգերում։'
          }
        ],
        learningGoals: [
          { en: 'Build a solid conceptual and economic foundation in circular economy principles', uk: 'Сформуєте ґрунтовну концептуальну й економічну базу знань щодо принципів циркулярної економіки.', ro: 'Înțelege fundamentele conceptuale și economice ale economiei circulare.', hy: 'Ձեւավորել շրջանաձեւ տնտեսության սկզբունքների ամուր հայեցակարգային եւ տնտեսական հիմք' },
          { en: 'Learn how circular design and value-retention strategies, such as remanufacturing, refurbishing and recycling, apply across industrial value chains', uk: 'Дізнаєтеся, як циркулярний дизайн і стратегії збереження цінності (повторне виробництво, відновлення та перероблення) впроваджуються в промислових ланцюгах створення вартості.', ro: 'Descoperă modul în care designul circular și strategiile de menținere a valorii, precum remanufacturarea, recondiționarea și reciclarea, pot fi aplicate în lanțurile valorice industriale.', hy: 'Սովորել, թե ինչպես են շրջանաձեւ դիզայնը եւ արժեքի պահպանման ռազմավարությունները, օրինակ՝ վերարտադրությունը, վերականգնումը եւ վերամշակումը, կիրառվում արդյունաբերական արժեքի շղթաներում' },
          { en: 'Understand how circularity connects to broader systems such as the bioeconomy, trade, and renewable energy', uk: 'Зрозумієте, як циркулярність повʼязана із ширшими системами – біоекономікою, міжнародною торгівлею та відновлюваною енергетикою.', ro: 'Înțelege legătura dintre economia circulară și sisteme mai largi, precum bioeconomia, comerțul și energia regenerabilă.', hy: 'Հասկանալ, թե ինչպես է շրջանաձեւությունը կապվում ավելի լայն համակարգերի հետ, ինչպիսիք են կենսատնտեսությունը, առեւտուրը եւ վերականգնվող էներգիան' }
        ],
        whyTakeCourse: [
          {
            en: 'This course goes well beyond a basic introduction, offering a comprehensive, progressive curriculum that is directly relevant to industrial and manufacturing small-medium enterprises (SMEs). Because it is modular, learners can work through it section by section and revisit specific topics, such as remanufacturing or circular design, as they apply concepts to their own business. It is a strong next step once the basic vocabulary from an introductory resource has been established.',
            uk: 'Цей курс виходить далеко за межі базового вступу та пропонує комплексну, послідовну навчальну програму, безпосередньо орієнтовану на МСП у виробничому та промисловому секторах. Завдяки модульній структурі слухачі можуть проходити матеріал розділ за розділом або повертатися до окремих вузьких тем (як-от відновлення продукції чи циркулярний дизайн) у міру впровадження цих рішень у власному бізнесі. Це чудовий наступний крок після того, як Ви вже засвоїли базову термінологію зі вступних ресурсів.',
            ro: 'Acest curs depășește cu mult o introducere de bază, oferind un curriculum cuprinzător și progresiv, direct relevant pentru IMM-urile industriale și de producție. Pentru că este modular, cursanții îl pot parcurge pe secțiuni și pot reveni la teme specifice, precum remanufacturarea sau designul circular, pe măsură ce aplică conceptele în propria afacere. Este un pas următor solid după stabilirea vocabularului de bază dintr-o resursă introductivă.',
            hy: 'Այս դասընթացը շատ ավելին է, քան բազային ներածություն՝ առաջարկելով համապարփակ եւ աստիճանական ծրագիր, որը անմիջապես համապատասխան է արդյունաբերական եւ արտադրական ՓՄՁ-ներին։ Քանի որ այն մոդուլային է, սովորողները կարող են այն անցնել բաժին առ բաժին եւ վերադառնալ կոնկրետ թեմաների, օրինակ՝ վերարտադրություն կամ շրջանաձեւ դիզայն, երբ հասկացությունները կիրառում են իրենց բիզնեսում։ Սա լավ հաջորդ քայլ է, երբ ներածական ռեսուրսից արդեն ձեւավորվել է հիմնական բառապաշարը։'
          }
        ]
      },
      {
        courseTitle: {
          en: 'SWITCH circular economy journey',
          uk: '',
          ro: '',
          hy: ''
        },
        shortDescription: {
          en: 'A circular economy programme which aims to support micro-enterprises and small-medium enterprises (SMEs) with specific tracks that walk businesses through circular economy practices via games and journey phases.',
          uk: 'Програма з циркулярної економіки для підтримки мікро-, малих та середніх підприємств (ММСП) за спеціальними галузевими напрямами. Вона допомагає бізнесу поетапно опановувати циркулярні практики за допомогою навчальних ігор і покрокових етапів дорожньої карти.',
          ro: 'Un program de economie circulară care sprijină microîntreprinderile și întreprinderile mici și mijlocii prin trasee specifice ce ghidează afacerile prin practici circulare, folosind jocuri și etape de parcurs.',
          hy: 'Շրջանաձև տնտեսության ծրագիր, որի նպատակն է աջակցել միկրո, փոքր և միջին ձեռնարկություններին (ՄՓՄՁ)՝ առաջարկելով հատուկ ուղղություններ, որոնց շրջանակում ձեռնարկությունները խաղերի և անցումային փուլերի միջոցով քայլ առ քայլ ծանոթանում և կիրառում են շրջանաձև տնտեսության սկզբունքներին համապատասխան գործելակերպեր։'
        },
        language: { en: 'English', uk: 'Англійська', ro: 'Engleză', hy: 'Անգլերեն' },
        provider: {
          en: 'SWITCH to Circular Economy Value Chains',
          uk: '',
          ro: '',
          hy: ''
        },
        /* Course links by language. Empty values use the English (en) URL. */
        url: {
          en: 'https://switch.circle-economy.com/',
          uk: '',
          ro: '',
          hy: ''
        },
        buttonLabel: { en: 'Open resource', uk: 'Відкрити ресурс', ro: 'Deschide resursa', hy: 'Բացել ռեսուրսը' },
        aboutCourse: [
          {
            en: 'An interactive, gamified online platform built specifically for Micro, small and medium-sized enterprise (MSME) suppliers in developing countries who are part of global value chains. Users pick a sector track, such as Textiles, Plastics & Packaging, or Electronics & Information and Communication Technology (ICT), then work through a series of interactive games and journey phases. Each phase presents sector-relevant circular economy content followed by interactive questions, covering topics like recycling barriers and traceability. A free login is required, which enables personalised progress tracking across tracks.',
            uk: 'Інтерактивна гейміфікована онлайн-платформа, створена спеціально для підприємств ММСП – постачальників із країн, що розвиваються, інтегрованих у глобальні ланцюги створення вартості. Користувачі обирають галузевий напрям – наприклад, «Текстиль», «Полімери та паковання» або «Електроніка, інформаційні та комунікаційні технології», – після чого проходять серію інтерактивних модулів та ігор. Кожен етап пропонує галузевий контент про циркулярну економіку та практичні запитання на актуальні теми: від перешкод для вторинного перероблення до простежуваності матеріалів. Безкоштовна реєстрація дає змогу відстежувати індивідуальний прогрес за обраними напрямами.',
            ro: 'O platformă online interactivă și gamificată, creată special pentru furnizorii microîntreprinderi și IMM-uri din țări în curs de dezvoltare care fac parte din lanțuri valorice globale. Utilizatorii aleg un traseu sectorial, precum Textiles, Plastics & Packaging sau Electronics & Information and Communication Technology (ICT), apoi parcurg o serie de jocuri interactive și etape. Fiecare etapă prezintă conținut de economie circulară relevant pentru sector, urmat de întrebări interactive, pe teme precum barierele de reciclare și trasabilitatea. Este necesară o autentificare gratuită, care permite urmărirea personalizată a progresului pe trasee.',
            hy: 'Ինտերակտիվ, խաղայնացված առցանց հարթակ, որը հատուկ մշակված է զարգացող երկրներում գործող միկրո, փոքր և միջին ձեռնարկությունների (ՄՓՄՁ) մատակարարների համար, որոնք ներգրավված են համաշխարհային արժեշղթաներում։ Օգտատերերը կարող են ընտրել ոլորտային ուղղություններից մեկը, օրինակ՝ տեքստիլ, պլաստմասսա և փաթեթավորում կամ էլեկտրոնիկա և տեղեկատվական ու հաղորդակցական տեխնոլոգիաներ (ՏՀՏ), այնուհետև անցնել ինտերակտիվ խաղերի և փուլերի հաջորդականությամբ։ Յուրաքանչյուր փուլ ներառում է տվյալ ոլորտին առնչվող՝ շրջանաձև տնտեսության վերաբերյալ բովանդակություն, որին հաջորդում են ինտերակտիվ հարցեր՝ ընդգրկելով այնպիսի թեմաներ, ինչպիսիք են վերամշակման խոչընդոտները և հետագծելիությունը։ Անհրաժեշտ է անվճար գրանցում, որը հնարավորություն է տալիս անհատականացված կերպով հետևել առաջընթացին տարբեր ուղիներում։'
          }
        ],
        learningGoals: [
          { en: "Identify circular economy opportunities and challenges specific to your sector's value chain, such as textiles, plastics, or electronics", uk: 'Визначати можливості й виклики циркулярної економіки з урахуванням специфіки ланцюга створення цінності у вашій галузі (текстиль, пластик чи електроніка).', ro: 'Identifică oportunități și provocări de economie circulară specifice lanțului valoric al sectorului tău, precum textile, plastic sau electronice', hy: 'Բացահայտել ձեր ոլորտի արժեքի շղթային հատուկ շրջանաձեւ տնտեսության հնարավորություններն ու մարտահրավերները, օրինակ՝ տեքստիլ, պլաստիկ կամ էլեկտրոնիկա' },
          { en: 'Understand practical barriers to recycling and how to address them', uk: 'Розуміти практичні перешкоди для вторинного перероблення та знаходити способи їх подолання.', ro: 'Înțelege barierele practice în reciclare și cum pot fi abordate', hy: 'Հասկանալ վերամշակման գործնական խոչընդոտները եւ ինչպես լուծել դրանք' },
          { en: 'Learn the basics of material traceability for transparency in a circular supply chain', uk: 'Опановувати основи простежуваності матеріалів для забезпечення прозорості в циркулярному ланцюзі постачання.', ro: 'Învață elementele de bază ale trasabilității materialelor pentru transparență într-un lanț de aprovizionare circular', hy: 'Սովորել նյութերի հետագծելիության հիմունքները շրջանաձեւ մատակարարման շղթայում թափանցիկության համար' }
        ],
        whyTakeCourse: [
          {
            en: "Unlike generic introductory resources, this tool is purpose-built for you as an SME supplier operating within larger value chains, with content tailored to your specific sector rather than the circular economy in the abstract. Its game-based, interactive format makes it a practical, hands-on complement to more conceptual resources - well suited if you\'re ready to apply circular thinking directly to your own sector and supply-chain role.",
            uk: 'На відміну від загальних вступних матеріалів, цей інструмент орієнтований саме на малі й середні підприємства – постачальників у складі ширших ланцюгів створення цінності. Увесь матеріал адаптований під конкретну галузь, а не подає циркулярну економіку суто абстрактно. Ігровий інтерактивний формат робить курс наочним практичним доповненням до теоретичних посібників – чудовий вибір, якщо Ви готові впроваджувати циркулярні підходи безпосередньо у своєму секторі та відповідно до своєї ролі в ланцюзі постачання.',
            ro: 'Spre deosebire de resursele introductive generale, acest instrument este creat special pentru tine ca furnizor IMM care operează în lanțuri valorice mai mari, cu conținut adaptat sectorului tău, nu economiei circulare în abstract. Formatul său interactiv, bazat pe jocuri, îl face o completare practică și aplicată a resurselor mai conceptuale, potrivită dacă ești gata să aplici gândirea circulară direct în sectorul și rolul tău din lanțul de aprovizionare.',
            hy: 'Ընդհանուր ներածական ռեսուրսներից տարբեր՝ այս գործիքը հատուկ ստեղծված է ձեզ համար՝ որպես ավելի մեծ արժեքային շղթաներում գործող ՓՄՁ մատակարարի, եւ բովանդակությունը հարմարեցված է ձեր ոլորտին, ոչ թե շրջանաձեւ տնտեսության վերացական գաղափարին։ Դրա խաղային եւ ինտերակտիվ ձեւաչափը այն դարձնում է գործնական լրացում ավելի հայեցակարգային ռեսուրսներին եւ լավ է համապատասխանում, եթե պատրաստ եք շրջանաձեւ մտածողությունը ուղղակիորեն կիրառել ձեր ոլորտում եւ մատակարարման շղթայում ունեցած դերում։'
          }
        ]
      }
    ]
  }
};

/* 5. PHASE SUMMARY */
const phaseSummary = {
  title: { en: 'Phase Summary', uk: 'Підсумок етапу', ro: 'Rezumatul etapei', hy: 'Փուլի ամփոփում' },
  paragraphs: [
    {
      en: 'Use this checklist to confirm that you have a basic understanding of the key circular economy principles.',
      uk: 'Скористайтеся цим контрольним списком (чеклістом), щоб переконатися, що ви маєте базове розуміння ключових принципів циркулярної економіки.',
      ro: 'Folosește această listă de verificare pentru a confirma că ai o înțelegere de bază a principiilor-cheie ale economiei circulare.',
      hy: 'Օգտագործեք այս ստուգաթերթը՝ համոզվելու համար, որ ունեք շրջանաձեւ տնտեսության հիմնական սկզբունքների բազային պատկերացում։'
    },
    {
      en: 'To continue to the next phase, click the button that appears after the checklist if you have checked all boxes, or go back to the home page to find the next suitable phase, sector tool, or explore the tools page.',
      uk: 'Щоб перейти до наступного етапу, натисніть кнопку, яка з’явиться після контрольного списку, якщо ви позначили всі пункти, або поверніться на головну сторінку, щоб знайти наступний відповідний етап чи галузевий інструмент або переглянути сторінку з усіма інструментами.',
      ro: 'Pentru a trece la etapa următoare, bifează toate căsuțele și apasă butonul care apare după listă sau revino la pagina principală pentru a găsi etapa potrivită, instrumentele sectoriale sau catalogul de instrumente.',
      hy: 'Հաջորդ փուլին անցնելու համար նշեք բոլոր կետերը եւ սեղմեք ստուգաթերթից հետո հայտնվող կոճակը, կամ վերադարձեք գլխավոր էջ՝ գտնելու համապատասխան փուլը, ոլորտային գործիքը կամ գործիքների էջը։'
    }
  ],
  checklist: [
    { en: 'You understand that products and materials should be kept in use for as long as possible', uk: 'Ви розумієте, що продукцію та матеріали слід утримувати в обігу якомога довше', ro: 'Înțelegi că produsele și materialele trebuie menținute în uz cât mai mult timp posibil', hy: 'Դուք հասկանում եք, որ ապրանքներն ու նյութերը պետք է հնարավորինս երկար մնան օգտագործման մեջ' },
    { en: 'You understand that raw materials are finite', uk: 'Ви розумієте, що первинні сировинні ресурси вичерпні', ro: 'Înțelegi că materiile prime sunt finite', hy: 'Դուք հասկանում եք, որ հումքային ռեսուրսները սահմանափակ են' },
    { en: 'You understand that circularity means regenerating natural systems, not just reducing harm', uk: 'Ви розумієте, що циркулярність передбачає відновлення природних систем, а не лише зменшення шкоди довкіллю', ro: 'Înțelegi că circularitatea înseamnă regenerarea sistemelor naturale, nu doar reducerea daunelor', hy: 'Դուք հասկանում եք, որ շրջանաձեւությունը նշանակում է բնական համակարգերի վերականգնում, ոչ միայն վնասի նվազեցում' },
    { en: 'You understand that some strategies retain more value than others', uk: 'Ви розумієте, що окремі стратегії зберігають значно більше цінності, ніж інші', ro: 'Înțelegi că unele strategii păstrează mai multă valoare decât altele', hy: 'Դուք հասկանում եք, որ որոշ ռազմավարություններ ավելի շատ արժեք են պահպանում, քան մյուսները' },
    { en: 'You understand that circularity is a systems-wide shift, not just recycling', uk: 'Ви розумієте, що циркулярність – це системна трансформація, а не лише вторинне перероблення відходів', ro: 'Înțelegi că circularitatea este o schimbare la nivel de sistem, nu doar reciclare', hy: 'Դուք հասկանում եք, որ շրջանաձեւությունը համակարգային փոփոխություն է, ոչ միայն վերամշակում' },
    { en: 'You understand what the Circular Economy is and why it matters for your business', uk: 'Ви розумієте суть циркулярної економіки та її переваги для вашого бізнесу', ro: 'Înțelegi ce este economia circulară și de ce contează pentru afacerea ta', hy: 'Դուք հասկանում եք, թե ինչ է շրջանաձեւ տնտեսությունը եւ ինչու է այն կարեւոր ձեր բիզնեսի համար' }
  ]
};

export const learn = defineJourneyPhasePage({
  phaseCard,
  hero,
  sectionButtons,
  pathwaySection,
  detailSections: [LearningresourcesSection],
  phaseSummary
});
