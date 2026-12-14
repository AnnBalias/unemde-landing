export type RulesLang = "ru" | "kk" | "en";

export type RulesBlock =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type RulesSection = {
  title: string;
  blocks: RulesBlock[];
};

export type RulesDoc = {
  title: string;
  subtitle: string;
  revised: string;
  sections: RulesSection[];
};

export const GIVEAWAY_RULES: Record<RulesLang, RulesDoc> = {
  ru: {
    title: "Правила розыгрыша приза UNEMDE",
    subtitle: "(публичная оферта)",
    revised: "Дата публикации: 12.12.2026",
    sections: [
      {
        title: "1. Организатор",
        blocks: [
          {
            type: "p",
            text: "1.1. Организатор розыгрыша: ИП «KazIT», Республика Казахстан (далее «Организатор»).",
          },
          {
            type: "p",
            text: "1.2. Розыгрыш проводится в мобильном приложении UNEMDE (далее «Приложение»).",
          },
          {
            type: "p",
            text: "1.3. Эти Правила являются публичной офертой. Участник принимает её, когда выполняет условия участия из раздела 3.",
          },
        ],
      },
      {
        title: "2. Apple и Google",
        blocks: [
          {
            type: "p",
            text: "2.1. Apple Inc. и Google LLC не являются спонсорами розыгрыша, не участвуют в его организации и проведении и не несут за него никакой ответственности.",
          },
          {
            type: "p",
            text: "2.2. С вопросами о розыгрыше обращайтесь только к Организатору.",
          },
        ],
      },
      {
        title: "3. Кто может участвовать",
        blocks: [
          {
            type: "p",
            text: "3.1. Участвовать может физическое лицо от 18 лет, проживающее в городе Конаев.",
          },
          {
            type: "p",
            text: "3.2. Чтобы стать участником, нужно:",
          },
          {
            type: "ul",
            items: [
              "зарегистрироваться в Приложении;",
              "активировать в заведении-партнёре хотя бы один купон до даты розыгрыша.",
            ],
          },
          {
            type: "p",
            text: "3.3. Участие бесплатное. Платная подписка и покупки не нужны и шансы на выигрыш не увеличивают.",
          },
          {
            type: "p",
            text: "3.4. Один аккаунт даёт одно участие. Количество активированных купонов на шансы не влияет.",
          },
          {
            type: "p",
            text: "3.5. Не могут участвовать сотрудники Организатора и члены их семей.",
          },
          {
            type: "p",
            text: "3.6. Организатор вправе исключить участника, если тот создаёт несколько аккаунтов, активирует купоны фиктивно или как-то иначе обходит Правила.",
          },
        ],
      },
      {
        title: "4. Приз",
        blocks: [
          {
            type: "p",
            text: "4.1. Разыгрывается один приз. Победитель сам выбирает одно из двух:",
          },
          {
            type: "ul",
            items: [
              "игровая консоль Sony PlayStation 5 Slim;",
              "фен-стайлер Dyson.",
            ],
          },
          {
            type: "p",
            text: "4.2. Приз нельзя заменить денежным эквивалентом или другим призом.",
          },
        ],
      },
      {
        title: "5. Когда проводится розыгрыш",
        blocks: [
          {
            type: "p",
            text: "5.1. Розыгрыш проводится только после того, как в Приложении наберётся 1000 зарегистрированных пользователей.",
          },
          {
            type: "p",
            text: "5.2. Дату и время розыгрыша Организатор объявит заранее, в Приложении и в Instagram @unemde_kz.",
          },
        ],
      },
      {
        title: "6. Как выбирается победитель",
        blocks: [
          {
            type: "p",
            text: "6.1. Победитель выбирается случайным образом из всех участников с помощью генератора случайных чисел.",
          },
          {
            type: "p",
            text: "6.2. Розыгрыш проводится в прямом эфире в Instagram @unemde_kz или записывается на видео, а запись публикуется.",
          },
        ],
      },
      {
        title: "7. Как вручается приз",
        blocks: [
          {
            type: "p",
            text: "7.1. Организатор свяжется с победителем через Приложение и/или по телефону, указанному в аккаунте, в течение 3 дней после розыгрыша.",
          },
          {
            type: "p",
            text: "7.2. Чтобы получить приз, победитель должен в течение 10 дней ответить, выбрать приз и показать удостоверение личности.",
          },
          {
            type: "p",
            text: "7.3. Приз вручается лично в г. Конаев. Доставки нет.",
          },
          {
            type: "p",
            text: "7.4. Если победитель не вышел на связь вовремя или не подходит под условия раздела 3, Организатор вправе выбрать нового победителя тем же способом.",
          },
          {
            type: "p",
            text: "7.5. Налоги, связанные с получением приза, удерживаются и уплачиваются в соответствии с законодательством Республики Казахстан.",
          },
        ],
      },
      {
        title: "8. Персональные данные",
        blocks: [
          {
            type: "p",
            text: "8.1. Участвуя в розыгрыше, участник соглашается на обработку его персональных данных (имя, телефон) для проведения розыгрыша и вручения приза. Это делается по Закону РК «О персональных данных и их защите».",
          },
          {
            type: "p",
            text: "8.2. Участник соглашается, что его имя (без фамилии) и фото с призом могут быть опубликованы в Приложении и соцсетях Организатора.",
          },
        ],
      },
      {
        title: "9. Прочее",
        blocks: [
          {
            type: "p",
            text: "9.1. Организатор вправе изменить Правила или отменить розыгрыш, опубликовав уведомление в Приложении. Изменения, ухудшающие условия, не действуют, если дата розыгрыша уже объявлена.",
          },
          {
            type: "p",
            text: "9.2. Споры решаются по законодательству Республики Казахстан.",
          },
        ],
      },
      {
        title: "10. Контакты",
        blocks: [
          {
            type: "p",
            text: "Вопросы о розыгрыше: Instagram @unemde_kz",
          },
          {
            type: "p",
            text: "Контактный номер: +7 708 815 08 70",
          },
        ],
      },
    ],
  },
  kk: {
    title: "UNEMDE жүлдесінің ұтыс ойыны ережелері",
    subtitle: "(жария оферта)",
    revised: "Жарияланған күні: 12.12.2026",
    sections: [
      {
        title: "1. Ұйымдастырушы",
        blocks: [
          {
            type: "p",
            text: "1.1. Ұтыс ойынының ұйымдастырушысы: «KazIT» ЖК, Қазақстан Республикасы (бұдан әрі «Ұйымдастырушы»).",
          },
          {
            type: "p",
            text: "1.2. Ұтыс ойыны UNEMDE мобильді қосымшасында өткізіледі (бұдан әрі «Қосымша»).",
          },
          {
            type: "p",
            text: "1.3. Осы Ережелер жария оферта болып табылады. Қатысушы 3-бөлімдегі қатысу шарттарын орындаған кезде оны қабылдайды.",
          },
        ],
      },
      {
        title: "2. Apple және Google",
        blocks: [
          {
            type: "p",
            text: "2.1. Apple Inc. және Google LLC ұтыс ойынының демеушілері емес, оны ұйымдастыруға және өткізуге қатыспайды және ол үшін ешқандай жауапкершілік көтермейді.",
          },
          {
            type: "p",
            text: "2.2. Ұтыс ойыны туралы сұрақтармен тек Ұйымдастырушыға жүгініңіз.",
          },
        ],
      },
      {
        title: "3. Кім қатыса алады",
        blocks: [
          {
            type: "p",
            text: "3.1. Қатысуға Қонаев қаласында тұратын 18 жастан асқан жеке тұлға құқылы.",
          },
          {
            type: "p",
            text: "3.2. Қатысушы болу үшін қажет:",
          },
          {
            type: "ul",
            items: [
              "Қосымшада тіркелу;",
              "ұтыс ойыны күніне дейін серіктес мекемеде кемінде бір купонды белсендіру.",
            ],
          },
          {
            type: "p",
            text: "3.3. Қатысу тегін. Ақылы жазылым мен сатып алулар қажет емес және ұтыс мүмкіндігін арттырмайды.",
          },
          {
            type: "p",
            text: "3.4. Бір аккаунт бір қатысуды береді. Белсендірілген купондар саны мүмкіндікке әсер етпейді.",
          },
          {
            type: "p",
            text: "3.5. Ұйымдастырушының қызметкерлері және олардың отбасы мүшелері қатыса алмайды.",
          },
          {
            type: "p",
            text: "3.6. Қатысушы бірнеше аккаунт жасаса, купондарды жалған түрде белсендірсе немесе Ережелерді өзгеше айналып өтсе, Ұйымдастырушы оны шығарып тастауға құқылы.",
          },
        ],
      },
      {
        title: "4. Жүлде",
        blocks: [
          {
            type: "p",
            text: "4.1. Бір жүлде ұтысқа салынады. Жеңімпаз екеуінің бірін өзі таңдайды:",
          },
          {
            type: "ul",
            items: [
              "Sony PlayStation 5 Slim ойын консолі;",
              "Dyson фен-стайлері.",
            ],
          },
          {
            type: "p",
            text: "4.2. Жүлдені ақшалай баламаға немесе басқа жүлдеге ауыстыруға болмайды.",
          },
        ],
      },
      {
        title: "5. Ұтыс ойыны қашан өткізіледі",
        blocks: [
          {
            type: "p",
            text: "5.1. Ұтыс ойыны Қосымшада 1000 тіркелген пайдаланушы жиналғаннан кейін ғана өткізіледі.",
          },
          {
            type: "p",
            text: "5.2. Ұтыс ойынының күні мен уақытын Ұйымдастырушы алдын ала Қосымшада және Instagram @unemde_kz аккаунтында жариялайды.",
          },
        ],
      },
      {
        title: "6. Жеңімпаз қалай таңдалады",
        blocks: [
          {
            type: "p",
            text: "6.1. Жеңімпаз барлық қатысушылардың арасынан кездейсоқ сандар генераторы арқылы кездейсоқ таңдалады.",
          },
          {
            type: "p",
            text: "6.2. Ұтыс ойыны Instagram @unemde_kz тікелей эфирінде өткізіледі немесе бейнеге жазылып, жазба жарияланады.",
          },
        ],
      },
      {
        title: "7. Жүлде қалай тапсырылады",
        blocks: [
          {
            type: "p",
            text: "7.1. Ұйымдастырушы жеңімпазбен ұтыс ойынынан кейін 3 күн ішінде Қосымша арқылы және/немесе аккаунтта көрсетілген телефон арқылы байланысады.",
          },
          {
            type: "p",
            text: "7.2. Жүлдені алу үшін жеңімпаз 10 күн ішінде жауап беруі, жүлдені таңдауы және жеке куәлігін көрсетуі тиіс.",
          },
          {
            type: "p",
            text: "7.3. Жүлде Қонаев қ. жеке тапсырылады. Жеткізу жоқ.",
          },
          {
            type: "p",
            text: "7.4. Жеңімпаз уақытында байланысқа шықпаса немесе 3-бөлімнің шарттарына сәйкес келмесе, Ұйымдастырушы сол тәсілмен жаңа жеңімпазды таңдауға құқылы.",
          },
          {
            type: "p",
            text: "7.5. Жүлдені алуға байланысты салықтар Қазақстан Республикасының заңнамасына сәйкес ұсталады және төленеді.",
          },
        ],
      },
      {
        title: "8. Дербес деректер",
        blocks: [
          {
            type: "p",
            text: "8.1. Ұтыс ойынына қатыса отырып, қатысушы ұтыс ойынын өткізу және жүлдені тапсыру үшін өзінің дербес деректерін (аты, телефоны) өңдеуге келіседі. Бұл «Дербес деректер және оларды қорғау туралы» ҚР Заңы бойынша жасалады.",
          },
          {
            type: "p",
            text: "8.2. Қатысушы өзінің аты (тегісіз) және жүлдемен түскен фотосы Ұйымдастырушының Қосымшасында және әлеуметтік желілерінде жариялануы мүмкін екеніне келіседі.",
          },
        ],
      },
      {
        title: "9. Өзге ережелер",
        blocks: [
          {
            type: "p",
            text: "9.1. Ұйымдастырушы Қосымшада хабарлама жариялай отырып, Ережелерді өзгертуге немесе ұтыс ойынын тоқтатуға құқылы. Ұтыс ойынының күні жарияланғаннан кейін жағдайды нашарлататын өзгерістер қолданылмайды.",
          },
          {
            type: "p",
            text: "9.2. Даулар Қазақстан Республикасының заңнамасы бойынша шешіледі.",
          },
        ],
      },
      {
        title: "10. Байланыс",
        blocks: [
          {
            type: "p",
            text: "Ұтыс ойыны туралы сұрақтар: Instagram @unemde_kz",
          },
          {
            type: "p",
            text: "Байланыс нөмірі: +7 708 815 08 70",
          },
        ],
      },
    ],
  },
  en: {
    title: "UNEMDE Prize Giveaway Rules",
    subtitle: "(public offer)",
    revised: "Publication date: 12.12.2026",
    sections: [
      {
        title: "1. Organizer",
        blocks: [
          {
            type: "p",
            text: "1.1. The giveaway organizer is IE “KazIT”, Republic of Kazakhstan (hereinafter the “Organizer”).",
          },
          {
            type: "p",
            text: "1.2. The giveaway is held in the UNEMDE mobile application (hereinafter the “App”).",
          },
          {
            type: "p",
            text: "1.3. These Rules constitute a public offer. A participant accepts it by fulfilling the participation conditions in section 3.",
          },
        ],
      },
      {
        title: "2. Apple and Google",
        blocks: [
          {
            type: "p",
            text: "2.1. Apple Inc. and Google LLC are not sponsors of the giveaway, do not participate in its organization or conduct, and bear no responsibility for it.",
          },
          {
            type: "p",
            text: "2.2. For questions about the giveaway, contact the Organizer only.",
          },
        ],
      },
      {
        title: "3. Who may participate",
        blocks: [
          {
            type: "p",
            text: "3.1. Participation is open to individuals aged 18 or older who reside in the city of Qonaev.",
          },
          {
            type: "p",
            text: "3.2. To become a participant, you must:",
          },
          {
            type: "ul",
            items: [
              "register in the App;",
              "activate at least one coupon at a partner venue before the giveaway date.",
            ],
          },
          {
            type: "p",
            text: "3.3. Participation is free. A paid subscription and purchases are not required and do not increase the chances of winning.",
          },
          {
            type: "p",
            text: "3.4. One account equals one entry. The number of activated coupons does not affect the chances.",
          },
          {
            type: "p",
            text: "3.5. Employees of the Organizer and members of their families may not participate.",
          },
          {
            type: "p",
            text: "3.6. The Organizer may exclude a participant who creates multiple accounts, activates coupons fictitiously, or otherwise circumvents the Rules.",
          },
        ],
      },
      {
        title: "4. Prize",
        blocks: [
          {
            type: "p",
            text: "4.1. One prize is awarded. The winner chooses one of the following:",
          },
          {
            type: "ul",
            items: [
              "a Sony PlayStation 5 Slim gaming console;",
              "a Dyson hair dryer-styler.",
            ],
          },
          {
            type: "p",
            text: "4.2. The prize cannot be exchanged for a cash equivalent or another prize.",
          },
        ],
      },
      {
        title: "5. When the giveaway is held",
        blocks: [
          {
            type: "p",
            text: "5.1. The giveaway is held only after the App reaches 1,000 registered users.",
          },
          {
            type: "p",
            text: "5.2. The Organizer will announce the date and time of the giveaway in advance in the App and on Instagram @unemde_kz.",
          },
        ],
      },
      {
        title: "6. How the winner is selected",
        blocks: [
          {
            type: "p",
            text: "6.1. The winner is selected at random from all participants using a random number generator.",
          },
          {
            type: "p",
            text: "6.2. The giveaway is held in a live stream on Instagram @unemde_kz or is recorded on video, and the recording is published.",
          },
        ],
      },
      {
        title: "7. How the prize is awarded",
        blocks: [
          {
            type: "p",
            text: "7.1. The Organizer will contact the winner via the App and/or the phone number in the account within 3 days after the giveaway.",
          },
          {
            type: "p",
            text: "7.2. To receive the prize, the winner must respond within 10 days, choose the prize, and present an identity document.",
          },
          {
            type: "p",
            text: "7.3. The prize is awarded in person in Qonaev. There is no delivery.",
          },
          {
            type: "p",
            text: "7.4. If the winner does not respond in time or does not meet the conditions in section 3, the Organizer may select a new winner in the same way.",
          },
          {
            type: "p",
            text: "7.5. Taxes related to receiving the prize are withheld and paid in accordance with the laws of the Republic of Kazakhstan.",
          },
        ],
      },
      {
        title: "8. Personal data",
        blocks: [
          {
            type: "p",
            text: "8.1. By participating in the giveaway, the participant consents to the processing of their personal data (name, phone number) for conducting the giveaway and awarding the prize, under the Law of the Republic of Kazakhstan “On Personal Data and Their Protection.”",
          },
          {
            type: "p",
            text: "8.2. The participant agrees that their first name (without surname) and a photo with the prize may be published in the App and the Organizer’s social media.",
          },
        ],
      },
      {
        title: "9. Other",
        blocks: [
          {
            type: "p",
            text: "9.1. The Organizer may amend the Rules or cancel the giveaway by publishing a notice in the App. Changes that worsen the terms do not apply once the giveaway date has been announced.",
          },
          {
            type: "p",
            text: "9.2. Disputes are resolved under the laws of the Republic of Kazakhstan.",
          },
        ],
      },
      {
        title: "10. Contacts",
        blocks: [
          {
            type: "p",
            text: "Questions about the giveaway: Instagram @unemde_kz",
          },
          {
            type: "p",
            text: "Contact number: +7 708 815 08 70",
          },
        ],
      },
    ],
  },
};
