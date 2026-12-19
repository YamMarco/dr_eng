// Module E - reading (Part I). The C method on an exam-length article, plus the
// two E question types: "What are we told in paragraph X?" (topics) and
// completions (By... / Because they want to... / They must...).
import type { LessonNode } from "../types";

export const e1Lessons: LessonNode[] = [
  {
    id: "e-bridge",
    section: "e-1",
    titleEn: "The Exam and the Method",
    required: [],
    requiredRounds: 1,
    position: { x: 0, y: 550 },
    big: false,
    content: {
      preface: [
        {
          type: "preface",
          text: "{d:rtl}ברוכים הבאים לחלק הקריאה של Module E!\n\nהסוד הראשון: **לא צריך להבין כל מילה בכתבה.** צריך לדעת מה השאלה מבקשת, איפה לחפש ואיך לבחור.\n\nנתקדם צעד אחר צעד, ונבין לא רק מה התשובה, אלא גם למה. מתחילים?",
        },
        {
          type: "summary",
          title: "הבחינה: 75 דקות, בלי מילון",
          lines: [
            "📖 חלק I - קריאה (70 נק׳): כתבה אחת, כ-400 מילים, 5 פסקאות (I-V), 9 שאלות",
            "🔤 חלק II - אוצר מילים (30 נק׳): 5 סטים, בכל סט מתאימים 3 הגדרות באנגלית ל-3 מתוך 6 מילים",
            "📌 מתחת לכתבה: Glossary - 3-4 מילים קשות עם תרגום",
          ],
        },
        {
          type: "summary",
          title: "9 השאלות",
          lines: [
            "{d:rtl}4 אמריקאיות, תשובה אחת מתוך 4. שאלה 1 תמיד: **What are we told in paragraph I?** (נושא, לא פרט). בשאר גם מסקנות והפניות לשורות. לכל סוג יש שיעור.",
            "{d:rtl}5 פתוחות: ממשיכים תשובה שכבר התחילה (By... / Because they want to...), או כותבים תשובה קצרה.",
          ],
        },
      ],
      rounds: [
        {
          screens: [
            {
              type: "mcq",
              prompt: "כמה זמן נמשכת בחינת Module E?",
              options: ["75 דקות", "שעה ו-45 דקות", "90 דקות"],
              correctIndex: 0,
              explanation:
                "75 דקות לשני החלקים יחד: קריאה ואוצר מילים. שעה ו-45 זו הבחינה של Module C.",
            },
            {
              type: "mcq",
              prompt: "מותר להשתמש במילון בבחינה?",
              options: [
                "לא. יש רק Glossary קטן מתחת לכתבה",
                "כן, מילון דו-לשוני",
                "כן, אבל רק בחלק אוצר המילים",
              ],
              correctIndex: 0,
              explanation:
                "אין מילון. 3-4 מילים קשות מתורגמות ב-Glossary, ואת השאר צריך לדעת או לעקוף.",
            },
            {
              type: "mcq",
              prompt: "כמה נקודות שווה חלק אוצר המילים?",
              options: [
                "30 - כמעט שליש מהציון",
                "10 - חלק קטן",
                "70 - רוב הציון",
              ],
              correctIndex: 0,
              explanation:
                "30 נקודות על מילים מרשימה סגורה. 70 הן של הקריאה. לכן למילים יש בקורס תרגול משלהן.",
            },
            {
              type: "mcq",
              prompt:
                "{d:rtl}בשאלה What are we told in paragraph III? האפשרויות הן:",
              options: [
                "נושאים - על מה הפסקה מדברת",
                "מספרים ושמות מהפסקה",
                "ציטוטים מדויקים מהטקסט",
              ],
              correctIndex: 0,
              explanation:
                "האפשרויות מתארות נושא (How he..., Why they...), לא עובדה אחת. יש לזה שיעור משלו.",
            },
          ],
        },
      ],
    },
  },
  {
    id: "e-method",
    section: "e-1",
    titleEn: "The Method in Short",
    required: ["e-bridge"],
    requiredRounds: 3,
    position: { x: 70, y: 670 },
    big: false,
    content: {
      preface: [
        {
          type: "preface",
          text: "רוב השאלות בבחינה הן שאלות חיפוש: לא קוראים את כל הכתבה, מחפשים את המקום של התשובה.\n\n4 צעדים, ואחריהם תרגול.",
        },
        {
          type: "steps",
          ordered: true,
          steps: [
            "קוראים את **השאלה** לפני הטקסט.",
            "מילת השאלה אומרת **מה מחפשים**: Why ← סיבה (because) · How ← דרך (by) · When ← זמן · Where ← מקום.",
            "בוחרים **מילת מפתח**: מילת תוכן מהשאלה, לא Why או What. סורקים את הטקסט עד שמוצאים אותה.",
            "קוראים את **המשפט הזה** ואת זה שאחריו, ועונים מהם.",
          ],
        },
        {
          type: "preface",
          text: "דוגמה:\n{p:text}**Where did Helen buy the bus?**\n\nWhere ← מחפשים מקום. מילת המפתח: **buy**.\n{p:text}...used her savings to buy the bus from a school...\n\nהתשובה: **From a school.**",
        },
        {
          type: "preface",
          text: "{p:callout}{i:warn}לפעמים הטקסט משתמש במילה אחרת עם אותה משמעות: בשאלה **old people**, בטקסט **elderly**. מחפשים את הרעיון, לא רק את האותיות.",
        },
      ],
      rounds: [
        {
          screens: [
            {
              type: "mcq",
              prompt:
                "{p:text}When did the council close the libraries?\n\nמה מילת המפתח?",
              options: ["close", "When", "did", "libraries"],
              correctIndex: 0,
              explanation:
                "When ו-did הן מילות שאלה ודקדוק. libraries מופיעה בכל הכתבה על הספרייה, אז היא לא תוביל למשפט אחד. close מובילה ישר למשפט הנכון.",
            },
            {
              type: "mcq",
              prompt:
                "{p:text}How do the divers grow new coral?\n\nמה מחפשים בטקסט?",
              options: [
                "דרך - מה הם עושים (by...)",
                "סיבה (because)",
                "שנה או תאריך",
                "שם של מקום",
              ],
              correctIndex: 0,
              explanation: "How ← מחפשים את הדרך, את הפעולה. סיבה עונה על Why.",
            },
            {
              type: "mcq",
              prompt:
                "{p:text}Why do old people come to the bus?\n\nבטקסט כתוב: Older **residents** who live alone come for the conversation.\nזה המקום הנכון?",
              options: [
                "כן - residents הם אנשים שגרים במקום. אותו רעיון, מילה אחרת",
                "לא - המילים old people לא מופיעות",
                "לא - צריך למצוא את המילה why בטקסט",
              ],
              correctIndex: 0,
              explanation:
                "הטקסט כמעט אף פעם לא חוזר על מילות השאלה. מחפשים את הרעיון, וכאן הוא נמצא.",
            },
            {
              type: "preface",
              text: "עכשיו על פסקה קצרה: מוצאים את מילת המפתח, ואז קוראים רק את המשפט שלה.",
            },
            {
              type: "passage-mcq",
              text: "II  Every summer, the beaches of southern Spain fill with tourists, and lifeguards cannot watch everyone. For this reason, some beaches now use drones to help. When a swimmer is in trouble, a drone flies over the water in less than a minute and drops a life jacket. A lifeguard on a boat then arrives and brings the swimmer back to the beach.",
              questions: [
                {
                  prompt:
                    "{d:rtl}How does a drone help a swimmer in trouble?\n{d:rtl}\n{d:rtl} מה מילת המפתח לחיפוש?",
                  options: ["in trouble", "summer", "tourists", "beach"],
                  correctIndex: 0,
                },
                {
                  prompt: "מצאתם את המשפט עם in trouble. מה התשובה?",
                  options: [
                    "It drops a life jacket",
                    "It brings the swimmer back to the beach",
                    "It watches all the tourists",
                    "It calls a lifeguard on the beach",
                  ],
                  correctIndex: 0,
                },
                {
                  prompt: "Why do some beaches use drones?",
                  options: [
                    "Because lifeguards cannot watch everyone",
                    "Because drones are faster than boats",
                    "Because tourists asked for them",
                    "Because the water is dangerous in summer",
                  ],
                  correctIndex: 0,
                },
              ],
            },
          ],
        },
        {
          screens: [
            { type: "preface", text: "תורכם: שאלה, מילת מפתח, המשפט, תשובה." },
            {
              type: "passage-mcq",
              text: "II  On the island of Mauritius, a group of local divers decided not to wait for governments to act. They collect small pieces of healthy coral that have broken off naturally and tie them to underwater frames made of metal. There, the pieces grow for about a year, like plants in a garden, before the divers move them to damaged parts of the reef.",
              questions: [
                {
                  prompt: "What do the divers tie the coral to?",
                  options: [
                    "To underwater metal frames",
                    "To healthy coral",
                    "To damaged parts of the reef",
                    "To plants in a garden",
                  ],
                  correctIndex: 0,
                },
                {
                  prompt: "How long do the pieces grow on the frames?",
                  options: [
                    "About a year",
                    "Until the summer",
                    "Until the government acts",
                    "For a few weeks",
                  ],
                  correctIndex: 0,
                },
              ],
            },
            {
              type: "self-check",
              text: "II  On the island of Mauritius, a group of local divers decided not to wait for governments to act. They collect small pieces of healthy coral that have broken off naturally and tie them to underwater frames made of metal. There, the pieces grow for about a year, like plants in a garden, before the divers move them to damaged parts of the reef.",
              prompt:
                "Where do the divers move the coral after a year?\n\nכתבו את התשובה באנגלית, מהטקסט.",
              modelAnswer: "To damaged parts of the reef.",
            },
            {
              type: "summary",
              title: "במשפט אחד",
              lines: ["שאלה ← מילת מפתח ← המשפט ← תשובה. לא קוראים הכול."],
            },
          ],
        },
        {
          screens: [
            {
              type: "opener",
              kicker: "סיבוב 3",
              level: 4,
              title: "רמת בחינה",
              subtitle:
                "כתבה מלאה, באורך בחינה, ו-3 שאלות. חפשו לפי השאלה, לא לפי הסדר.\nמילה עם קו תחתון? התרגום שלה מתחת לכתבה.",
            },
            {
              type: "passage-mcq",
              text: '{a:center}**THE LIBRARY ON WHEELS**\n\nI  Every Tuesday morning, an old yellow bus stops in the main square of Kerrow, a small village in the hills of northern Wales. The bus does not take anyone anywhere. Inside, instead of seats, there are shelves with more than 3,000 books. For the 400 people who live in Kerrow, it is the only library they have.\n\nII  The bus belongs to Helen Morgan, a former primary school teacher. In 2017, the local council closed eleven village libraries to save money. "I was angry," Helen says. "Children in villages were losing something that children in cities took for granted." She sold her car, used her ++savings++ to buy the bus from a school, and spent a whole summer building the shelves herself.\n\nIII  At first, Helen was not sure anyone would come. On the first day, only six people climbed on board. However, word spread quickly. Today the bus visits nine villages a week and lends about 500 books. Helen does not charge anything. Readers can keep a book for as long as they need it, and nobody pays a ++fine++ for a late return.\n\nIV  The bus has become more than a place to borrow books. Older residents who live alone come for the conversation as much as for the novels. Teenagers use the free internet connection to do their homework. Once a month, a nurse joins Helen to check the ++blood pressure++ of elderly visitors. "People tell me it is the only day of the week they speak to anyone," Helen explains.\n\nV  Running the bus is not easy. Fuel and repairs cost about 6,000 pounds a year, which Helen pays for with donations and a small ++grant++. Last winter the engine broke down twice, and she had to cancel visits for three weeks. Even so, she has no plans to stop. Two other villages have asked her to add them to the route, and a former student of hers has offered to drive a second bus.\n\n**Glossary**\nsavings - חסכונות / مدّخرات\nfine - קנס / غرامة\nblood pressure - לחץ דם / ضغط الدم\ngrant - מענק / منحة',
              label: "THE LIBRARY ON WHEELS",
              timerKey: "e-method-library",
              questions: [
                {
                  prompt: "Why did Helen start the library bus?",
                  options: [
                    "Because the council closed the village libraries",
                    "Because she wanted to sell her car",
                    "Because children in cities had no books",
                    "Because a school gave her an old bus",
                  ],
                  correctIndex: 0,
                },
                {
                  prompt: "How many villages does the bus visit today?",
                  options: ["Nine", "Six", "Eleven", "Two"],
                  correctIndex: 0,
                },
                {
                  prompt: "What happened last winter?",
                  options: [
                    "The engine broke down and visits were cancelled",
                    "Two villages joined the route",
                    "A former student started driving a second bus",
                    "Helen paid 6,000 pounds for a new engine",
                  ],
                  correctIndex: 0,
                },
              ],
            },
            {
              type: "summary",
              title: "במשפט אחד",
              lines: [
                "הכתבה ארוכה יותר, השיטה אותה שיטה: מילת מפתח ← המשפט ← תשובה.",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "e-topic",
    section: "e-1",
    titleEn: "What Are We Told in Paragraph X?",
    required: ["e-method"],
    requiredRounds: 3,
    position: { x: 100, y: 790 },
    big: false,
    content: {
      preface: [
        {
          type: "preface",
          text: "בבחינה יש 1-2 שאלות כאלה, ושאלה 1 היא תמיד אחת מהן:\n{p:text}**What are we told in paragraph III?**\n{p:text}**What do we learn in paragraph II?**\n\nכאן מילת מפתח לא תעזור: המילים של כמה אפשרויות מופיעות באותה פסקה.",
        },
        {
          type: "preface",
          text: "האפשרויות הן **נושאים**, לא עובדות:\n{p:text}How Helen got her bus\n{p:text}Why the libraries closed\n\n**נושא** = על מה **כל** הפסקה מדברת.\n**פרט** = עובדה אחת מתוכה (She sold her car).",
        },
        {
          type: "steps",
          ordered: true,
          steps: [
            "קוראים את **כל** הפסקה. היא קצרה, כ-70 מילים. כאן כן קוראים!",
            "נותנים לה שם ב-3-4 מילים: **מי? איך? למה? מה קרה?**",
            "מחפשים את האפשרות שאומרת את אותו דבר.",
            "בודקים: כל משפט בפסקה מתאים לנושא הזה? אם כן - מצאתם.",
          ],
        },
        {
          type: "summary",
          title: "3 מלכודות",
          lines: [
            "1 · **פרט נכון** מהפסקה - משפט אחד ממנה, לא הנושא",
            "2 · **נושא של פסקה אחרת** - נכון לכתבה, לא לפסקה ששאלו עליה",
            "3 · **מילת שאלה לא נכונה** - הפסקה מסבירה **איך**, והאפשרות אומרת **למה**",
          ],
        },
        {
          type: "preface",
          text: "דוגמה: פסקה II בכתבה על הספרייה.\nהלן כועסת כי ספריות הכפרים נסגרו, מוכרת את המכונית, קונה אוטובוס ובונה בו מדפים.\n\nשם ב-3-4 מילים: **איך הלן התחילה את הספרייה**.",
        },
        {
          type: "summary",
          title: "What are we told in paragraph II?",
          lines: [
            "{d:ltr}✅ How Helen started her library bus",
            "{d:ltr}❌ That Helen sold her car → פרט נכון, לא הנושא",
            "{d:ltr}❌ How Helen pays for fuel → הנושא של פסקה V",
            "{d:ltr}❌ Why city children read more → לא כתוב בכלל",
          ],
        },
      ],
      rounds: [
        {
          screens: [
            {
              type: "mcq",
              prompt: "איזו מהאפשרויות היא **נושא** ולא פרט?",
              options: [
                "How Helen started her library bus",
                "Helen sold her car",
                "Helen spent a whole summer building the shelves",
                "There are 3,000 books on the bus",
              ],
              correctIndex: 0,
              explanation:
                "שלוש האחרות הן עובדות בודדות, וכולן נכנסות מתחת ל-How Helen started her library bus.",
            },
            {
              type: "mcq",
              prompt:
                "{d:rtl}בשאלת What are we told in paragraph X - מה עושים קודם?",
              options: [
                "קוראים את כל הפסקה ונותנים לה שם קצר",
                "מחפשים בפסקה מילה מכל אפשרות",
                "בוחרים את האפשרות שהמילים שלה מופיעות בפסקה",
              ],
              correctIndex: 0,
              explanation:
                "גם המלכודות בנויות ממילים שמופיעות בפסקה, אז חיפוש מילים לא מבדיל ביניהן. השם שנתתם לפסקה כן.",
            },
            {
              type: "passage-mcq",
              text: "I  Coral reefs cover less than one percent of the ocean floor, but a quarter of all sea creatures depend on them for food and shelter. Since the 1950s, rising sea temperatures, pollution and overfishing have destroyed about half of the world's reefs. When the water becomes too warm, the coral turns white and, if the heat continues, it dies.",
              questions: [
                {
                  prompt: "What are we told in paragraph I?",
                  options: [
                    "Why coral reefs are important and in danger",
                    "That coral turns white in warm water",
                    "How divers grow new coral",
                    "How many fish live near Mauritius",
                  ],
                  correctIndex: 0,
                },
              ],
            },
          ],
        },
        {
          screens: [
            {
              type: "preface",
              text: "תורכם. קודם שם לפסקה, ורק אז האפשרויות.",
            },
            {
              type: "passage-mcq",
              text: "II  On the island of Mauritius, a group of local divers decided not to wait for governments to act. They collect small pieces of healthy coral that have broken off naturally and tie them to underwater frames made of metal. There the pieces grow for about a year, like plants in a garden, before the divers move them to damaged parts of the reef.",
              questions: [
                {
                  prompt: "What do we learn in paragraph II?",
                  options: [
                    "How the divers grow new coral",
                    "That the frames are made of metal",
                    "Why the reefs are dying",
                    "Which coral survives hot summers",
                  ],
                  correctIndex: 0,
                },
              ],
            },
            {
              type: "mcq",
              prompt:
                "{d:rtl}בשאלה הקודמת, האפשרות That the frames are made of metal - למה היא מלכודת?",
              options: [
                "היא נכונה, אבל היא פרט אחד ולא הנושא",
                "היא לא כתובה בפסקה",
                "היא הנושא של פסקה אחרת",
              ],
              correctIndex: 0,
              explanation:
                "הפסקה באמת אומרת metal frames, אבל זה משפט אחד. הנושא הוא איך הצוללנים מגדלים אלמוגים.",
            },
            {
              type: "passage-mcq",
              text: "III  At first, Helen was not sure anyone would come. On the first day, only six people climbed on board. However, word spread quickly. Today the bus visits nine villages a week and lends about 500 books. Helen does not charge anything. Readers can keep a book for as long as they need it, and nobody pays a ++fine++ for a late return.",
              questions: [
                {
                  prompt: "What are we told in paragraph III?",
                  options: [
                    "How the library grew after a slow start",
                    "That nobody pays a fine",
                    "Who visits the bus and why",
                    "Why Helen was angry",
                  ],
                  correctIndex: 0,
                },
              ],
            },
          ],
        },
        {
          screens: [
            {
              type: "opener",
              kicker: "סיבוב 3",
              level: 4,
              title: "רמת בחינה",
              subtitle:
                "שלוש פסקאות מהכתבה על האלמוגים. לכל אחת: שם ב-3-4 מילים, ורק אז האפשרויות.",
            },
            {
              type: "passage-mcq",
              text: '{a:center}**GARDENERS UNDER THE SEA**\n\nIII  The divers prefer coral that has survived hot summers. "If a piece stayed alive while the coral around it died, it is probably stronger," explains team leader Ravi Doorgakant. By planting only these tough pieces, the team hopes to build reefs that can survive the higher temperatures of the future.\n\nIV  The work has brought unexpected visitors. Tourists now pay to join the divers for a day and help clean the frames. Their money pays for most of the project\'s equipment. Some local fishermen, who once saw the divers as a threat to their business, now work for the project as boat drivers.\n\nV  Scientists are careful not to promise too much. A garden of this kind can cover only a few hundred square metres, while some reefs are hundreds of kilometres long. "Planting coral is like treating a patient," says marine biologist Dr. Lina Farouk. "It helps, but if we do not cool the oceans, the illness will come back."',
              label: "GARDENERS UNDER THE SEA",
              timerKey: "e-topic-coral",
              questions: [
                {
                  prompt: "What are we told in paragraph III?",
                  options: [
                    "Which coral the divers choose and why",
                    "Who the team leader is",
                    "How tourists help the project",
                    "Why coral turns white in hot water",
                  ],
                  correctIndex: 0,
                },
                {
                  prompt: "What do we learn in paragraph IV?",
                  options: [
                    "Who else has become part of the project",
                    "That tourists clean the frames",
                    "How the coral is moved to the reef",
                    "Why fishermen are against the divers",
                  ],
                  correctIndex: 0,
                },
                {
                  prompt: "What are we told in paragraph V?",
                  options: [
                    "What planting coral cannot do",
                    "What Dr. Farouk's job is",
                    "Which coral survives hot summers",
                    "How long the world's reefs are",
                  ],
                  correctIndex: 0,
                },
              ],
            },
            {
              type: "summary",
              title: "במשפט אחד",
              lines: [
                "קוראים את כל הפסקה, נותנים לה שם, ורק אז בוחרים. פרט נכון הוא עדיין לא הנושא.",
              ],
            },
          ],
        },
        {
          screens: [
            {
              type: "opener",
              kicker: "סיבוב 4 (רשות)",
              level: 2,
              title: "תרגול נוסף",
              subtitle: "הפעם בלי אפשרויות: אתם נותנים את השם.",
            },
            {
              type: "self-check",
              text: "IV  The work has brought unexpected visitors. Tourists now pay to join the divers for a day and help clean the frames. Their money pays for most of the project's equipment. Some local fishermen, who once saw the divers as a threat to their business, now work for the project as boat drivers.",
              prompt: "תנו לפסקה שם ב-3-4 מילים, באנגלית.",
              modelAnswer:
                "New people in the project (tourists and fishermen).",
            },
            {
              type: "self-check",
              text: 'IV  The bus has become more than a place to borrow books. Older residents who live alone come for the conversation as much as for the novels. Teenagers use the free internet connection to do their homework. Once a month, a nurse joins Helen to check the ++blood pressure++ of elderly visitors. "People tell me it is the only day of the week they speak to anyone," Helen explains.',
              prompt: "תנו לפסקה שם ב-3-4 מילים, באנגלית.",
              modelAnswer: "What else the bus offers.",
            },
          ],
        },
      ],
    },
  },
  {
    id: "e-topic-q",
    section: "e-1",
    titleEn: "Topic Questions: Exam Level",
    required: ["e-topic"],
    requiredRounds: 2,
    position: { x: 70, y: 910 },
    big: false,
    content: {
      preface: [
        {
          type: "preface",
          text: "עכשיו כמו בבחינה: כתבה שלמה, 5 פסקאות, ושאלות נושא.\n\nלא קוראים את כל הכתבה ברצף. לכל שאלה: הולכים לפסקה שלה, קוראים אותה, נותנים שם, בוחרים.",
        },
        {
          type: "summary",
          title: "לפני שבוחרים",
          lines: [
            "1 · השם שלי מתאים ל**כל** הפסקה?",
            "2 · זה לא רק משפט אחד ממנה?",
            "3 · זה לא הנושא של פסקה אחרת?",
            "4 · מילת השאלה (How / Why / What) נכונה?",
          ],
        },
      ],
      rounds: [
        {
          screens: [
            {
              type: "passage-mcq",
              text: "IV  Not everyone welcomed the change. Some parents complained that a later start made it difficult to get to work on time. Bus companies had to change their timetables, and sports teams had less daylight for training after school. In a few districts, schools went back to the old times after only one year.",
              questions: [
                {
                  prompt: "What are we told in paragraph IV?",
                  options: [
                    "Problems that the later start caused",
                    "That bus companies changed their timetables",
                    "The benefits of more sleep",
                    "Why sports are important for students",
                  ],
                  correctIndex: 0,
                },
              ],
            },
            {
              type: "mcq",
              prompt:
                "{d:rtl}בשאלה הקודמת, The benefits of more sleep - למה היא לא נכונה?",
              options: [
                "פסקה IV מדברת על בעיות, לא על יתרונות",
                "היא פרט נכון מפסקה IV",
                "היא לא מופיעה בכתבה בכלל",
              ],
              correctIndex: 0,
              explanation:
                "המשפט הראשון אומר הכול: Not everyone welcomed the change. אחריו באות בעיות. יתרונות הם נושא של פסקה אחרת.",
            },
            {
              type: "mcq",
              prompt:
                "{d:rtl}פסקה נותנת עצות: write down what you spend, wait a day before you buy, keep cash in a jar. איזו אפשרות מתארת אותה?\n{p:text}What are we told in paragraph III?",
              options: [
                "How people can save money",
                "Why people spend too much money",
                "Why cash is better than a credit card",
              ],
              correctIndex: 0,
              explanation:
                "הפסקה אומרת **מה** לעשות. Why people spend too much - הפסקה לא מסבירה סיבה. cash מופיע רק בתוך עצה אחת.",
            },
          ],
        },
        {
          screens: [
            {
              type: "opener",
              kicker: "סיבוב 2",
              level: 4,
              title: "רמת בחינה",
              subtitle:
                "כתבה חדשה ו-4 שאלות נושא. השעון רץ, אבל קודם שם לפסקה ורק אז האפשרויות.",
            },
            {
              type: "passage-mcq",
              text: '{a:center}**WHY TEENAGERS CAN\'T GET UP**\n\nI  Parents often think their teenage children are simply lazy when they stay in bed until noon at weekends. Scientists disagree. During the teenage years, the body starts producing melatonin, the hormone that makes us sleepy, about two hours later in the evening than it does in children or adults. As a result, most teenagers are not able to fall asleep before eleven o\'clock at night.\n\nII  The problem is that school does not change its clock. A student who falls asleep at eleven and has to get up at half past six sleeps for about seven and a half hours, while experts say teenagers need between eight and ten. Over a school week, the missing hours add up. Tired students find it harder to concentrate, remember less of what they learn and are more likely to feel ++anxious++.\n\nIII  Some schools have decided to test a simple idea. In 2016, schools in Seattle in the United States moved the start of the school day from 7:50 to 8:45. Researchers who followed the students found that they slept, on average, 34 minutes longer each night. Their grades went up by 4.5 percent, and fewer students arrived late or missed school.\n\nIV  Not everyone welcomed the change. Some parents complained that a later start made it difficult to get to work on time. Bus companies had to change their ++timetables++, and sports teams had less daylight for training after school. In a few ++districts++, schools went back to the old times after only one year.\n\nV  Sleep experts say students can also help themselves. They suggest putting phones away an hour before bed, because the blue light from screens ++delays++ sleep even more. Getting up at the same time every day, even at weekends, also helps. "You cannot fight biology," says sleep researcher Dr. Mia Halvorsen, "but you can stop making it worse."\n\n**Glossary**\nanxious - חרד, מודאג / قَلِق\ntimetables - לוחות זמנים / جداول مواعيد\ndistricts - מחוזות / مناطق\ndelays - מעכב / يؤخّر',
              label: "WHY TEENAGERS CAN'T GET UP",
              timerKey: "e-topic-q-sleep",
              questions: [
                {
                  prompt: "What are we told in paragraph I?",
                  options: [
                    "Why teenagers fall asleep late",
                    "What melatonin is",
                    "How much sleep teenagers need",
                    "Why parents think teenagers are lazy",
                  ],
                  correctIndex: 0,
                },
                {
                  prompt: "What do we learn in paragraph II?",
                  options: [
                    "How early school hours affect students",
                    "When a typical student gets up",
                    "How students can sleep better",
                    "Why schools start early",
                  ],
                  correctIndex: 0,
                },
                {
                  prompt: "What are we told in paragraph III?",
                  options: [
                    "The results of a later school start",
                    "When Seattle schools start today",
                    "Why some parents were against the change",
                    "How researchers measure sleep",
                  ],
                  correctIndex: 0,
                },
                {
                  prompt: "What do we learn in paragraph V?",
                  options: [
                    "What students can do to help themselves",
                    "That screens give off blue light",
                    "Why teenagers' bodies are different",
                    "Who Dr. Mia Halvorsen is",
                  ],
                  correctIndex: 0,
                },
              ],
            },
          ],
        },
        {
          screens: [
            {
              type: "opener",
              kicker: "סיבוב 3 (רשות)",
              level: 2,
              title: "תרגול נוסף",
              subtitle: "הכתבה על הספרייה, הפעם כולה.",
            },
            {
              type: "passage-mcq",
              text: '{a:center}**THE LIBRARY ON WHEELS**\n\nI  Every Tuesday morning, an old yellow bus stops in the main square of Kerrow, a small village in the hills of northern Wales. The bus does not take anyone anywhere. Inside, instead of seats, there are shelves with more than 3,000 books. For the 400 people who live in Kerrow, it is the only library they have.\n\nII  The bus belongs to Helen Morgan, a former primary school teacher. In 2017, the local council closed eleven village libraries to save money. "I was angry," Helen says. "Children in villages were losing something that children in cities took for granted." She sold her car, used her ++savings++ to buy the bus from a school, and spent a whole summer building the shelves herself.\n\nIII  At first, Helen was not sure anyone would come. On the first day, only six people climbed on board. However, word spread quickly. Today the bus visits nine villages a week and lends about 500 books. Helen does not charge anything. Readers can keep a book for as long as they need it, and nobody pays a ++fine++ for a late return.\n\nIV  The bus has become more than a place to borrow books. Older residents who live alone come for the conversation as much as for the novels. Teenagers use the free internet connection to do their homework. Once a month, a nurse joins Helen to check the ++blood pressure++ of elderly visitors. "People tell me it is the only day of the week they speak to anyone," Helen explains.\n\nV  Running the bus is not easy. Fuel and repairs cost about 6,000 pounds a year, which Helen pays for with donations and a small ++grant++. Last winter the engine broke down twice, and she had to cancel visits for three weeks. Even so, she has no plans to stop. Two other villages have asked her to add them to the route, and a former student of hers has offered to drive a second bus.\n\n**Glossary**\nsavings - חסכונות / مدّخرات\nfine - קנס / غرامة\nblood pressure - לחץ דם / ضغط الدم\ngrant - מענק / منحة',
              questions: [
                {
                  prompt: "What are we told in paragraph I?",
                  options: [
                    "What the library on wheels is",
                    "That the bus stops every Tuesday",
                    "Why Helen bought a bus",
                    "How many books the bus lends a week",
                  ],
                  correctIndex: 0,
                },
                {
                  prompt: "What do we learn in paragraph IV?",
                  options: [
                    "What else the bus offers its visitors",
                    "That a nurse comes once a month",
                    "How Helen built the shelves",
                    "Why older people live alone",
                  ],
                  correctIndex: 0,
                },
                {
                  prompt: "What are we told in paragraph V?",
                  options: [
                    "The problems Helen faces and her plans",
                    "That the engine broke down twice",
                    "How many books the bus lends",
                    "Why the council closed the libraries",
                  ],
                  correctIndex: 0,
                },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "e-complete",
    section: "e-1",
    titleEn: "Complete the Answer",
    required: ["e-topic-q"],
    requiredRounds: 3,
    position: { x: 0, y: 1030 },
    big: false,
    content: {
      preface: [
        {
          type: "preface",
          text: "5 מתוך 9 השאלות פתוחות. ברובן השאלון כבר כתב את **תחילת התשובה**, ואתם ממשיכים:\n{p:text}COMPLETE THE ANSWER: By ...\n{p:text}COMPLETE THE ANSWER: Because they want to ...\n{p:text}COMPLETE THE SENTENCE: They must ...\n\nבשאלה אחת אין התחלה: **ANSWER: ...**",
        },
        {
          type: "summary",
          title: "מה בא אחרי ההתחלה",
          lines: [
            "אחרי **By** ← פועל + ing: By **selling** her car",
            "אחרי **to** ← פועל בסיס: want to **help**",
            "אחרי **must / can / should** ← פועל בסיס: must **pay**",
            "אחרי **ANSWER** ← משפט קצר מהטקסט",
          ],
        },
        {
          type: "preface",
          text: "{p:callout}{i:warn}ההתחלה + ההמשך שלכם = **משפט אחד**. קראו אותם יחד. לא כותבים שוב את ההתחלה, ולא פותחים משפט חדש (They...).",
        },
        {
          type: "summary",
          title: "על מה מורידים נקודות?",
          lines: [
            "✍️ שגיאת דקדוק: 1-3 נקודות פחות בשאלה",
            "🔤 שגיאת כתיב: לא מורידים נקודות, כל עוד מבינים את המילה",
            "✅ לכן צורת הפועל אחרי By / to / must חשובה יותר מאיות מושלם",
          ],
        },
        {
          type: "preface",
          text: "דוגמה מהכתבה על הספרייה:\n{p:text}How did Helen pay for the bus? COMPLETE THE ANSWER: By ...\n\nבטקסט: She **sold** her car, **used** her savings.\nאחרי By הפועל מקבל ing:\n{p:text}By **selling her car and using her savings**.",
        },
      ],
      rounds: [
        {
          screens: [
            {
              type: "mcq",
              prompt:
                "{p:text}How do the divers grow new coral?\nCOMPLETE THE ANSWER: By ...\n\nאיזה המשך נכון?",
              options: [
                "tying pieces of coral to metal frames",
                "tie pieces of coral to metal frames",
                "they tie pieces of coral to frames",
                "tied pieces of coral to metal frames",
              ],
              correctIndex: 0,
              explanation:
                "אחרי By בא פועל + ing: tying. tie ו-tied לא מתאימים, ו-they פותח משפט חדש.",
            },
            {
              type: "mcq",
              prompt:
                "{p:text}Why do tourists join the divers?\nCOMPLETE THE ANSWER: Because they want to ...\n\nאיזה המשך נכון?",
              options: [
                "help clean the frames",
                "helping clean the frames",
                "they help clean the frames",
                "helped clean the frames",
              ],
              correctIndex: 0,
              explanation: "אחרי want to בא פועל בסיס: help. בלי ing ובלי עבר.",
            },
            {
              type: "mcq",
              prompt:
                "{p:text}What can readers do with a book?\nCOMPLETE THE SENTENCE: Readers can ...\n\nאיזה המשך נכון?",
              options: [
                "keep it for as long as they need it",
                "keeping it for as long as they need it",
                "to keep it for as long as they need it",
                "they keep it for a long time",
              ],
              correctIndex: 0,
              explanation:
                "אחרי can בא פועל בסיס: keep. לא keeping, ולא to keep.",
            },
            {
              type: "mcq",
              prompt:
                "{p:text}How did Helen pay for the bus?\nCOMPLETE THE ANSWER: By ...\n\nתלמיד כתב: **By sold her car.** מה הבעיה?",
              options: [
                "אחרי By בא פועל + ing: By selling her car",
                "התשובה לא כתובה בטקסט",
                "צריך להתחיל משפט חדש: She sold her car",
              ],
              correctIndex: 0,
              explanation:
                "המידע נכון, אבל הוא לא ממשיך את By. מעבירים את הפועל מהטקסט לצורה שמתאימה להתחלה.",
            },
            {
              type: "mcq",
              prompt:
                "{p:text}How can guests learn about the bees?\nCOMPLETE THE ANSWER: By ...\n\nתלמיד כתב: **By joinning the beekeeper on a tour.** כמה נקודות יורידו לו?",
              options: [
                "אף נקודה - על כתיב לא מורידים",
                "נקודה אחת - יש שגיאת כתיב",
                "1-3 נקודות - כמו על שגיאת דקדוק",
              ],
              correctIndex: 0,
              explanation:
                "joinning כתוב לא נכון, אבל הצורה (By + ing) נכונה ומבינים את המילה. על כתיב לא מורידים. אילו כתב By joined - זו שגיאת דקדוק, ועליה כן מורידים.",
            },
          ],
        },
        {
          screens: [
            {
              type: "preface",
              text: "תורכם לכתוב. רק את ההמשך, באנגלית, מהטקסט.",
            },
            {
              type: "passage-quiz",
              text: "I  Several hotels in London have started keeping bees on their roofs. Guests can join the beekeeper on a tour, and the hotel kitchens use the honey in breakfasts and desserts. The hotels say they want to help bees, whose numbers have fallen because farmers use chemicals and cities have fewer flowers.",
              questions: [
                {
                  prompt:
                    "How can guests learn about the bees? COMPLETE THE ANSWER: By ...",
                  keywords: ["tour"],
                  answerHint: "By joining the beekeeper on a tour.",
                },
                {
                  prompt:
                    "Why do the hotels keep bees? COMPLETE THE ANSWER: Because they want to ...",
                  keywords: ["help"],
                  answerHint: "Because they want to help bees.",
                },
                {
                  prompt: "Why have the numbers of bees fallen? ANSWER: ...",
                  keywords: ["chemical"],
                  answerHint:
                    "Because farmers use chemicals and cities have fewer flowers.",
                },
              ],
            },
          ],
        },
        {
          screens: [
            {
              type: "opener",
              kicker: "סיבוב 3",
              level: 4,
              title: "רמת בחינה",
              subtitle:
                "5 שאלות פתוחות, כמו בבחינה. כתבו רק את ההמשך, וקראו אותו יחד עם ההתחלה.",
            },
            {
              type: "passage-quiz",
              text: '{a:center}**THE REPAIR CAFÉ**\n\nI  In 2009, Martine Postma, a journalist from Amsterdam, was shocked by how many things people threw away just because a small part was broken. She decided to organise a meeting where volunteers would fix them for free. She called it a Repair Café. Today there are Repair Cafés in towns and cities all over the world.\n\nII  The idea is simple. Once a month, people bring broken lamps, toasters, bicycles and clothes to a local hall. Volunteer repairers, many of them retired engineers and ++tailors++, work on the items while the owners watch and drink coffee. The service is free, but visitors are asked to leave a small donation.\n\nIII  The organisers say the main goal is not to save money. They want to reduce waste, because every repaired object is one less object in a ++rubbish dump++. They also want to teach people that broken does not mean useless. Visitors are encouraged to help with the repair, so that next time they can fix the problem themselves.\n\nIV  Repair Cafés face one growing problem: many modern products are designed so that they cannot be opened. Some companies ++glue++ their phones and laptops shut or refuse to sell ++spare parts++. Volunteers must often give up on new items, even though fixing them would be easy. For this reason, several countries are now discussing "right to repair" laws, which would force companies to make products that can be fixed.\n\n**Glossary**\ntailors - חייטים / خيّاطون\nrubbish dump - מזבלה / مكبّ نفايات\nglue - מדביקים / يُلصقون\nspare parts - חלקי חילוף / قطع غيار',
              questions: [
                {
                  prompt:
                    "How did Martine Postma try to solve the problem? COMPLETE THE ANSWER: By ...",
                  keywords: ["free"],
                  answerHint:
                    "By organising a meeting where volunteers fix things for free.",
                },
                {
                  prompt:
                    "Why do the organisers run Repair Cafés? COMPLETE THE ANSWER: Because they want to ...",
                  keywords: ["waste"],
                  answerHint: "Because they want to reduce waste.",
                },
                {
                  prompt:
                    "The service is free. COMPLETE THE SENTENCE: Visitors are asked to ...",
                  keywords: ["donation"],
                  answerHint: "Visitors are asked to leave a small donation.",
                },
                {
                  prompt:
                    "What happens with many new items? COMPLETE THE SENTENCE: Volunteers must often ...",
                  keywords: ["give up"],
                  answerHint: "Volunteers must often give up on them.",
                },
                {
                  prompt:
                    'What would "right to repair" laws force companies to do? ANSWER: ...',
                  keywords: ["fix"],
                  answerHint: "Make products that can be fixed.",
                },
              ],
            },
            {
              type: "summary",
              title: "במשפט אחד",
              lines: [
                "By ← ing · to / must / can ← פועל בסיס. ההתחלה וההמשך = משפט אחד.",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "e-question-kinds",
    section: "e-1",
    titleEn: "Lines, References and Inferences",
    required: ["e-complete"],
    requiredRounds: 3,
    position: { x: -70, y: 1150 },
    big: false,
    content: {
      preface: [
        {
          type: "preface",
          text: "{d:rtl}מתוך 4 השאלות האמריקאיות, בדרך כלל רק 1-2 הן שאלות נושא. השאר, וגם חלק מהשאלות הפתוחות, בנויות מניסוחים קבועים.\n\nבשיעור הזה: 6 ניסוחים שחוזרים בכל בחינה, ומה עושים בכל אחד.",
        },
        {
          type: "summary",
          title: "שאלות על שורות",
          lines: [
            "📍 **Base your answer on lines 14-16** ← התשובה נמצאת בשורות האלה, לא במקום אחר",
            "👉 **In line 24, the writer refers to \"the same goal.\"** ← למה המילים מפנות? כמעט תמיד למשהו שכבר נאמר לפני כן",
            "🔢 בשוליים מסומנת כל שורה חמישית: 5, 10, 15. שורה 13 = שלוש שורות אחרי 10",
          ],
        },
        {
          type: "summary",
          title: "שאלות חשיבה",
          lines: [
            "1️⃣ **Give ONE answer** ← יש כמה תשובות נכונות. כותבים אחת",
            "💭 **What can we understand...?** ← התשובה לא מצוטטת: אותו רעיון, במילים אחרות",
            "🔍 **What do we learn about X from paragraph III?** ← מחפשים בפסקה את המשפט על X",
            "🔗 **What do ... have in common?** ← מה שנכון לשני הצדדים, לא רק לאחד",
          ],
        },
      ],
      rounds: [
        {
          screens: [
            {
              type: "mcq",
              prompt:
                "{p:text}Base your answer on lines 14-16.\n\nאיפה מחפשים את התשובה?",
              options: [
                "בשורות 14-16. מותר להציץ במשפט שלפניהן כדי להבין את ההקשר",
                "בכל הפסקה שהשורות האלה נמצאות בה",
                "בשורות 14-16 ובפסקה שאחריהן",
              ],
              correctIndex: 0,
              explanation:
                "השאלה כבר אמרה איפה התשובה. פרט נכון מחוץ לשורות האלה הוא מלכודת: הוא נכון לכתבה, אבל לא עונה על השאלה.",
            },
            {
              type: "mcq",
              prompt:
                "{p:text}They then ask a chatbot to solve **the same problem**.\n\nלמה מפנה the same problem?",
              options: [
                "לבעיה שהוזכרה במשפט שלפני",
                "לבעיה שתוזכר בפסקה הבאה",
                "לנושא של כל הכתבה",
              ],
              correctIndex: 0,
              explanation:
                "the same, this, it ו-they מפנים כמעט תמיד אחורה. קוראים את המשפט שלפני השורה ומוצאים את מה שהמילים מחליפות.",
            },
            {
              type: "passage-mcq",
              lineNumbers: true,
              text: "I  At Kallio School in Helsinki, there are no bells.\nLessons begin and end when teachers decide, and\nstudents move between classes when they are ready.\nThe head teacher, Mari Lehto, removed the bells in\n2019. She says they made the school feel like a\nfactory.\n\nII  Not everyone liked this idea at first. Some\nparents worried that students would arrive late,\nand a few teachers missed the clear signal. After a\nyear, however, the number of late students had\nfallen. Students say the corridors are calmer, and\nteachers say lessons no longer stop in the middle\nof a good discussion.",
              questions: [
                {
                  prompt:
                    'In line 7, the writer refers to "this idea." What is that idea?',
                  options: [
                    [
                      "A school day without bells",
                      'נכון. this idea מפנה אחורה, לפסקה I: "Mari Lehto, removed the bells".',
                    ],
                    [
                      "Letting students arrive late",
                      "ההורים חששו שזה יקרה. זה לא הרעיון עצמו.",
                    ],
                    [
                      "Making the school feel like a factory",
                      "זה מה שהפעמונים עשו לפי המנהלת, לא הרעיון שלה.",
                    ],
                    [
                      "Calmer corridors",
                      "זו תוצאה מסוף פסקה II, לא הרעיון שהוזכר לפני שורה 7.",
                    ],
                  ],
                  correctIndex: 0,
                },
                {
                  prompt:
                    "Base your answer on lines 9-11. What happened after a year?",
                  options: [
                    [
                      "Fewer students arrived late",
                      'נכון. "the number of late students had fallen" = פחות תלמידים מאחרים.',
                    ],
                    [
                      "Parents worried that students would arrive late",
                      "זה בשורות 7-8, וזה מה שקרה בהתחלה, לא אחרי שנה.",
                    ],
                    [
                      "A few teachers missed the clear signal",
                      "זה בשורה 9, אבל לפני After a year. קראו את המשפט הנכון בתוך השורות.",
                    ],
                    [
                      "The school brought the bells back",
                      "זה לא כתוב בכלל.",
                    ],
                  ],
                  correctIndex: 0,
                },
              ],
            },
          ],
        },
        {
          screens: [
            {
              type: "preface",
              text: "תורכם: שאלות חשיבה על אותו קטע. קודם מזהים את סוג השאלה, ואז מחפשים.",
            },
            {
              type: "mcq",
              prompt:
                "{p:text}Give ONE reason why...\n\nבטקסט יש 3 סיבות. מה כותבים?",
              options: [
                "סיבה אחת, זו שהכי ברור לי שהיא נכונה",
                "את שלוש הסיבות, ליתר ביטחון",
                "רק את הסיבה הראשונה בטקסט, אחרת זה לא נחשב",
              ],
              correctIndex: 0,
              explanation:
                "כל אחת מהסיבות נכונה. תשובה נוספת לא מוסיפה נקודות, ועלולה להכניס טעות.",
            },
            {
              type: "passage-mcq",
              lineNumbers: true,
              text: "I  At Kallio School in Helsinki, there are no bells.\nLessons begin and end when teachers decide, and\nstudents move between classes when they are ready.\nThe head teacher, Mari Lehto, removed the bells in\n2019. She says they made the school feel like a\nfactory.\n\nII  Not everyone liked this idea at first. Some\nparents worried that students would arrive late,\nand a few teachers missed the clear signal. After a\nyear, however, the number of late students had\nfallen. Students say the corridors are calmer, and\nteachers say lessons no longer stop in the middle\nof a good discussion.",
              questions: [
                {
                  prompt:
                    "What can we understand about the head teacher from lines 4-6?",
                  options: [
                    [
                      "She did not like the way the bells made the school feel",
                      'נכון. "like a factory" הוא לא מחמאה: במילים אחרות, הפעמונים יצרו אווירה לא נעימה.',
                    ],
                    [
                      "She thought the bells were too loud",
                      "הרעש לא מוזכר. זו המצאה שנשמעת הגיונית.",
                    ],
                    [
                      "She used to work in a factory",
                      "קריאה מילולית מדי. factory הוא דימוי, לא מקום העבודה שלה.",
                    ],
                    [
                      "The students asked her to remove the bells",
                      "לא כתוב מי ביקש. כתוב רק שהיא הסירה אותם.",
                    ],
                  ],
                  correctIndex: 0,
                },
                {
                  prompt: "What do we learn about the parents from paragraph II?",
                  options: [
                    [
                      "Some of them were worried about the change at first",
                      'נכון. "Some parents worried that students would arrive late".',
                    ],
                    [
                      "They asked the school to bring the bells back",
                      "לא כתוב. הם חששו, אבל לא כתוב שביקשו משהו.",
                    ],
                    [
                      "All of them liked the idea",
                      "סותר: Not everyone liked this idea.",
                    ],
                    [
                      "They thought lessons stopped at bad moments",
                      "את זה אומרים המורים, בסוף הפסקה.",
                    ],
                  ],
                  correctIndex: 0,
                },
                {
                  prompt:
                    "What do the comments of the students and the teachers in lines 11-13 have in common?",
                  options: [
                    [
                      "Both describe a good result of the change",
                      "נכון. התלמידים: מסדרונות רגועים. המורים: שיעורים לא נקטעים. שניהם טובים.",
                    ],
                    [
                      "Both talk about the corridors",
                      "רק התלמידים מדברים על המסדרונות. נכון לצד אחד בלבד.",
                    ],
                    [
                      "Both complain about the change",
                      "ההפך: שניהם מתארים שיפור.",
                    ],
                    [
                      "Both talk about late students",
                      "האיחורים מוזכרים לפני כן, לא בדברי התלמידים והמורים.",
                    ],
                  ],
                  correctIndex: 0,
                },
              ],
            },
          ],
        },
        {
          screens: [
            {
              type: "opener",
              kicker: "סיבוב 3",
              level: 4,
              title: "רמת בחינה",
              subtitle:
                "כתבה חדשה עם מספרי שורות. בכל שאלה: מה סוג השאלה, ואיפה בדיוק התשובה.",
            },
            {
              type: "passage-mcq",
              lineNumbers: true,
              text: '{a:center}**A LIBRARY OF PEOPLE**\n\nI  In most libraries, you borrow a book. At a Human\nLibrary, you borrow a person. Each "book" is a\nvolunteer with a life story, such as a refugee, a\nfirefighter or someone who has lost their sight.\nReaders sit with their "book" for about thirty\nminutes and can ask any question they like.\n\nII  The first Human Library took place in Copenhagen\nin 2000. Its organisers wanted to fight ++prejudice++\nby bringing together people who might never meet in\neveryday life. The idea is simple: it is harder to\njudge a group of people after you have had a real\nconversation with one of them.\n\nIII  Today, Human Library events are held in more than\neighty countries, in schools, festivals and\noffices. Some readers say the conversation changed\nthe way they see others. The "books" also gain\nsomething. Many say that telling their story to a\nstranger who listens carefully makes them feel\nunderstood.\n\n**Glossary**\nprejudice - דעה קדומה / تحيّز',
              label: "A LIBRARY OF PEOPLE",
              timerKey: "e-question-kinds-library",
              questions: [
                {
                  prompt: 'In line 12, who does "them" refer to?',
                  options: [
                    [
                      "People in a group that someone might judge",
                      'נכון. "a group of people ... one of them" = אחד מאנשי הקבוצה.',
                    ],
                    [
                      "The organisers of the first Human Library",
                      "המארגנים מוזכרים בשורה 8, אבל them בשורה 12 מפנה לקבוצה שבשורה 11.",
                    ],
                    [
                      "Readers who ask questions",
                      "הקוראים מוזכרים בפסקה I, לא במשפט הזה.",
                    ],
                    [
                      "People in Copenhagen",
                      "קופנהגן היא רק המקום של האירוע הראשון.",
                    ],
                  ],
                  correctIndex: 0,
                },
                {
                  prompt:
                    'What do the readers and the "books" in paragraph III have in common?',
                  options: [
                    [
                      "Both gain something from the conversation",
                      'נכון. הקוראים רואים אחרים אחרת, וה"ספרים" מרגישים מובנים. "The books also gain something" - המילה also מראה שזה נכון לשניהם.',
                    ],
                    [
                      "Both are volunteers",
                      "רק ה\"ספרים\" הם מתנדבים (פסקה I).",
                    ],
                    [
                      "Both tell their life stories",
                      "רק ה\"ספרים\" מספרים את הסיפור. הקוראים שואלים ומקשיבים.",
                    ],
                    [
                      "Both organise events in schools",
                      "לא כתוב מי מארגן את האירועים היום.",
                    ],
                  ],
                  correctIndex: 0,
                },
              ],
            },
            {
              type: "passage-quiz",
              lineNumbers: true,
              text: '{a:center}**A LIBRARY OF PEOPLE**\n\nI  In most libraries, you borrow a book. At a Human\nLibrary, you borrow a person. Each "book" is a\nvolunteer with a life story, such as a refugee, a\nfirefighter or someone who has lost their sight.\nReaders sit with their "book" for about thirty\nminutes and can ask any question they like.\n\nII  The first Human Library took place in Copenhagen\nin 2000. Its organisers wanted to fight ++prejudice++\nby bringing together people who might never meet in\neveryday life. The idea is simple: it is harder to\njudge a group of people after you have had a real\nconversation with one of them.\n\nIII  Today, Human Library events are held in more than\neighty countries, in schools, festivals and\noffices. Some readers say the conversation changed\nthe way they see others. The "books" also gain\nsomething. Many say that telling their story to a\nstranger who listens carefully makes them feel\nunderstood.\n\n**Glossary**\nprejudice - דעה קדומה / تحيّز',
              questions: [
                {
                  prompt:
                    'Base your answer on lines 3-4. Who can be a "book"? Give ONE example. ANSWER: ...',
                  keywords: ["refugee|firefighter|fire|sight|blind"],
                  answerHint:
                    "A refugee / a firefighter / someone who has lost their sight (one is enough).",
                },
                {
                  prompt:
                    "Base your answer on lines 7-10. Why did the organisers start the Human Library? COMPLETE THE ANSWER: Because they wanted to ...",
                  keywords: ["prejudice|together|meet"],
                  answerHint:
                    "Because they wanted to fight prejudice (by bringing people together).",
                },
                {
                  prompt:
                    'Base your answer on lines 16-19. How do many "books" feel after telling their story? ANSWER: ...',
                  keywords: ["understood|understand"],
                  answerHint: "They feel understood.",
                },
              ],
            },
            {
              type: "summary",
              title: "במשפט אחד",
              lines: [
                "קודם מזהים את סוג השאלה: שורות? הפניה? מסקנה? משהו משותף? ואז מחפשים רק במקום שהשאלה נותנת.",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "e-glossary-time",
    section: "e-1",
    titleEn: "Glossary and Time",
    required: ["e-question-kinds"],
    requiredRounds: 2,
    position: { x: -100, y: 1270 },
    big: false,
    content: {
      preface: [
        {
          type: "preface",
          text: "{d:rtl}בבחינה אין מילון. במקומו יש **Glossary**: מילים קשות שמסומנות בקו תחתון בכתבה, והתרגום שלהן מופיע מתחתיה.\n{p:text}She used her ++savings++ to buy the bus.\n{p:text}{d:rtl}savings - חסכונות",
        },
        {
          type: "preface",
          text: "פגשתם מילה עם קו תחתון? מציצים למטה וממשיכים. לא מנחשים ולא נתקעים.\n\nמילה קשה **בלי** קו? שואלים: אני צריך אותה כדי לענות? לא - מדלגים. כן - מנסים להבין מהמשפט שסביבה.",
        },
        {
          type: "summary",
          title: "75 דקות - איך מחלקים",
          lines: [
            "📖 קריאה ו-9 שאלות - כ-50 דק׳ (כ-5 דק׳ לשאלה)",
            "🔤 אוצר מילים, 5 סטים - כ-15 דק׳",
            "✅ בדיקה - כ-10 דק׳: אין שאלה ריקה, וכל המשך מתאים להתחלה שלו (By + ing, to + פועל בסיס)",
          ],
        },
        {
          type: "preface",
          text: "{p:callout}{i:warn}שאלה תוקעת אתכם יותר מ-5 דקות? מסמנים, עוברים הלאה וחוזרים בסוף. 30 הנקודות של אוצר המילים לא יחכו.",
        },
      ],
      rounds: [
        {
          screens: [
            {
              type: "mcq",
              prompt:
                "{d:rtl}בכתבה כתוב: Helen pays with donations and a small ++grant++. מה עושים?",
              options: [
                "מסתכלים ב-Glossary מתחת לכתבה וממשיכים",
                "עוצרים ומנסים לנחש מה זה grant",
                "מדלגים על כל המשפט",
              ],
              correctIndex: 0,
              explanation:
                "קו תחתון = המילה מתורגמת למטה. זה לוקח שנייה, וחוסך ניחוש.",
            },
            {
              type: "mcq",
              prompt: "מילה קשה בלי קו תחתון, והיא לא קשורה לשאלה. מה עושים?",
              options: [
                "מדלגים עליה",
                "מחפשים אותה ב-Glossary",
                "עוצרים עד שמבינים אותה",
              ],
              correctIndex: 0,
              explanation:
                "ב-Glossary יש רק את המילים עם הקו. מילה שלא צריך כדי לענות - לא שווה את הזמן.",
            },
            {
              type: "mcq",
              prompt: "עברו 50 דקות ונשארה שאלת קריאה אחת. מה עושים?",
              options: [
                "עוברים לאוצר המילים וחוזרים אליה בסוף",
                "מסיימים אותה, גם אם זה ייקח 15 דקות",
                "משאירים אותה ריקה ולא חוזרים",
              ],
              correctIndex: 0,
              explanation:
                "אוצר המילים שווה 30 נקודות. שאלת קריאה אחת שווה 7-8.",
            },
            {
              type: "mcq",
              prompt: "כמה זמן כדאי לתת לכל שאלת קריאה, בערך?",
              options: ["5 דקות", "15 דקות", "דקה אחת"],
              correctIndex: 0,
              explanation: "9 שאלות ב-50 דקות: כ-5 דקות לשאלה.",
            },
          ],
        },
        {
          screens: [
            {
              type: "opener",
              kicker: "סיבוב 2",
              level: 4,
              title: "רמת בחינה",
              subtitle:
                "כתבה חדשה עם Glossary, 4 שאלות, השעון רץ. מילה עם קו תחתון? התרגום שלה למטה.",
            },
            {
              type: "passage-mcq",
              text: '{a:center}**THE FRIDGE ON THE CORNER**\n\nI  On a quiet street in Berlin, an old white fridge stands outside a bakery. It does not belong to anyone. Every day, people open it to put food in or take food out, and nobody pays. Berlin now has dozens of these "community fridges", and the idea has spread to cities around the world.\n\nII  The first fridges were the idea of Lena Hoffmann, a university student who worked in a supermarket at weekends. She was shocked to see how much good food the shop threw away every evening, often because of a small ++dent++ in a can or a date on the package. She started taking the food home and sharing it with her neighbours. When there was too much to carry, she put a fridge in the street.\n\nIII  The rules are simple. Anyone may take food, and nobody asks questions. Volunteers clean each fridge twice a week and check that nothing inside has gone bad. Raw meat and fish are not allowed, because they can make people sick if they are not kept cold enough. Many fridges also have a shelf for bread, which bakeries leave at the end of the day.\n\nIV  Not everyone was happy at first. A few years later, health ++inspectors++ said that the fridges were dangerous and tried to close them. Hundreds of people signed a ++petition++, and after long discussions the city agreed to let the fridges stay, as long as each one has a person who is responsible for it.\n\nV  Supporters say the fridges do more than save food. "People who would never ask for help can take a yogurt without feeling ashamed," says volunteer Anna Weiss. Students, ++pensioners++ and families at the end of the month all use them. Some neighbours who had never spoken to each other now meet at the fridge and chat.\n\n**Glossary**\ndent - שקע, מכה קלה / انبعاج\ninspectors - מפקחים / مفتّشون\npetition - עצומה / عريضة\npensioners - פנסיונרים / متقاعدون',
              label: "THE FRIDGE ON THE CORNER",
              timerKey: "e-glossary-fridge",
              questions: [
                {
                  prompt: "Why did the supermarket throw away good food?",
                  options: [
                    "Because the food had gone bad",
                    "Because of a small dent or a date on the package",
                    "Because nobody bought it at the end of the day",
                    "Because the inspectors told it to",
                  ],
                  correctIndex: 1,
                },
                {
                  prompt: "Who tried to close the fridges?",
                  options: [
                    "Some of the supermarkets",
                    "The bakeries",
                    "Health inspectors",
                    "Neighbours who never spoke to each other",
                  ],
                  correctIndex: 2,
                },
                {
                  prompt: "What did hundreds of people do to save the fridges?",
                  options: [
                    "They signed a petition",
                    "They cleaned the fridges twice a week",
                    "They became responsible for the fridges",
                    "They brought bread from the bakeries",
                  ],
                  correctIndex: 0,
                },
                {
                  prompt: "Why is raw meat not allowed in the fridges?",
                  options: [
                    "Supermarkets do not give it away",
                    "The shelf is only for bread",
                    "Volunteers clean the fridges only twice a week",
                    "It can make people sick if it is not cold enough",
                  ],
                  correctIndex: 3,
                },
              ],
            },
          ],
        },
      ],
    },
  },
  {
    id: "e-final",
    section: "e-1",
    titleEn: "Final Practice",
    required: ["e-glossary-time"],
    requiredRounds: 1,
    position: { x: -70, y: 1390 },
    big: false,
    content: {
      preface: [
        {
          type: "preface",
          text: "התרגול המסכם: כתבה אחת ו-9 שאלות, בדיוק כמו חלק I בבחינה.\n\nתכננו כ-50 דקות, ואל תיתקעו על שאלה אחת. השתמשו בכל מה שלמדנו: מזהים את סוג השאלה, ואז: שם לפסקה, מילת מפתח או השורות שהשאלה נותנת. בשאלות הפתוחות - המשך שמתאים להתחלה. ומילה עם קו תחתון - ב-Glossary.",
        },
      ],
      rounds: [
        {
          screens: [
            {
              type: "opener",
              kicker: "סיבוב 1",
              level: 5,
              badge: "⏱️",
              title: "תרגול מסכם בזמן",
              subtitle:
                "4 שאלות אמריקאיות ואחריהן 5 שאלות פתוחות, על אותה כתבה.",
            },
            {
              type: "passage-mcq",
              lineNumbers: true,
              text: "{a:center}**THE LANGUAGE THAT IS WHISTLED**\n\nI  On La Gomera, one of the Canary Islands off the\ncoast of Africa, the hills are so ++steep++ and the\nvalleys so deep that walking to the next village\ncan take hours. For centuries, ++shepherds++ and\nfarmers solved this problem with a language that\nis not spoken but whistled. It is called Silbo\nGomero, and a good whistler can be heard several\nkilometres away.\n\nII  Silbo is not a code with a few signals. It is a\nway of whistling Spanish. Whistlers put a finger\nin their mouth and change the ++pitch++ of the sound\nto copy the vowels and consonants of spoken words.\nBecause of this, almost anything that can be said\nin Spanish can also be whistled, from \"Come home\nfor dinner\" to news about a wedding.\n\nIII  In the middle of the twentieth century, the\nlanguage almost disappeared. Roads and telephones\nreached the villages, and young people moved to\nthe cities to find work. Whistling began to seem\nold-fashioned, something only grandparents did. By\nthe 1980s, only a small number of ++elderly++\nwhistlers were left.\n\nIV  The islanders decided to fight back. In 1999, the\nlocal government made Silbo a required subject in\nall of the island's primary schools, and today\nevery child on La Gomera learns to whistle. Ten\nyears later, UNESCO added Silbo to its list of the\nworld's cultural treasures. Tourists now visit\nrestaurants where waiters whistle to each other\nacross the room.\n\nV  Scientists have also become interested. Studies of\nwhistlers show that the brain treats Silbo as a\nreal language, not as music. Whistled forms of\nlanguage are known in dozens of communities around\nthe world, but most of them are in danger. \"When a\nwhistled language dies,\" says linguist Dr. Pablo\nReyes, \"we lose a window into how the human brain\ndeals with language.\"\n\n**Glossary**\nsteep - תלול / شديد الانحدار\nshepherds - רועי צאן / رُعاة\npitch - גובה הצליל / طبقة الصوت\nelderly - קשישים / مُسنّون",
              label: "THE LANGUAGE THAT IS WHISTLED",
              timerKey: "e-final-silbo",
              questions: [
                {
                  prompt: "What are we told in paragraph I?",
                  options: [
                    "Why the people of La Gomera started whistling",
                    "How far a whistle can be heard",
                    "How Silbo copies spoken words",
                    "Why young people left the island",
                  ],
                  correctIndex: 0,
                },
                {
                  prompt:
                    'In line 5, the writer refers to "this problem." What is that problem?',
                  options: [
                    [
                      "Walking to the next village took a long time",
                      "נכון. this problem מפנה למשפט שלפניו: walking to the next village can take hours.",
                    ],
                    [
                      "The hills were too steep for farming",
                      "steep מופיע בשורה 2, אבל הבעיה היא הדרך הארוכה בין הכפרים, לא החקלאות.",
                    ],
                    [
                      "Young people moved to the cities",
                      "זו בעיה מפסקה III, הרבה אחרי שורה 5.",
                    ],
                    [
                      "The language almost disappeared",
                      "גם זו בעיה מפסקה III. this מפנה למשהו שכבר נאמר.",
                    ],
                  ],
                  correctIndex: 0,
                },
                {
                  prompt: "What can we understand from lines 13-15?",
                  options: [
                    [
                      "Silbo can carry almost any message",
                      'נכון. "almost anything that can be said in Spanish can also be whistled" = כמעט כל מסר.',
                    ],
                    [
                      "Silbo is used only for short signals",
                      "סותר את שורה 9: Silbo is not a code with a few signals.",
                    ],
                    [
                      "Whistlers mostly share news about weddings",
                      "חתונה היא רק דוגמה אחת. mostly לא כתוב.",
                    ],
                    [
                      "Spanish is easier to whistle than other languages",
                      "השורות לא משוות בין שפות.",
                    ],
                  ],
                  correctIndex: 0,
                },
                {
                  prompt: "What are we told in paragraph III?",
                  options: [
                    "Why Silbo almost disappeared",
                    "That young people moved to the cities",
                    "How the islanders saved Silbo",
                    "How the brain understands Silbo",
                  ],
                  correctIndex: 0,
                },
              ],
            },
            {
              type: "passage-quiz",
              lineNumbers: true,
              text: "{a:center}**THE LANGUAGE THAT IS WHISTLED**\n\nI  On La Gomera, one of the Canary Islands off the\ncoast of Africa, the hills are so ++steep++ and the\nvalleys so deep that walking to the next village\ncan take hours. For centuries, ++shepherds++ and\nfarmers solved this problem with a language that\nis not spoken but whistled. It is called Silbo\nGomero, and a good whistler can be heard several\nkilometres away.\n\nII  Silbo is not a code with a few signals. It is a\nway of whistling Spanish. Whistlers put a finger\nin their mouth and change the ++pitch++ of the sound\nto copy the vowels and consonants of spoken words.\nBecause of this, almost anything that can be said\nin Spanish can also be whistled, from \"Come home\nfor dinner\" to news about a wedding.\n\nIII  In the middle of the twentieth century, the\nlanguage almost disappeared. Roads and telephones\nreached the villages, and young people moved to\nthe cities to find work. Whistling began to seem\nold-fashioned, something only grandparents did. By\nthe 1980s, only a small number of ++elderly++\nwhistlers were left.\n\nIV  The islanders decided to fight back. In 1999, the\nlocal government made Silbo a required subject in\nall of the island's primary schools, and today\nevery child on La Gomera learns to whistle. Ten\nyears later, UNESCO added Silbo to its list of the\nworld's cultural treasures. Tourists now visit\nrestaurants where waiters whistle to each other\nacross the room.\n\nV  Scientists have also become interested. Studies of\nwhistlers show that the brain treats Silbo as a\nreal language, not as music. Whistled forms of\nlanguage are known in dozens of communities around\nthe world, but most of them are in danger. \"When a\nwhistled language dies,\" says linguist Dr. Pablo\nReyes, \"we lose a window into how the human brain\ndeals with language.\"\n\n**Glossary**\nsteep - תלול / شديد الانحدار\nshepherds - רועי צאן / رُعاة\npitch - גובה הצליל / طبقة الصوت\nelderly - קשישים / مُسنّون",
              questions: [
                {
                  prompt:
                    "How do whistlers copy spoken words? COMPLETE THE ANSWER: By ...",
                  keywords: ["pitch"],
                  answerHint: "By changing the pitch of the sound.",
                },
                {
                  prompt:
                    "Why did young people move to the cities? COMPLETE THE ANSWER: Because they wanted to ...",
                  keywords: ["work"],
                  answerHint: "Because they wanted to find work.",
                },
                {
                  prompt:
                    "Base your answer on lines 23-26. How did the islanders fight back? Give ONE answer. COMPLETE THE ANSWER: By ...",
                  keywords: ["school|subject|child|teach"],
                  answerHint:
                    "By making Silbo a required subject in primary schools / By teaching every child to whistle (one is enough).",
                },
                {
                  prompt:
                    "Why do tourists visit restaurants on La Gomera? COMPLETE THE ANSWER: Because they want to ...",
                  keywords: ["whistl"],
                  answerHint:
                    "Because they want to hear the waiters whistle to each other.",
                },
                {
                  prompt:
                    "Base your answer on lines 35-38. According to Dr. Reyes, what do we lose when a whistled language dies? ANSWER: ...",
                  keywords: ["brain"],
                  answerHint:
                    "A window into how the human brain deals with language.",
                },
              ],
            },
          ],
        },
      ],
    },
  },
];
