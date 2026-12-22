import { titlesHe } from './titles.he';

/** A /privacy, /terms or /accessibility page: sections of paragraphs, then an optional list. */
type LegalDoc = {
	intro: string;
	/** `links`: English labels (rendered lang="en"), shown after the items. */
	sections: {
		title: string;
		body?: string[];
		items?: string[];
		links?: { label: string; href: string }[];
	}[];
};

export const he = {
	common: {
		back: 'חזרה',
		close: 'סגירה',
		comingSoon: 'בקרוב',
		minutes: 'דקות'
	},
	nav: {
		mainNav: 'ניווט ראשי',
		home: 'בית',
		lessonsTab: 'שיעורים',
		settings: 'הגדרות',
		toSite: 'לדף הראשי'
	},
	appTitle: 'EngUp',
	site: {
		privacy: 'מדיניות פרטיות',
		terms: 'תנאי שימוש',
		accessibility: 'הצהרת נגישות',
		brand: 'EngUp',
		siteNav: 'ניווט באתר',
		navAbout: 'אודות',
		navPlans: 'מסלולים',
		navSchools: 'מוסדות',
		navEnter: 'כניסה',
		navApp: 'לאפליקציה',
		navSignOut: 'יציאה',
		themeToggle: 'מעבר בין מצב בהיר לכהה',
		// Landing page, version B (/home-b): only what differs from `home`.
		homeB: {
			cta: 'התחילו בחינם',
			freeNote: 'השיעורים הראשונים פתוחים בלי תשלום ובלי כרטיס אשראי.',
			hero: {
				question: 'מה תרצו להשיג השנה?',
				intro:
					'בוחרים יעד, 4 או 5 יחידות, ומתחילים בשיעור של כמה דקות. על כל תשובה מקבלים הסבר, ויודעים מה לתרגל עכשיו.',
				tryOne: 'נסו שאלה אחת'
			},
			goals: {
				title: 'מה הצעד הבא שלכם?',
				body: 'כל מנוי כולל את שתי הרמות, ואפשר להחליף ביניהן בכל רגע.',
				items: [
					{
						level: '4 יחידות',
						title: 'להתחזק ולהעלות את הציון',
						body: 'מבינים מה השאלה מבקשת, מוצאים את התשובה בטקסט ומנסחים אותה באנגלית פשוטה וברורה.'
					},
					{
						level: 'מ-4 ל-5',
						title: 'להתכונן למעבר',
						body: 'מנסים טקסטים ושאלות ברמת 5 יחידות, ורואים מה כבר הולך לבד ומה צריך חיזוק. על המעבר עצמו מחליט בית הספר.'
					},
					{
						level: '5 יחידות',
						title: 'לכוון גבוה',
						body: 'מבחינים בין תשובות כמעט זהות, מבססים טענה בדוגמה משכנעת ועורכים חיבור גם כשנשארו רק כמה דקות.'
					}
				]
			},
			// An original exam-style question; `mark` = the words in the passage that decide it.
			try: {
				title: 'שתי תשובות נראות נכונות. מה עושים?',
				body: 'חוזרים לטקסט ומחפשים את המילה שמכריעה. קראו את הקטע, בחרו תשובה ותראו איך נראה הסבר אצלנו.',
				passage:
					'When the town library closed for repairs, Maya expected her reading club to fall apart. Instead, the members began meeting in a small café, and by spring the club had twice as many people.',
				question: 'What do we learn about the reading club?',
				options: [
					{
						text: 'It almost fell apart when the library closed.',
						feedback:
							'זה מה שמאיה חשבה שיקרה, לא מה שקרה. המילה Instead מסמנת שהמציאות הייתה אחרת.',
						mark: 'Instead'
					},
					{
						text: 'It grew after it moved to a new place.',
						feedback:
							'אחרי Instead כתוב מה קרה באמת: הקבוצה עברה להיפגש בבית קפה, ועד האביב מספר החברים הוכפל.',
						mark: 'by spring the club had twice as many people'
					},
					{
						text: 'It returned to the library in the spring.',
						feedback:
							'המילים library ו-spring באמת מופיעות בקטע, אבל לא כתוב שהקבוצה חזרה לספרייה. מילים מוכרות מהטקסט הן עוד לא הוכחה.',
						mark: 'by spring'
					}
				],
				correct: 1,
				right: 'נכון!',
				almost: 'כמעט',
				again: 'קראו שוב את החלק המסומן ונסו תשובה אחרת.',
				cta: 'לעוד שאלות, בחינם'
			},
			teacher: {
				title: 'פעם בשבוע, שיעור חי עם ד״ר אמיל הלון',
				body: 'אמיל פותר שאלות צעד אחר צעד, מנתח טעויות שחוזרות בכל כיתה ומתייחס לשאלות שלכם. השיעור בווידאו, בתוך האפליקציה, בלי להתקין כלום. כלול במסלול הקבוצתי.',
				examiner: 'מעריך בחינות בגרות באנגלית ברמת 5 יחידות'
			},
			price: {
				self: { name: 'עצמאי', body: 'כל השיעורים, המבחנים, המילים והמשוב באפליקציה.' },
				group: { name: 'קבוצתי', body: 'כל מה שבעצמאי, ושיעור חי עם מורה בכל שבוע.' },
				longer: 'במנוי ל-3 או ל-6 חודשים המחיר לחודש נמוך יותר.',
				guarantee: 'ברכישה הראשונה אפשר לבטל תוך 7 ימים ולקבל את כל הכסף בחזרה.'
			},
			faqTitle: 'שאלות של תלמידים והורים',
			faq: [
				{
					q: 'מה פתוח בחינם?',
					a: 'השיעורים הראשונים בקריאה ובאוצר מילים, והמילים הראשונות לתרגול. שאר השיעורים, המבחנים והמשוב על הכתיבה נפתחים במנוי.'
				},
				{
					q: 'אני ב-4 יחידות. אפשר להתכונן למעבר ל-5?',
					a: 'כן. כל מנוי כולל את שתי הרמות, אז אפשר לתרגל ברמת 5 ולראות מה דורש חיזוק. על המעבר עצמו מחליט בית הספר.'
				},
				{
					q: 'איך מבטלים את המנוי?',
					a: 'בהגדרות, בכל רגע. שבוע לפני כל חידוש נשלח מייל תזכורת, כדי שלא תחויבו בלי לשים לב.'
				},
				{
					q: 'ומה עם הבחינה בעל פה (COBE)?',
					a: 'בקרוב: תרגול דיבור באנגלית מול בינה מלאכותית וסימולציות של הבחינה.'
				}
			],
			final: { title: 'הצעד הבא מתחיל בשיעור אחד' }
		},
		home: {
			metaTitle: 'EngUp - מורה פרטי לאנגלית משלכם',
			metaDescription:
				'הכנה לבגרות באנגלית ב-4 או 5 יחידות: שיעורים של כמה דקות, הטכניקות של מורים לבגרות, מבחנים בתנאי אמת ומשוב מדויק על כל תשובה.',
			titleLead: 'לגשת לבגרות',
			titleMark: 'אחרי שכבר עברתם אותה',
			intro: 'הכנה מקצועית לבגרות באנגלית ברמת 4 ו־5 יחידות.',
			// Own line from sm up, so 4, 5 and 20 don't sit together.
			introMore: '20 שנות ניסיון בכמה דקות, משוב ממוקד, אישי ומיידי, מתי ואיפה שאתם רוצים.',
			ctaPlans: 'תרגלו עכשיו',
			ctaHow: 'איך זה עובד',
			// The terms' 7-day full refund (plans.ts GUARANTEE); the condition stays next to it.
			guarantee: 'לא מתאים? זיכוי מלא ב-7 הימים הראשונים, בלי שאלות*',
			guaranteeFine: '* ברכישה הראשונה',
			heroAlt: 'שני תלמידים מחייכים בבית קפה בתל אביב. היא מראה בטלפון תרגיל שפתרה נכון.',
			// The live screen on the phone in the hero photo (a real lesson question).
			phone: {
				title: 'מילות תוכן: התפתחות ולמידה',
				explain: 'הסבר',
				round: 'סבב 3 מתוך 5',
				chip: 'תרגיל: שאלה אמריקאית',
				question: 'Schools and universities are part of the ______ system.',
				options: ['education', 'skills', 'educate', 'improve'],
				verdict: 'מעולה!',
				next: 'הבא'
			},
			pace: {
				lesson: 'שיעור 4 · קריאה'
			},
			// Handwriting scan (writing tasks): photo of the page -> text in the app -> feedback.
			scan: {
				title: 'כותבים על דף, כמו בבחינה',
				body: 'בבגרות כותבים ביד, וכך גם אצלנו. מצלמים את הדף, הטקסט עולה לאפליקציה ומקבלים עליו משוב לפי מחוון הבגרות.',
				demo: {
					title: 'סריקת כתב יד',
					page: 'עמוד 1',
					aim: 'כל הדף בתוך המסגרת',
					reading: 'קוראים את כתב היד',
					ready: 'שליחה למשוב',
					// The handwritten page, one entry per written line.
					heading: 'Summer Jobs',
					lines: [
						'I believe that teens',
						'should work in the',
						'summer, because it',
						'teaches them about',
						'money. For example,',
						'my brother saved',
						'enough to buy a bike.'
					]
				}
			},
			// "Anywhere" and "small lessons" as one section.
			fits: {
				title: 'לומדים מכל מקום, בקצב שלכם',
				body: 'שיעורים של כמה דקות, נושא אחד בכל פעם. בהפסקה, באוטובוס או בערב מול המחשב. ממשיכים בדיוק מאיפה שעצרתם.',
				cta: 'להתחיל כאן'
			},
			methods: {
				title: 'לא רק מה לענות, אלא איך לחשוב',
				body: 'השיטות לפיצוח הבגרות, עכשיו בשיעורים קצרצרים, בקצב שלכם',
				soon: 'בקרוב',
				items: [
					{
						kind: 'writing',
						tag: 'כתיבה · Module C, G',
						title: 'אף אחד לא נולד יודע לכתוב חיבור.',
						body: 'גם תלמידים חזקים קופאים מול דף ריק. כאן לומדים מה לכתוב עוד לפני שמתחילים את החיבור.',
						soon: false
					},
					{
						kind: 'reading',
						tag: 'קריאה · Module C, E, G',
						title: 'לא צריך להבין כל מילה.',
						body: 'רוב התלמידים קוראים את כל הטקסט לפני שהם עונים, ומבזבזים זמן יקר. אצלנו מתחילים מהשאלה.',
						soon: false
					},
					{
						kind: 'words',
						tag: 'אוצר מילים · כל המודולים',
						title: 'מילים שנשארות.',
						body: 'מנוע חזרות חכם מחזיר כל מילה בדיוק כשהיא מתחילה להישכח. כך זוכרים יותר מילים, לאורך זמן.',
						soon: false
					},
					{
						kind: 'feedback',
						tag: 'משוב · כל המודולים',
						title: 'לא רק נכון או לא נכון.',
						body: 'על כל תשובה מקבלים הסבר: מה עבד, מה חסר ואיך לתקן.',
						soon: false
					}
				],
				art: {
					essay: ['I believe that...', 'because...', 'For example, ...', 'In conclusion, ...'],
					outline: ['דעה', 'נימוק', 'דוגמה', 'סיכום'],
					metrics: ['ביטחון', 'שטף', 'אוצר מילים', 'מבנה'],
					fbQuestion: 'The school closed, so the family ___.',
					fbWrong: 'moved in',
					fbRight: 'moved out',
					fbAlmost: 'כמעט. so מראה תוצאה: מה קורה כשבית הספר נסגר?',
					fbGood: 'נכון! בית הספר נסגר, אז המשפחה עזבה.'
				}
			},
			exam: {
				title: 'קשה באימון. קל בבגרות.',
				body: 'מבחנים ברמה ובתנאים של הבגרות, עם שעון והכול, איפה שאתם רוצים. מתרגלים את הלחץ כבר עכשיו, וביום עצמו כבר אין הפתעות.',
				familiar: 'מבחן ראשון, עוד היום',
				trend: {
					exam: 'מודול E',
					score: 'ציון',
					time: 'זמן',
					now: 'עכשיו',
					daysAgo: (n: number) => `לפני ${n} ימים`,
					attempts: [
						{ days: 30, score: 62, time: '74:30' },
						{ days: 23, score: 70, time: '71:10' },
						{ days: 15, score: 67, time: '72:40' },
						{ days: 9, score: 78, time: '66:15' },
						{ days: 3, score: 83, time: '61:50' }
					]
				}
			},
			words: {
				word: 'to get rid of',
				meaning: 'להיפטר מ-',
				example: 'It is hard to get rid of old habits.',
				memory: 'זיכרון',
				forget: 'כאן שוכחים',
				reviews: ['יום 1', 'יום 3', 'יום 7', 'יום 14']
			},
			progress: {
				title: 'רואים את השיפור, שבוע אחרי שבוע',
				body: 'לוח התקדמות מראה איפה אתם עומדים ומה הצעד הבא. עקביות ושיפור שאפשר למדוד הם המפתח להצלחה.',
				scoreLabel: 'ממוצע במבחנים',
				score: 86,
				weeks: ['שבוע 1', 'שבוע 2', 'שבוע 3', 'שבוע 4', 'שבוע 5', 'שבוע 6'],
				bars: [58, 64, 68, 72, 79, 86],
				// Volume of work: practice rounds done in each week (the bar height, on the y axis).
				rounds: [6, 9, 13, 18, 24, 31],
				roundsNote: 'סבבי תרגול שהושלמו',
				streak: 'ימים ברצף'
			},
			cobe: {
				title: 'מדברים אנגלית בביטחון',
				body: 'מודול מיוחד לבחינה בעל פה: מתרגלים דיבור אמיתי מול AI שמכוון בדיוק לבחינה, ועושים מבחני COBE מלאים. המטרה היא ביטחון ושטף.',
				soon: 'בקרוב',
				voiceLabel: 'ניתוח הדיבור שלכם - לדעת במה ואיך השתפרתם',
				chat: {
					label: 'תרגול COBE או שיחה על נושא שלכם',
					turns: [
						{ me: false, text: 'What do you usually do after school?' },
						{ me: true, text: '0:06' },
						{ me: false, text: 'Nice! Why do you like it?' }
					]
				}
			},
			founder: {
				title: 'כל שבוע, פנים אל פנים',
				body: 'פגישת וידאו שבועית בקבוצה קטנה. שואלים כל מה שלא ברור, ועובדים בדיוק על מה שכל אחד צריך. אצלנו כל תלמיד נראה.',
				name: 'ד״ר אמיל הלון',
				role: 'מייסד שותף וראש הצוות הפדגוגי',
				credentials: [
					'דוקטור לספרות אנגלית, אוניברסיטת בר־אילן',
					'עמית בתר־דוקטורט, אוניברסיטת בן־גוריון',
					'מרצה ומכשיר מורים לאנגלית',
					'20 שנה של הוראה והכנה לבגרות'
				],
				call: {
					teacher: 'אמיל',
					students: ['נועה', 'איתי', 'מאיה', 'דניאל'],
					// The photo version: a student at home in the weekly lesson, the call on her laptop.
					alt: 'תלמידה בבית מרימה יד בשיעור הווידאו השבועי. על המסך המורה משתף לוח עם מילות קישור.',
					sharing: 'אמיל משתף מסך',
					// The teacher's whiteboard, in marker; `key` gets circled.
					board: {
						title: 'Linking words',
						rows: [
							{ en: 'because', gloss: 'reason' },
							{ en: 'so', gloss: 'result' },
							{ en: 'although', gloss: 'contrast' }
						],
						key: 'so'
					}
				},
				facts: ['קבוצה קטנה', '4 פגישות בחודש', 'פחות משליש ממחיר מורה פרטי'],
				writtenBy: 'כל שיעור וכל תרגיל נכתבו בידי מורים אמיתיים, בהובלת ד״ר הלון.',
				aboutLink: 'לפגוש את אמיל'
			},
			// Private-tutor price anchor; the numbers come from plans.ts.
			price: {
				title: 'איכות של מורה פרטי, בשבריר מהמחיר',
				body: 'מורה אמיתי כל שבוע ותרגול יומי באפליקציה, בפחות משליש ממחיר של שיעור פרטי.',
				tutor: 'מורה פרטי, שיעור בשבוע',
				us: 'EngUp קבוצתי, 4 פגישות ואפליקציה',
				perMonth: '₪ לחודש',
				cta: 'למסלולים ולמחירים'
			},
			parents: {
				title: 'להורים: בלי הפתעות',
				body: 'שקיפות ואבטחה מלאה: מה משלמים, מתי יוצא החיוב, ואיך עוצרים אותו בהגדרות, בכל רגע. הכול במעטפת בטוחה ושומרת על הפרטיות של ילדכם.',
				soon: 'בקרוב',
				// What the parent gets: three equal cards (animated icon, title, body).
				feed: [
					{
						kind: 'billing',
						title: 'מזכירים לפני כל חיוב',
						body: 'מייל 7 ימים לפני שהמנוי מתחדש, ואפשר לבטל בהגדרות בכל רגע.',
						soon: false
					},
					{
						kind: 'privacy',
						title: 'סביבה סגורה, בלי פרסומות',
						body: 'הפרטיות של התלמידים נשמרת.',
						soon: false
					},
					{
						kind: 'report',
						title: 'דוח התקדמות חודשי, ישר למייל',
						body: 'בכל חודש מגיע סיכום: מה תרגלו, איפה השתפרו ומה הצעד הבא.',
						soon: true
					}
				]
			},
			final: {
				title: 'עדיין לא מוכנים?',
				body: 'בחרו את המסלול שלכם שיעשה לכם את הבגרות.',
				cta: 'שבוע בלי התחייבות',
				// While the 7-day refund is on (plans.ts GUARANTEE); `guaranteeFine` under the button.
				guaranteeTitle: 'לא בטוחים?',
				guaranteeBody: 'נסו אותנו 7 ימים, ואם זה לא בשבילכם, תקבלו את הכסף בחזרה.'
			}
		},
		/** /schools: the organizations' front door (schools, learning centers, municipalities). */
		schools: {
			metaTitle: 'EngUp לבתי ספר - הכנה לבגרות באנגלית לכל הכיתה',
			metaDescription:
				'EngUp לבתי ספר ולארגונים: תרגול לבגרות באנגלית ב-4 ו-5 יחידות לכל הכיתה, מבחנים בתנאי אמת עם משוב מיידי, ותמונת מצב כיתתית למורים.',
			kicker: 'לבתי ספר ולארגונים',
			heroTitle: 'כל הכיתה מגיעה מוכנה לבגרות.',
			heroBody:
				'התלמידים מתרגלים בקצב שלהם ומקבלים משוב מיידי. אתם רואים מי מתקדם ומי צריך עזרה, בלי לבדוק עוד ערימת מחברות.',
			ctaContact: 'לתיאום שיחת היכרות',
			ctaHow: 'איך זה עובד',
			pilotChip: 'פיילוט חינם לכיתה אחת',
			mock: {
				label: 'דוגמה למסך המורה: התקדמות הכיתה, ציוני מבחנים ומי צריך עזרה',
				sample: 'דוגמה',
				className: 'י״א 3',
				classMeta: '5 יחידות · מודול C',
				stats: [
					{ value: '24/28', label: 'תרגלו השבוע' },
					{ value: '78', label: 'ממוצע מבחנים' },
					{ value: '9', label: 'מוכנים למבחן' }
				],
				focus: 'לחזק בכיתה: שאלות על כוונת הכותב',
				untested: 'טרם',
				students: [
					{ name: 'נועה ל.', bar: 92, score: 91, note: 'מוכנים למבחן' },
					{ name: 'איתי ב.', bar: 68, score: 74, note: 'מילים לחזרה: 18' },
					{ name: 'מאיה כ.', bar: 41, score: 0, note: '6 שיעורים עד המבחן' },
					{ name: 'יוסף ע.', bar: 17, score: 52, note: 'בלי תרגול השבוע' }
				]
			},
			stepsKicker: 'איך זה עובד',
			stepsTitle: 'מתחילים תוך שבוע.',
			steps: [
				{ title: 'שיחת היכרות', body: 'מבינים יחד את הכיתות, הרמות והמטרות שלכם.' },
				{ title: 'פותחים כיתה', body: 'התלמידים מצטרפים עם קוד כיתה. בלי תשלום מצדם ובלי טפסים.' },
				{
					title: 'עוקבים ומכוונים',
					body: 'רואים את ההתקדמות של כל תלמיד, ומקדישים את זמן השיעור למה שבאמת חסר.'
				}
			],
			teacherKicker: 'למורים',
			teacherTitle: 'תמונת מצב של הכיתה, בכל רגע.',
			teacherBody: 'הבדיקה והתרגול השוטף עוברים לאפליקציה. לכם נשאר הזמן ללמד.',
			teacherFeatures: [
				{
					title: 'מי מוכן למבחן',
					body: 'ציון המבחן האחרון והתקדמות בשיעורים, לכל תלמיד ולכל מודול.'
				},
				{ title: 'איפה נתקעים', body: 'סוגי השאלות שהכיתה מתקשה בהם, כדי לדעת מה ללמד מחר.' },
				{
					title: 'כתיבה עם משוב',
					body: 'חיבורים נבדקים לפי מחוון הבגרות, ואתם רואים את המשוב שהתלמידים קיבלו.'
				},
				{ title: 'משימות לכיתה', body: 'שולחים לכיתה שיעור או מבחן, עם תאריך יעד.' }
			],
			trust: [
				{
					title: 'בנוי לפי הבגרות',
					body: 'כל המודולים ב-4 ו-5 יחידות, מבחנים בפורמט הבחינה ומשוב על כתיבה לפי המחוון הרשמי.'
				},
				{
					title: 'פרטיות התלמידים קודם',
					body: 'אנחנו לא מוכרים מידע ואין פרסומות. צוות בית הספר רואה רק את התלמידים שלו.'
				},
				{
					title: 'נבנה על ידי מורים',
					body: '20 שנות ניסיון בהכנה לבגרות, בתוך כל שיעור ובכל משוב.'
				}
			],
			pricingKicker: 'מחיר',
			pricingTitle: 'משלמים לפי מספר התלמידים.',
			pricingBody:
				'מחיר שנתי לכל תלמיד, שיורד ככל שמצטרפים יותר. הצעת מחיר מסודרת לפני שמתחילים, וחשבונית אחת לארגון.',
			pricingPoints: ['כל המודולים ב-4 ו-5 יחידות', 'מסך מורה לכל כיתה', 'ליווי והטמעה אישיים'],
			pilotTitle: 'פיילוט חינם לכיתה אחת',
			pilotBody: 'חודש מלא לכיתה אחת, בלי התחייבות. בסופו תראו את הנתונים ותחליטו.',
			faqTitle: 'שאלות נפוצות',
			faq: [
				{
					q: 'מה התלמידים צריכים?',
					a: 'טלפון או מחשב עם דפדפן. כל תלמיד נכנס עם מייל וקוד הכיתה.'
				},
				{
					q: 'איך משלבים את זה בשיעורים?',
					a: 'איך שנוח לכם: תרגול בכיתה, משימות לבית, או שילוב של השניים.'
				},
				{
					q: 'איך משלמים?',
					a: 'לפי הצעת מחיר, עם חשבונית מס לארגון. התלמידים וההורים לא משלמים דבר.'
				},
				{
					q: 'זה מתאים גם למרכזי למידה ולרשויות?',
					a: 'כן. כל ארגון שמכין תלמידים לבגרות באנגלית יכול לפתוח קבוצות ולעקוב אחריהן.'
				}
			],
			contactKicker: 'צרו קשר',
			contactTitle: 'בואו נדבר על הכיתות שלכם.',
			contactBody: 'השאירו פרטים ונחזור אליכם לתאם שיחה קצרה.',
			form: {
				name: 'שם מלא',
				role: 'תפקיד',
				rolePlaceholder: 'למשל: מורה לאנגלית',
				org: 'בית ספר או ארגון',
				students: 'מספר תלמידים, בערך',
				phone: 'טלפון',
				email: 'מייל',
				submit: 'שליחה',
				note: 'השליחה פותחת את תוכנת המייל שלכם עם הפרטים, ונשאר רק ללחוץ על שליחה.',
				doneTitle: 'ההודעה מוכנה',
				doneBody: 'היא מחכה בתוכנת המייל. אחרי השליחה נחזור אליכם.',
				subject: 'EngUp לבתי ספר'
			}
		}
	},
	about: {
		title: 'אודות',
		metaDescription:
			'EngUp נבנתה בהובלת ד״ר אמיל הלון, דוקטור לספרות אנגלית עם 20 שנות הוראה. באפליקציה: אסטרטגיות לבחינה, תרגול ממוקד, משימות כתיבה ומבחנים בתנאי בגרות ל-4 ו-5 יחידות.',
		lead: 'עשרים שנות ניסיון בכיתה. עכשיו בכיס שלכם.',
		intro:
			'EngUp נולדה בכיתה, מתוך שנים של הכנת תלמידים לבגרות ב-4 ו-5 יחידות. אנחנו מכירים את הבחינה, ומכירים אתכם: את הרגע שנתקעים מול מילה לא מוכרת, את הטעויות שחוזרות, ואת מה שבאמת עוזר.',
		teacher: {
			name: 'ד״ר אמיל הלון',
			role: 'מייסד שותף וראש הצוות הפדגוגי',
			credentials: [
				'דוקטור לספרות אנגלית מאוניברסיטת בר־אילן',
				'עמית בתר־דוקטורט באוניברסיטת בן־גוריון בנגב',
				'מרצה באקדמיה ומכשיר מורים לאנגלית',
				'20 שנה של הוראה והכנה לבגרות'
			],
			quote:
				'לאורך השנים, מהתיכון ועד האקדמיה, למדתי שהצלחה לא תלויה רק בכמה יודעים, אלא ביכולת להשתמש בידע נכון. בניתי את EngUp כדי שהכלים, האסטרטגיות והביטחון האלה יהיו אצלכם, בכל מקום ובכל זמן. והמטרה היא לא רק הבגרות: המיומנויות האלה ילוו אתכם גם באקדמיה ובהמשך הדרך.'
		},
		motto: 'We Learn What We Teach.',
		mottoGloss:
			'מלמדים מתוך ידע, וממשיכים ללמוד בעצמנו. התכנים משתפרים כל הזמן לפי מה שעוזר לתלמידים.',
		sections: [
			{
				title: 'לא רק ללמוד אנגלית. לדעת איך להצליח.',
				body: [
					'בבגרות לא מספיק לדעת מילים. צריך להבין מה השאלה באמת מבקשת, למצוא את ההוכחה בטקסט ולבנות תשובה שעומדת בדרישות.',
					'לכל חלק בבחינה אנחנו מלמדים דרך עבודה ברורה, ומתרגלים אותה עד שהיא נעשית טבעית. אנחנו לא מסתפקים בתשובה הנכונה: מלמדים אתכם איך להגיע אליה לבד.'
				]
			},
			{
				title: 'מאחורי האפליקציה, מורים אמיתיים',
				body: [
					'המורים שלנו כתבו כל שיעור וכל תרגיל, ובנו משוב מדויק לכל תשובה. הם יודעים איפה נתקעים ומה עוזר להתקדם.',
					'ובחלק מהמסלולים הם גם מלמדים אתכם בשיעור וידאו חי כל שבוע, בקבוצה קטנה: שואלים כל מה שלא ברור, מתרגלים ומתכוננים יחד.'
				]
			},
			{
				title: 'להגיע לבחינה עם תחושת שליטה',
				body: [
					'ביטחון בבחינה הוא לא עניין של מזל. הוא בא מתרגול נכון ומהיכרות עם הבחינה. אצלנו מתאמנים עם טיימר, ציון ומשוב, עד שתנאי הבחינה מרגישים כמו בבית.'
				]
			}
		],
		finalTitle: 'הבגרות היא היעד הקרוב. האנגלית נשארת לכל החיים.',
		cta: 'בחרו מסלול'
	},
	plans: {
		title: 'מסלולים',
		headline: 'הכנה לבגרות עם מורה, בפחות משליש ממחיר של מורה פרטי',
		subtitle:
			'תרגול יומי באפליקציה, מבחנים בתנאי אמת ומורה אמיתי בשיעור חי. מתחדש אוטומטית, ומבטלים בכל רגע.',
		launchTitle: 'מחיר השקה עד 31.12',
		launchBody: (price: number) =>
			`מצטרפים למסלול הקבוצתי ב-${price} ₪ לחודש, והמחיר נשאר נעול לכל התקופה שבחרתם.`,
		launchCountdown: (days: number) =>
			days === 1 ? 'היום האחרון למחיר ההשקה' : `נשארו ${days} ימים למחיר ההשקה`,
		launchLine: (price: number) => `מחיר השקה עד 31.12. אחרי ההשקה: ${price} ₪`,
		anchorTitle: 'כמה עולה להתכונן לבגרות?',
		anchorTutor: 'מורה פרטי, שיעור בשבוע',
		anchorUs: 'מסלול קבוצתי, שיעור בשבוע ואפליקציה',
		perMonth: 'לחודש',
		currency: '₪',
		cycleLabel: 'תקופת תשלום',
		cycles: {
			month: 'חודשי',
			pack3: '3 חודשים',
			pack6: '6 חודשים'
		} as Record<string, string>,
		installments: (months: number, price: number) => `אפשר ב-${months} תשלומים של ${price} ₪`,
		instead: 'במקום',
		save: (percent: number) => `חוסכים ${percent}%`,
		paidMonthly: 'משלמים חודש בחודש, בלי התחייבות',
		packTotal: (months: number, total: string) => `תשלום אחד של ${total} ₪ ל-${months} חודשים`,
		popular: 'הכי פופולרי',
		choose: 'בחירה',
		chooseFeatured: 'מתחילים עכשיו',
		addCobe: 'הוספת COBE',
		addCobeHint: 'תרגול לבחינה בעל פה עם שיחת AI',
		addCobePrice: (price: string) => `+₪${price}`,
		cobeIncluded: 'כולל COBE',
		extension: 'צריכים עוד זמן? מאריכים בכל רגע בעוד חודש.',
		guarantee: 'לא מתאים לכם? ברכישה הראשונה מבטלים תוך 7 ימים ומקבלים את כל הכסף בחזרה.',
		renewal:
			'בסוף התקופה המנוי מתחדש אוטומטית לחודש נוסף, במחיר החודשי. נזכיר במייל שבוע לפני, ומבטלים בכל רגע בהגדרות.',
		compareTitle: 'השוואה מלאה',
		compareFeature: 'מה מקבלים',
		compareRows: [
			{ label: 'כל היחידות והמודולים', values: [true, true] },
			{ label: 'מבחני בגרות בתנאי אמת', values: [true, true] },
			{ label: 'משוב מיידי על כתיבה', values: [true, true] },
			{ label: 'אוצר מילים עם חזרות חכמות', values: [true, true] },
			{ label: 'שיעור וידאו קבוצתי עם מורה', values: [false, 'כל שבוע'] }
		] as { label: string; values: (boolean | string)[] }[],
		enterpriseName: 'ארגונים',
		enterpriseTitle: 'בית ספר, מכללה או קבוצת לימוד?',
		enterpriseBody: 'מסלול לכיתות ולבתי ספר שלמים, בתמחור שמותאם לכם.',
		enterpriseFeatures: [
			'מקומות לימוד לכל הכיתה או בית הספר',
			'מעקב התקדמות למורים',
			'חשבונית אחת לארגון',
			'ליווי והטמעה אישיים'
		],
		enterprisePrice: 'התאמה אישית',
		enterpriseChoose: 'כתבו לנו',
		enterpriseEmailSubject: 'מסלול ארגונים',
		cobeOnlyTitle: 'צריכים רק את הבחינה בעל פה?',
		cobeOnlyBody:
			'COBE הוא שיחה חיה באנגלית עם בינה מלאכותית, ומשוב אחרי כל תשובה. אפשר להוסיף אותו לכל מסלול, או לקנות רק אותו.',
		cobeOnlyChoose: 'רק COBE',
		faqTitle: 'שאלות נפוצות',
		/** `needs`: shown only on the launch version, once the guarantee is on (plans.ts GUARANTEE), or while COBE is visible. */
		faq: [
			{
				q: 'מה זה מחיר השקה?',
				a: 'מי שמצטרף עד 31.12 משלם פחות על השיעורים הקבוצתיים, והמחיר נשאר לכל התקופה שבחר.',
				needs: 'launch'
			},
			{
				q: 'כמה זה יוצא לעומת מורה פרטי?',
				a: 'שיעור פרטי בשבוע עולה בערך 600 ₪ בחודש. במסלול הקבוצתי מקבלים 4 שיעורים עם מורה ותרגול יומי באפליקציה, בפחות משליש מהמחיר.'
			},
			{
				q: 'ומה אם זה לא מתאים לנו?',
				a: 'ברכישה הראשונה מבטלים תוך 7 ימים ומקבלים את כל הכסף בחזרה. את החידוש האוטומטי מבטלים בכל רגע בהגדרות.',
				needs: 'guarantee'
			},
			{
				q: 'איך עובדים השיעורים עם המורה?',
				a: 'שיעור וידאו שבועי עם מורה בקבוצה קטנה, בתוך האפליקציה, בלי להתקין כלום. שואלים, מתרגלים ומתכוננים יחד למבחן.'
			},
			{
				q: 'למה COBE בנפרד?',
				a: 'COBE מבוסס על שיחה חיה עם בינה מלאכותית, וזה שימוש יקר יותר, ולכן הוא נפרד: מי שצריך אותו, מוסיף אותו.',
				needs: 'cobe'
			},
			{
				q: 'מה מתאים לי, 4 או 5 יחידות?',
				a: 'כל המסלולים כוללים את שתי הרמות. בוחרים רמה באפליקציה ואפשר להחליף בכל רגע.'
			}
		] as { q: string; a: string; needs?: 'launch' | 'guarantee' | 'cobe' }[],
		offers: {
			premium: {
				name: 'עצמאי',
				tagline: 'למי שמתאמן לבד, בקצב שלו',
				features: [
					'כל היחידות והמודולים, 4 ו-5 יחידות',
					'מבחני בגרות בתנאי אמת',
					'משוב מיידי על כתיבה',
					'אוצר מילים עם חזרות חכמות'
				]
			},
			group: {
				name: 'קבוצתי',
				tagline: 'למי שרוצה מורה שמלווה אותו כל שבוע',
				features: [
					'כל מה שבמסלול העצמאי',
					'שיעור וידאו שבועי עם מורה',
					'קבוצה קטנה, שואלים כל מה שלא ברור',
					'4 שיעורים בחודש, בפחות משליש ממחיר של מורה פרטי'
				]
			},
			cobe: { name: 'COBE', tagline: '', features: [] }
		} as Record<string, { name: string; tagline: string; features: string[] }>,
		debug: {
			title: 'תצוגות (דיבאג)',
			date: 'תאריך מדומה',
			presets: [
				{ label: 'היום', date: '' },
				{ label: 'פברואר', date: '2027-02-10' },
				{ label: 'קיץ, השנה הבאה', date: '2027-07-10' }
			],
			guarantee: 'הבטחת החזר',
			installments: 'תשלומים',
			version: 'גרסה',
			pricings: { regular: 'רגילה', launch: 'השקה' } as Record<string, string>,
			diffTitle: 'רגיל / השקה, ₪ לחודש',
			note: 'רק התצוגה משתנה. המחיר בתשלום נקבע בשרת לפי התאריך האמיתי.'
		}
	},
	checkout: {
		title: 'הצטרפות',
		yourPlan: 'המסלול שלכם',
		change: 'שינוי',
		account: 'החשבון',
		signedInAs: 'מחוברים בתור',
		notYou: 'לא אתם?',
		couponLabel: 'קוד הטבה',
		apply: 'הפעלה',
		price: 'מחיר',
		discount: 'הנחה',
		total: 'לתשלום',
		activate: 'הפעלת הגישה',
		pay: 'מעבר לתשלום',
		checking: 'בודקים...',
		paying: 'רגע, מאשרים את ההזמנה...',
		bumpTitle: 'להוסיף את COBE?',
		bumpBody: (price: string) => `תרגול לבחינה בעל פה עם שיחת AI, רק ${price} ₪ לחודש.`,
		packLine: (months: number) => `גישה ל-${months} חודשים מיום הרכישה`,
		installments: (months: number) => `עד ${months} תשלומים`,
		guarantee: 'לא מתאים? ברכישה הראשונה, החזר מלא תוך 7 ימים.',
		renewal: (price: string) =>
			`בסוף התקופה המנוי מתחדש אוטומטית לחודש נוסף ב-${price}. נזכיר במייל שבוע לפני, ומבטלים בכל רגע בהגדרות.`,
		termsLink: 'תנאי השימוש וההחזרים',
		doneTitle: 'הגישה פעילה!',
		doneBody: 'אפשר להתחיל ללמוד.',
		until: 'בתוקף עד',
		toApp: 'כניסה לאפליקציה',
		alreadyActive: 'כבר יש לכם גישה פעילה. רכישה נוספת של אותו מוצר תתחיל כשהגישה הנוכחית תסתיים.',
		signInFirst: 'כדי להמשיך, היכנסו או צרו חשבון. אחרי אישור המייל תחזרו לכאן.',
		errors: {
			unavailable: 'ההרשמה עדיין לא פתוחה. נסו שוב בקרוב.',
			unknown: 'הקוד לא נמצא. בדקו שהוקלד נכון.',
			expired: 'תוקף הקוד הסתיים.',
			'used-up': 'הקוד כבר נוצל עד הסוף.',
			'wrong-plan': 'הקוד לא מתאים למסלול הזה.',
			'already-used': 'כבר השתמשתם בקוד הזה.',
			'unknown-plan': 'המסלול לא זמין כרגע.',
			'payments-unavailable': 'התשלום באתר עוד לא פתוח. אם קיבלתם קוד, הזינו אותו למעלה.',
			network: 'אין חיבור לשרת. נסו שוב בעוד רגע.'
		} as Record<string, string>
	},
	paywall: {
		redeem: 'הפעלה',
		plans: 'לצפייה במסלולים',
		// The free version (lib/free.ts)
		badge: 'גרסת ניסיון חינמית',
		unlockAll: 'לפתיחת הכול',
		pill: 'במנוי',
		sheetTitle: 'פותחים את הגרסה המלאה',
		sheetTitleLesson: 'השיעור הזה כלול במנוי',
		sheetBody: 'בגרסת הניסיון פתוחים השיעורים הראשונים. במנוי נפתחים:',
		perks: ['כל השיעורים בכל המודולים', 'מבחני בגרות עם משוב', 'כל אוצר המילים'],
		haveCode: 'יש לי קוד',
		heroTitle: (module: string) => `פותחים את ${module}`,
		heroSub: 'השיעורים והמבחנים של המודול כלולים במנוי',
		heroCta: 'מה כלול',
		locks: {
			free: {
				title: 'החלק הזה כלול במנוי',
				body: 'בגרסה החינמית פתוחים השיעורים הראשונים. כדי לפתוח את כל השיעורים, המבחנים והמילים, בחרו מסלול. קיבלתם קוד? הזינו אותו כאן.'
			},
			cobe: {
				title: 'COBE לא כלול במסלול שלכם',
				body: 'הוסיפו את COBE כדי לתרגל לבחינה בעל פה עם שיחת AI. קיבלתם קוד? הזינו אותו כאן.'
			},
			app: {
				title: 'החלק הזה לא כלול במסלול שלכם',
				body: 'המסלול שלכם כולל את COBE. כדי לתרגל את שאר החומר, בחרו מסלול. קיבלתם קוד? הזינו אותו כאן.'
			}
		}
	},
	login: {
		title: 'התחברות',
		subtitle: 'היכנסו כדי להמשיך לתרגל',
		emailLabel: 'כתובת מייל',
		passwordLabel: 'סיסמה',
		passwordHint: 'לפחות 8 תווים',
		nameLabel: 'שם פרטי (לא חובה)',
		busy: 'רגע...',
		signIn: 'כניסה',
		forgot: 'שכחתי סיסמה',
		toSignUp: 'אין לכם חשבון? יצירת חשבון',
		signUpTitle: 'יצירת חשבון',
		consentLead: 'קראתי ואני מאשר/ת את ',
		consentTerms: 'תנאי השימוש',
		consentAnd: ' ואת ',
		consentPrivacy: 'מדיניות הפרטיות',
		consentAge: '. אני בן/בת 18 ומעלה, או שהורה או אפוטרופוס שלי מסכים.',
		signUp: 'יצירת חשבון',
		toSignIn: 'יש לכם חשבון? כניסה',
		forgotTitle: 'איפוס סיסמה',
		forgotSubtitle: 'נשלח לכם קישור לבחירת סיסמה חדשה.',
		sendLink: 'שליחת קישור',
		recoveryTitle: 'סיסמה חדשה',
		recoverySubtitle: 'בחרו סיסמה חדשה כדי להמשיך.',
		newPasswordLabel: 'סיסמה חדשה',
		savePassword: 'שמירה והמשך',
		captchaLoading: 'בודקים שאתם לא רובוט...',
		captchaSlow:
			'הבדיקה מתעכבת. אם זה נמשך, בדקו את החיבור או כבו חוסם פרסומות לאתר, ורעננו את העמוד.',
		checkEmailTitle: 'בדקו את המייל',
		confirmSent: 'שלחנו קישור אישור אל',
		confirmThenSignIn: 'אחרי האישור חוזרים לכאן ונכנסים עם הסיסמה.',
		enteredAddress: 'הכתובת שהזנתם',
		wrongAddress: 'טעות בכתובת? לתיקון',
		didYouMean: 'התכוונתם ל־',
		fixAddress: 'כן, תקנו',
		resetSent: 'אם יש חשבון עם הכתובת הזאת, שלחנו אליה קישור לבחירת סיסמה חדשה.',
		resendConfirm: 'שליחה מחדש של מייל האישור',
		haveUser: 'יש לכם חשבון? כניסה',
		backToSignIn: 'חזרה לכניסה',
		backToSite: 'חזרה',
		otpOption: 'כניסה עם קוד בהודעה',
		otpSoon: 'בקרוב',
		otpTitle: 'כניסה עם קוד',
		otpSubtitle: 'נשלח לכם קוד חד-פעמי בהודעה.',
		phoneLabel: 'מספר טלפון',
		sendOtp: 'שליחת קוד',
		otpLabel: 'הקוד מההודעה',
		verifyOtp: 'כניסה',
		errors: {
			badCredentials: 'המייל או הסיסמה לא נכונים.',
			notConfirmed: 'המייל עוד לא אושר. אשרו אותו דרך הקישור שנשלח אליכם.',
			weakPassword: 'הסיסמה חלשה מדי. צריך לפחות 8 תווים, עם אות גדולה, אות קטנה ומספר.',
			rateLimit: 'נשלחו הרבה בקשות. נסו שוב בעוד כמה דקות.',
			alreadyRegistered: 'כבר יש חשבון עם המייל הזה. התחברו, או אפסו את הסיסמה אם שכחתם אותה.',
			invalidEmail: 'כתובת המייל לא תקינה. בדקו שאין בה טעות.',
			offline: 'אין חיבור לאינטרנט. בדקו את החיבור ונסו שוב.',
			banned: 'החשבון הזה חסום. כתבו לנו דרך התמיכה.',
			samePassword: 'זו הסיסמה הקיימת. בחרו סיסמה חדשה.',
			linkExpired:
				'תוקף הקישור פג, או שכבר השתמשו בו. היכנסו עם המייל והסיסמה, ואם המייל עוד לא אושר תוכלו לבקש קישור חדש.',
			signupClosed: 'ההרשמה סגורה כרגע.',
			captcha: 'לא הצלחנו לוודא שאתם לא רובוט. נסו שוב.',
			generic: 'משהו השתבש. נסו שוב בעוד רגע.'
		},
		resent: 'שלחנו שוב. בדקו גם בתיקיית הספאם.'
	},
	home: {
		greeting: (part: 'morning' | 'noon' | 'evening' | 'night', name?: string) =>
			`${{ morning: 'בוקר טוב', noon: 'צהריים טובים', evening: 'ערב טוב', night: 'לילה טוב' }[part]}${name ? `, ${name}` : ''}!`,
		daysToExam: (n: number) => (n === 1 ? 'יום אחד לבגרות' : `${n} ימים לבגרות`),
		daysShort: (n: number) => (n === 1 ? 'יום אחד' : `${n} ימים`),
		streak: (n: number) => (n === 1 ? 'יום אחד ברצף' : `${n} ימים ברצף`),
		skills: {
			vocab: 'אוצר מילים',
			reading: 'הבנת הנקרא',
			writing: 'כתיבה',
			speaking: 'דיבור',
			literature: 'ספרות'
		},
		hookResume: 'יש לכם מבחן שלא סיימתם',
		hookReady: 'מוכנים למבחן!',
		hookWords: (n: number) => `${n} מילים להיום`,
		meterLessons: 'שיעורים',
		hookToExam: (n: number) =>
			n === 1 ? 'עוד שיעור אחד עד שמוכנים למבחן' : `עוד ${n} שיעורים עד שמוכנים למבחן`,
		hookLessonsLeft: (n: number) => (n === 1 ? 'עוד שיעור אחד' : `עוד ${n} שיעורים`),
		hookOpen: 'פותחים את המודול',
		tileExam: 'שיא במבחן',
		tileUntested: 'טרם',
		examSoon: 'בקרוב',
		todayStart: 'מתחילים',
		lessonNext: 'השיעור הבא',
		examMidway: 'יש לכם מבחן שלא סיימתם',
		continueCta: 'המשיכו',
		lessonMidway: 'באמצע השיעור',
		desktopNote: 'שיעור כתיבה - הכי נוח מהמחשב',
		examReason: {
			resume: 'יש לכם מבחן שלא סיימתם. אי אפשר להמשיך אותו, אז מתחילים מחדש.',
			ready: 'סיימתם את רוב המסלול. זמן לבדוק את עצמכם במבחן בתנאי בגרות.',
			'path-done': 'סיימתם את המסלול. עכשיו מתאמנים על הדבר האמיתי.'
		},
		examsTitle: 'מבחני תרגול',
		examsSoonDesc: 'מבחני המודול יתווספו בקרוב',
		examsOpen: (total: number) => (total === 1 ? 'מבחן אחד זמין' : `${total} מבחנים זמינים`),
		examsSummary: (taken: number, total: number, best: number) =>
			`${taken} מתוך ${total} · שיא ${best}`,
		examsFirst: 'למבחן הראשון',
		examsNext: 'למבחן הבא',
		wordsDone: 'סיימתם להיום',
		toPath: 'למסלול המלא',
		cobeParts: 'שיעורים לפי חלקי הבחינה',
		cobeSpeaking: 'תרגול דיבור'
	},
	liveLesson: {
		title: 'שיעור קבוצתי',
		liveTitle: 'השיעור עכשיו',
		noDate: 'מועד השיעור הבא יפורסם כאן בקרוב',
		today: 'היום',
		tomorrow: 'מחר',
		join: 'הצטרפות לשיעור',
		calendar: 'ליומן',
		calendarLabel: 'הוספה ליומן',
		calendarTitle: 'שיעור קבוצתי באנגלית - EngUp',
		calendarNote: 'נכנסים לשיעור מהאפליקציה:',
		all: 'לוח השיעורים',
		recording: 'צפייה בהקלטה של השיעור האחרון',
		opensTab: '(נפתח בחלון חדש)',
		recordingFailed: 'ההקלטה לא נפתחה. נסו שוב בעוד רגע.',
		upsellTitle: 'שיעור קבוצתי עם מורה',
		upsellSub: 'כל שבוע, בשידור חי',
		upsellCta: 'לפרטים'
	},
	monthCalendar: {
		prev: 'החודש הקודם',
		next: 'החודש הבא',
		today: 'היום',
		marks: { lesson: 'יש שיעור', past: 'היה שיעור', cancelled: 'השיעור בוטל' }
	},
	lessonsPage: {
		title: 'שיעורים קבוצתיים',
		next: 'השיעור הבא',
		live: 'השיעור עכשיו',
		empty: 'עוד אין שיעורים בלוח. המועדים יופיעו כאן.',
		inMinutes: (n: number) => (n <= 1 ? 'בעוד דקה' : `בעוד ${n} דקות`),
		inHours: (n: number) => (n === 1 ? 'בעוד שעה' : n === 2 ? 'בעוד שעתיים' : `בעוד ${n} שעות`),
		inDays: (n: number) => (n === 1 ? 'מחר' : n === 2 ? 'בעוד יומיים' : `בעוד ${n} ימים`),
		joinHint: 'הכניסה נפתחת 10 דקות לפני תחילת השיעור.',
		with: 'עם ד״ר אמיל הלון',
		dayEmpty: 'אין שיעור ביום הזה.',
		status: { cancelled: 'בוטל', over: 'הסתיים', live: 'עכשיו' },
		manage: 'ניהול לוח השיעורים',
		recordingTitle: 'הקלטה',
		lockedSub: 'שיעור חי עם מורה בכל שבוע, בתוך האפליקציה. כלול במסלול הקבוצתי.',
		unavailable: 'השיעורים לא זמינים כרגע. נסו שוב בעוד רגע.'
	},
	lessonRoom: {
		title: 'שיעור קבוצתי',
		with: 'השיעור עם ד״ר אמיל הלון',
		nameLabel: 'איך יקראו לכם בשיעור?',
		nameHint: 'זה השם שהמורה ושאר התלמידים יראו. שם פרטי ואות ראשונה של שם המשפחה מספיקים.',
		devices: 'הדפדפן יבקש גישה למצלמה ולמיקרופון.',
		join: 'כניסה לשיעור',
		joining: 'נכנסים...',
		frameTitle: 'שיעור הווידאו',
		waitingHint:
			'בכניסה תחכו רגע עד שהמורה יכניס אתכם. המיקרופון והמצלמה כבויים, ומדליקים כשרוצים.',
		end: 'סיום השיעור לכולם',
		endConfirm: 'לסיים את השיעור לכולם? כל המשתתפים יוצאו, ואי אפשר יהיה להיכנס שוב.',
		endYes: 'כן, לסיים',
		endNo: 'ביטול',
		ending: 'מסיימים...',
		endFailed: 'הסיום לא הצליח. נסו שוב.',
		ended: 'השיעור הסתיים',
		endedSub: 'תודה שהשתתפתם. נתראה בשיעור הבא.',
		back: 'ללוח השיעורים',
		errors: {
			name: 'כתבו שם של 2 עד 30 אותיות.',
			closed: 'השיעור עוד לא פתוח. אפשר להיכנס מ-10 דקות לפני שהוא מתחיל.',
			ended: 'השיעור הסתיים. נתראה בשיעור הבא.',
			locked: 'השיעורים הקבוצתיים לא כלולים במסלול שלכם.',
			failed: 'הכניסה לא הצליחה. נסו שוב בעוד רגע.'
		}
	},
	streak: {
		title: 'הרצף שלי',
		thisWeek: (days: number, goal: number) => `${days} מתוך ${goal} ימי תרגול השבוע`,
		goalMet: 'עמדתם ביעד השבועי!',
		toGoal: (n: number) => (n === 1 ? 'עוד יום אחד ליעד השבועי' : `עוד ${n} ימים ליעד השבועי`),
		weekDays: ['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'],
		dayStreak: 'ימים ברצף',
		weekStreak: 'שבועות ביעד',
		totalDays: 'ימי תרגול',
		history: '12 השבועות האחרונים',
		rule: 'יום תרגול = סיימתם סבב בשיעור או הגשתם מבחן.'
	},
	streakModal: {
		started: 'התחלתם רצף!',
		continued: 'הרצף ממשיך!',
		days: (n: number) => (n === 1 ? 'יום ברצף' : 'ימים ברצף'),
		startedSub: 'תרגלו גם מחר והרצף יגדל.',
		continuedSub: 'עוד יום של תרגול - ככה מתקדמים.',
		cta: 'המשיכו'
	},
	onboarding: {
		step: (current: number, total: number) => `שלב ${current} מתוך ${total}`,
		nameTitle: 'איך קוראים לכם?',
		nameDesc: 'אפשר לדלג ולהוסיף אחר כך בהגדרות.',
		nameOptional: 'לא חובה',
		skip: 'דילוג',
		namePlaceholder: 'השם הפרטי',
		goalTitle: 'מה המטרה שלכם?',
		goalDesc: 'נבנה לכם מסלול לפי רמת היחידות.',
		units4: '4 יחידות',
		units5: '5 יחידות',
		undecided: 'עוד לא החלטתי',
		examTitle: 'מתי הבגרות?',
		examDesc: 'נספור יחד את הימים עד הבחינה.',
		examUnknown: 'עוד לא ידוע',
		seasonWinter: 'חורף',
		seasonSummer: 'קיץ',
		next: 'המשך',
		finish: 'יאללה, מתחילים'
	},
	quiz: {
		startButton: 'התחלת מבחן',
		exitLabel: 'יציאה מהמבחן',
		nextButton: 'הבא',
		submitButton: 'הגשת המבחן',
		partProgress: (current: number, total: number) => `חלק ${current} מתוך ${total}`,
		questionProgress: (current: number, total: number) => `שאלה ${current} מתוך ${total}`,
		exitPromptTitle: 'לצאת מהמבחן?',
		exitPromptDesc: 'אם תצאו עכשיו, כל מה שעשיתם במבחן יימחק ולא יישמר.',
		exitConfirm: 'יציאה מהמבחן',
		exitCancel: 'המשך במבחן',
		passedTitle: 'עברתם בהצלחה!',
		failedTitle: 'לא עברתם הפעם',
		autoScoreLabel: 'ציון אוטומטי',
		byPartTitle: 'פירוט לפי חלק',
		manualTitle: 'ממתין לבדיקה',
		manualDesc: 'המשימות האלה נבדקות ע״י מורה ולא נכללות בציון האוטומטי.',
		manualItem: (points: number) => `${points} נק׳`,
		backToQuizzes: 'חזרה למבחנים',
		totalScoreLabel: 'ציון',
		grading: 'בודקים את התשובות הפתוחות...',
		openAnswersTitle: 'תשובות פתוחות',
		closedAnswersTitle: 'שאלות סגורות',
		modelAnswerLabel: 'תשובה לדוגמה',
		unanswered: 'לא נבחרה תשובה.',
		notGraded: 'לא נבדקה - הבדיקה לא זמינה כרגע. בינתיים נספרת כ-0.',
		notGradedLimit: 'לא נבדקה - נגמרה מכסת הבדיקות להיום. אפשר לבדוק שוב מחר, בינתיים נספרת כ-0.',
		retryGrading: 'בדיקה חוזרת',
		essayLabel: 'משימת כתיבה',
		criterion: {
			content: 'תוכן וארגון',
			vocabulary: 'אוצר מילים',
			language: 'שימוש בשפה',
			mechanics: 'כתיב ופיסוק',
			// literature (D, F)
			clarity: 'בהירות',
			understanding: 'הבנה',
			evidence: 'פרטים מהיצירה',
			grammar: 'דקדוק'
		} as Record<string, string>,
		lengthDeduction: (points: number, words: number) =>
			`הורדה על אורך (${words} מילים): ${points}- נק׳`,
		readingDeduction: (grammar: number, spelling: number) =>
			[grammar && `הורדה על דקדוק: ${grammar}- נק׳`, spelling && `הורדה על כתיב: ${spelling}- נק׳`]
				.filter(Boolean)
				.join(' · '),
		gateZero: {
			empty: 'לא נכתבה תשובה.',
			'not-english': 'התשובה לא באנגלית.',
			'too-short': 'פחות מהמינימום של המילים - המשימה כולה מקבלת 0.'
		} as Record<string, string>,
		lastAttemptLabel: 'ניסיון אחרון',
		timeLeftLabel: 'זמן שנותר',
		timerToggleHint: 'לחצו כדי להסתיר או להציג את הזמן (הוא ממשיך לרוץ)',
		viewSolutionButton: 'צפייה בפתרונות',
		viewSolutionLocked: 'פתרו את המבחן פעם אחת כדי לפתוח',
		solutionTitle: 'פתרון',
		correctAnswerLabel: 'תשובה נכונה',
		focusPassage: 'מצב קריאה',
		exitFocusPassage: 'חזרה לשאלה',
		markerBar: 'סימון בטקסט',
		markerOpen: 'סימון בטקסט',
		markerClose: 'סיום סימון',
		markerScroll: 'גלילה',
		markerErase: 'מחיקת סימון',
		markerColors: {
			yellow: 'סימון צהוב',
			green: 'סימון ירוק',
			pink: 'סימון ורוד',
			blue: 'סימון כחול'
		},
		minimizePassage: 'הקטנת הקטע',
		expandPassage: 'הרחבת הקטע',
		passageLabel: 'קטע קריאה',
		questionLabel: (label: string | number) => `שאלה ${label}`,
		pointsShort: (points: number) => `${points} נק׳`,
		chooseRule: (n: number, total: number) => `ענו על ${n} מתוך ${total}`,
		chooseDone: (done: number, n: number) => `עניתם: ${done}/${n}`,
		chooseOver: (n: number) => `עניתם על יותר מ-${n}: נספרות ${n} הראשונות`,
		notCountedHere: 'התשובה הזו לא תיספר',
		clearAnswer: 'ניקוי תשובה',
		uncountedTitle: 'שאלות שלא נספרו',
		notCounted: 'לא נספרה',
		notChosen: 'לא נבחרה'
	},
	quizzes: {
		assortedTitle: 'מגוון מבחנים',
		takenLabel: 'מבחנים שנעשו',
		avgMinutesLabel: 'דקות בממוצע',
		avgGradeLabel: 'ציון ממוצע',
		rulesTitle: 'מבנה המבחן',
		questionsRule: (n: number) => `${n} שאלות`,
		timeRule: (minutes: number) => `${minutes} דקות`,
		writingRule: (min: number, max: number) => `כתיבה ${min}-${max} מילים`,
		answerLengthRule: (min: number, max: number) => `${min}-${max} מילים לכל תשובה`,
		scoreboardTitle: 'התוצאות שלכם',
		bestScoreLabel: 'השיא שלכם',
		lastScoreLabel: 'ניסיון אחרון',
		triesLabel: 'ניסיונות',
		statusNew: 'עוד לא ניסיתם',
		statusInProgress: 'באמצע',
		statusUnfinished: 'לא הוגש',
		unfinishedNote: 'הניסיון האחרון לא הוגש: הזמן נגמר לפני ההגשה.',
		statusBest: (best: number) => `שיא: ${best}`,
		prepTitle: 'לפני שמתחילים',
		feedbackRule: 'משוב אחרי ההגשה',
		prepDesc: 'תנאי אמת: שעון רץ. הלחץ? קשה באימונים, קל בקרב.',
		prepAgainTitle: 'עוד סיבוב',
		prepAgainDesc: 'אותו מבחן, אתם כבר יותר מוכנים. נסו לשבור את השיא.',
		prepClosing: 'לא צריך לדעת הכול, צריך לדעת איך לגשת. בהצלחה!',
		tipsTitle: 'איך עובדים נכון',
		// "Title - body": the part before " - " shows bold.
		tips: [
			'קראו את השאלות לפני הקטע - ככה יודעים מה לחפש.',
			'נתקעתם? דלגו וחזרו בסוף. אפשר לעבור בין החלקים.',
			'הציון כאן לא נחשב לשום דבר - רק מראה לכם על מה לעבוד.'
		],
		// Module C: what its lessons teach (reading method, then the writing paragraph).
		tipsC: [
			'קודם הנושא - כותרת ופסקה ראשונה. לא צריך להבין כל מילה.',
			'שימו לב למילים קטנות - but, however, because, not, only משנות משמעות.',
			'רמזור - ירוק: יודעים. צהוב: מחפשים. אדום: חוזרים בסוף.',
			'התשובה בטקסט - לפעמים במילים אחרות. בשאלות אמריקאיות: פסלו, ובחרו את מה שיש לו הוכחה בטקסט.',
			'שמרו 25-30 דקות לכתיבה - עמדה, הסבר, דוגמה. בדקו לפני ההגשה.'
		],
		// Module E: Part I reading + Part II vocabulary (no writing).
		prepDescExam:
			'השעון רץ, והמשוב יגיע רק בסיום. קצת לחץ? בדיוק בשביל זה מתאמנים. הציון לא משפיע על ציון הבגרות. הוא מראה במה אתם חזקים ומה כדאי לשפר.',
		tipsE: [
			'קודם מבינים על מה הטקסט - קראו כותרת ופסקה ראשונה כדי לזהות את הרעיון המרכזי. אחר כך עברו לשאלות, סמנו מילות מפתח וחפשו אותן בטקסט.',
			'לא נתקעים - שאלה קשה? דלגו וחזרו בסוף. אפשר לעבור בין השאלות והחלקים. ניהול זמן הוא חלק מההצלחה.',
			'לא צריך להבין כל מילה - צריך להבין מה שואלים, לדעת איפה לחפש ולבסס כל תשובה על הטקסט.'
		],
		// Module G: reading + a writing task.
		tipsG: [
			'קודם הנושא - קראו כותרת ופסקה ראשונה, ואז עברו לשאלות וחפשו מילות מפתח בטקסט.',
			'לא נתקעים - דלגו וחזרו בסוף. ניהול זמן הוא חלק מההצלחה.',
			'מתכננים לפני שכותבים - פתחו בעמדה ברורה (Thesis Statement), כתבו שתי פסקאות עם Topic Sentence, הסבר ודוגמה, וסיימו בסיכום.',
			'משאירים זמן לבדיקה - רעיון אחד בכל פסקה, ובדיקת דקדוק, איות ופיסוק.',
			'לא צריך אנגלית מסובכת - צריך להבין מה שואלים, לבסס על הטקסט ולכתוב ברור ומשכנע.'
		],
		// COBE (oral): same exam for 4 and 5 points; only the rubric differs.
		partsRule: (n: number) => `${n} חלקים`,
		recordingsRule: (n: number) => `${n} הקלטות`,
		timeRuleCobe: (minutes: number) => `${minutes} דקות כולל הקליפ`,
		prepDescCobe:
			'30 דקות לכל המבחן, כולל הצפייה בקליפ. המשוב מגיע בסיום, והציון לא משפיע על ציון הבגרות.',
		// Modules D and F: open questions on a literary work.
		tipsLit: [
			'ענו על כל חלקי השאלה - שאלה עם שני חלקים צריכה תשובה לשניהם.',
			'שני פרטים שונים מהיצירה - אירוע, מעשה או דימוי, ולכל פרט הסבר מה הוא מראה.',
			'במילים שלכם - אין צורך בציטוט מדויק. מילות קישור כמו because, for example, however עוזרות.',
			'בדקו לפני ההגשה - דקדוק, כתיב וסימני פיסוק.'
		],
		tipsCobe: [
			'כמה לדבר - בחלק ב׳ חובה לפחות דקה, ומומלץ עד שתיים. בחלקים א׳ ו-ג׳ כדקה לכל הקלטה. הקלטה של פחות מ-20 שניות מקבלת 0.',
			'שתי שאלות, הקלטה אחת - כל הקלטה עונה על סט של שתי שאלות. תשובה רק לאחת מורידה חצי מניקוד התוכן.',
			'חלק ג׳ מבוסס על הקליפ - התשובות צריכות להתבסס על מה שראיתם ושמעתם בו.',
			'מדברים, לא מקריאים - בבחינה האמיתית קריאה מדף או מפתקים פוסלת. נתקעתם? מותר להגיד Well, לתקן את עצמכם ולנסח מחדש.'
		],
		resumeButton: 'התחלה',
		retakeButton: 'ניסיון נוסף',
		solutionAfterTry: 'הפתרון נפתח אחרי שתגישו את המבחן פעם אחת.',
		lockedNote: (when: string) =>
			`אפשר לפתור את המבחן שוב ${when}. בינתיים אפשר לעבור על הפתרון ועל מה שטעיתם.`,
		lockedWhen: (time: string, today: boolean) => `${today ? 'היום' : 'מחר'} ב-${time}`,
		wordHelpTitle: 'תרגום בלחיצה',
		wordHelpLevels: {
			practice: 'תרגול',
			support: 'תמיכה מוגברת',
			exam: 'סימולציית בחינה'
		},
		wordHelpHint: {
			practice: 'מילים קשות בקטע מסומנות בקו מקווקו. לחצו על מילה כדי לראות את התרגום שלה.',
			support: 'עוד מילים בקטע מסומנות בקו מקווקו. לחצו על מילה כדי לראות את התרגום שלה.',
			exam: 'בלי תרגום, בדיוק כמו בבחינה.'
		}
	},
	unit: {
		modulePrefix: 'מודול',
		cobeName: 'בחינה בעל פה'
	},
	module: {
		examTitle: 'מבחנים'
	},
	deck: {
		title: 'אוצר מילים',
		intro: 'כל יום קצת: מילים חדשות, ומילים שכדאי לחזור עליהן לפני שהן נשכחות.',
		statDue: 'לחזרה היום',
		statLearning: 'בלמידה',
		statKnown: 'ידועות',
		wordsWon: (n: number) => (n === 1 ? 'שלטתם במילה אחת' : `שלטתם ב-${n} מילים`),
		wordsWonShort: (n: number) => `שלטתם ב-${n}`,
		wordsWonNone: '0 מילים',
		start: 'להתחיל תרגול',
		newOnly: (n: number) => (n === 1 ? 'מילה חדשה אחת' : `${n} מילים חדשות`),
		sessionSize: (reviews: number, fresh: number) =>
			[reviews ? `${reviews} לחזרה` : '', fresh ? `${fresh} חדשות` : '']
				.filter(Boolean)
				.join(' · '),
		allDoneTitle: 'סיימתם להיום!',
		continue: 'המשך תרגול',
		sessionLabel: 'תרגול מילים',
		listsTitle: 'הרשימות',
		listsNote:
			'ארבע הרשימות הרשמיות יחד הן אוצר המילים של הבגרות, וכולן נבחנות. כל רשימה מתקדמת בקצב שלה.',
		listTitle: (letter: string) => `רשימה ${letter}`,
		freeNote: (n: number) =>
			`בגרסה החינמית פתוחות ${n} המילים הראשונות של רשימה 1. שאר המילים והרשימות כלולים במנוי.`,
		promptMeaning: 'מה הפירוש?',
		promptContext: 'השלימו את המשפט:',
		promptDefinition: 'איזו מילה מתאימה להגדרה?',
		gatewayDue: (n: number) => (n ? `${n} לחזרה` : 'פתוח לתרגול'),
		howTitle: 'איך זה עובד?',
		how: [
			'מילה חדשה: כרטיס, שאלה קצרה והעתקה, כמו בשיעורי המילים במודול C.',
			'עניתם נכון? המילה תחזור בעוד כמה ימים, וכל פעם בעוד יותר.',
			'טעיתם? היא חוזרת מחר.',
			'מילה שכבר כמעט ידועה חוזרת בפורמט של הבגרות: 6 מילים, 3 הגדרות.'
		]
	},
	lessons: {
		titlePrefix: 'שיעורים - מודול',
		emptyTitle: (letter: string) => `השיעורים של מודול ${letter} יתווספו בקרוב`,
		startHere: 'התחילו כאן',
		examNodeTitle: 'מבחן',
		examNode: (title: string) => `מבחן: ${title}`,
		/** A path node's name for screen readers (the eye gets the icon and the caption). */
		nodeLabel: (title: string, state: 'open' | 'done' | 'locked') =>
			state === 'done' ? `${title}, הושלם` : state === 'locked' ? `${title}, נעול` : title
	},
	lesson: {
		lessonLocked: 'השיעור הזה ייפתח בקרוב',
		progressLabel: 'התקדמות בשיעור',
		/** The node label's start button: always names the round about to be played. */
		start: 'מתחילים',
		startRound: (round: number) => `מתחילים סבב ${round}`,
		roundLabel: (current: number, total: number) => `סבב ${current} מתוך ${total}`,
		/** Shown on a not-yet-fully-passed node whose requiredRounds > 1, so it's
		 *  clear before starting that one pass isn't enough to open what's next. */
		roundsRequiredHint: (n: number) => `צריך לעבור ${n} סבבים כדי לפתוח את השלב הבא`,
		exitLabel: 'יציאה מהשיעור',
		prefaceButton: 'הסבר',
		prefaceTitle: 'תזכורת: הסבר השיעור',
		prefaceHint: 'זו רק הצצה - ההתקדמות שלכם נשמרת והתרגיל ממשיך מאותו מקום.',
		prefaceBack: 'חזרה לתרגיל',
		prefacePrev: 'הקודם',
		prefaceNext: 'הבא',
		continueButton: 'המשך',
		doneButton: 'סיום',
		completeTitle: 'כל הכבוד!',
		completeDesc: 'סיימתם את השיעור הזה.',
		toGold: (n: number) => (n === 1 ? 'עוד סבב אחד והשיעור הופך לזהב' : `עוד ${n} סבבים לזהב`),
		goldDone: 'שיעור זהב!',
		backToPath: 'חזרה למסלול',
		scoreLabel: 'תשובות נכונות',
		questionProgress: (current: number, total: number) => `שאלה ${current} מתוך ${total}`,
		nextQuestionButton: 'הבא',
		feedbackRight: ['נכון!', 'מעולה!', 'בדיוק!', 'יפה מאוד!'],
		feedbackWrong: 'כמעט',
		feedbackRetryLater: 'נחזור לשאלה הזאת בסוף הסבב.',
		feedbackLook: 'שווה להציץ בתשובה הנכונה לפני שממשיכים.',
		continueNextLesson: 'המשך לשיעור הבא',
		continueNextRound: 'המשך לסבב הבא',
		retryButton: 'עוד ניסיון',
		failTitle: 'כמעט!',
		failDesc: (percent: number) =>
			`כדי להמשיך צריך לפחות ${percent}% תשובות נכונות. אפשר לנסות שוב.`
	},
	// Shown as a small badge before each exercise screen, so the student
	// knows what they're about to do before it starts.
	exerciseKind: {
		listenHint: 'הקשיבו. הטקסט יופיע אחרי הבדיקה',
		mcq: 'תרגיל: שאלה אמריקאית',
		pickN: (n: number) => `סמנו ${n} תשובות נכונות`,
		markAll: 'תרגיל: סימון בטקסט',
		clozePick: 'תרגיל: השלימו את המשפט',
		order: 'תרגיל: סדרו בסדר הנכון',
		wordBankLabel: 'מילים לחיפוש',
		timedReading: 'תרגיל מתוזמן: קריאה',
		writingTask: 'משימת כתיבה',
		spellWordCopy: 'תרגיל: איות',
		spellWordListen: 'תרגיל: הכתבה',
		selfCheck: 'תרגיל: תשובה חופשית',
		speak: 'תרגיל: דיבור',
		video: 'צפייה בקליפ',
		passageQuiz: 'תרגיל: תשובה קצרה',
		sentenceCompletion: 'תרגיל: השלמת משפט',
		matchPairs: 'תרגיל: התאימו זוגות',
		matchDefinitions: 'תרגיל: התאימו מילה להגדרה',
		matchDefinitionsHint: 'בחרו הגדרה, ואז את המילה שמתאימה לה',
		answerKeyLabel: 'מפתח התשובה',
		hintButton: 'לא מבינים את השאלה? עזרה',
		tryAgain: (left: number) =>
			left === 1
				? 'לא בדיוק. נסו שוב - נשאר ניסיון אחד'
				: `לא בדיוק. נסו שוב - נשארו ${left} ניסיונות`,
		answerLabel: 'התשובה:',
		noColor: 'ללא צבע',
		submitButton: 'בדיקה',
		passedFeedback: 'יפה מאוד!',
		notPassedFeedback: 'כמעט - הצבע מראה מה פספסתם'
	},
	poem: {
		tapHint: 'לחצו על שורה כדי לראות אותה בעברית'
	},
	answerLang: {
		en: 'עונים באנגלית',
		he: 'עונים בעברית',
		speak: 'מדברים באנגלית',
		placeholderEn: 'כתבו כאן באנגלית...',
		placeholderHe: 'כתבו כאן בעברית...'
	},
	selfCheck: {
		placeholder: 'כתבו כאן...',
		revealButton: 'הצגת התשובה',
		modelAnswerLabel: 'תשובה לדוגמה',
		compareNote: 'אין ציון על המסך הזה - השוו את מה שכתבתם לתשובה שלמעלה.',
		wordCount: (n: number) => `${n} מילים`,
		wordTarget: (min: number, max: number) => `היעד: ${min}-${max} מילים`
	},
	phraseBank: {
		chip: 'ביטויים',
		title: 'בנק ביטויים',
		description:
			'משפטים מוכנים שעוזרים לדבר ברצף ומעשירים את אוצר המילים. הקשיבו, אמרו בקול, וסמנו בכוכב את אלה שתרצו לזכור.',
		mine: 'הביטויים שלי',
		fits: 'מתאים לשאלה הזאת',
		save: '+ לבנק',
		remove: 'הסרה מהבנק',
		added: '✓ בבנק'
	},
	chat: {
		title: 'שיחה עם AI',
		rowSub: 'שיחות קצרות באנגלית, לביטחון ושטף',
		rowCount: (n: number) => (n === 1 ? 'שיחה אחת עד עכשיו' : `${n} שיחות עד עכשיו`),
		intro: 'שיחות קצרות באנגלית. לא צריך להיות מושלמים - רק לדבר. כל משפט בקול מחזק את הביטחון.',
		tabBanter: 'שיחה חופשית',
		tabCobe: 'COBE קצר',
		surprise: 'הפתעה',
		surpriseSub: 'נושא אקראי',
		ownTopic: 'נושא משלכם',
		ownTopicSub: 'בקרוב',
		partA: 'חלק א׳ - שאלה אישית',
		partADesc: 'בוחרים אחד משני נושאים, עונים על 2 שאלות ושאלת המשך',
		partB: 'חלק ב׳ - הפרויקט',
		partBDesc: 'מספרים על הפרויקט שלכם: 2 שאלות ושאלת המשך',
		turn: (n: number, max: number) => `תור ${n} מתוך ${max}`,
		aiSpeaking: 'מקשיבים...',
		yourTurn: 'תורכם לדבר באנגלית',
		recording: 'מדברים... לחצו לסיום',
		thinking: 'חושבים...',
		keepGoing: 'מעולה! עברתם 20 שניות, אפשר להמשיך',
		tooShort: 'קצר מדי - נסו לענות במשפט או שניים',
		replay: 'שמיעה שוב',
		showTranscript: 'תמליל השיחה',
		failed: 'לא הצלחנו לשמוע את התשובה.',
		retry: 'שליחה שוב',
		recordAgain: 'הקלטה חדשה',
		limit: 'נגמרה מכסת השיחות להיום. נתראה מחר!',
		noMic: 'השיחה צריכה מיקרופון. אפשרו גישה למיקרופון בדפדפן ונסו שוב.',
		doneTitle: 'סיימתם שיחה באנגלית!',
		spoke: 'דיברתם',
		turns: 'תשובות',
		strengths: 'מה עבד טוב',
		phrases: 'ביטויים לפעם הבאה',
		closingFallback: 'כל שיחה כזאת מקרבת אתכם לדיבור חופשי. נתראה בשיחה הבאה!',
		again: 'שיחה נוספת',
		back: 'חזרה למודול',
		privacy: 'ההקלטה נשלחת ל-AI רק כדי לענות, ולא נשמרת אצלנו'
	},
	speakAi: {
		button: 'משוב AI על ההקלטה',
		listening: 'מקשיבים להקלטה...',
		failed: 'לא הצלחנו לבדוק עכשיו. נסו שוב בעוד רגע.',
		limit: 'נגמרה מכסת המשוב על הקלטות להיום. אפשר שוב מחר.',
		title: 'משוב AI',
		strengths: 'מה עבד',
		tips: 'מה לשפר',
		transcript: 'מה שמענו'
	},
	takeCompare: {
		firstTry: 'ההקלטה נשמרה כנקודת ההתחלה שלכם. בפעם הבאה תשמעו כמה התקדמתם.',
		title: 'ההתקדמות שלכם בשאלה הזאת',
		then: (s: number) => `בפעם הראשונה: ${s} שניות`,
		now: (s: number) => `עכשיו: ${s} שניות`,
		reachedNow: 'הגעתם ליעד - בפעם הראשונה לא!',
		listenFirst: 'האזינו לניסיון הראשון שלכם'
	},
	cobeReview: {
		title: 'ההקלטות שלכם',
		pendingTitle: 'בודקים את ההקלטות...',
		intro: 'כל הקלטה נבדקה לפי המחוון הרשמי של משרד החינוך, ברמה שלכם.',
		criterion: {
			topic: 'פיתוח התוכן',
			delivery: 'בהירות ושטף',
			vocabulary: 'אוצר מילים',
			language: 'מבנים ודקדוק'
		} as Record<string, string>,
		band: { high: 'גבוה', mid: 'בינוני', low: 'נמוך', none: 'חלש' } as Record<string, string>,
		notRecorded: 'לא הוקלטה תשובה - 0 נקודות.',
		seconds: (s: number) => `${s} שניות`,
		tooShort: (min: number) => `פחות מ-${min} שניות - לפי המחוון החלק מקבל 0.`,
		lengthOff: (p: number) => `הורדה של ${p}% מכל הקריטריונים על אורך ההקלטה (פחות מדקה)`,
		setOff: 'עניתם רק על חלק מהשאלות: חצי מהניקוד על פיתוח התוכן',
		failed: 'הבדיקה של ההקלטה הזו לא הצליחה. נסו שוב בעוד רגע.',
		limit: 'נגמרה מכסת הבדיקות להיום. נסו שוב מחר.',
		transcript: 'מה שמענו',
		strengths: 'מה עבד',
		tips: 'מה לשפר',
		deliveryFromText: 'בהירות ושטף נבדקו מהתמלול בלבד הפעם.',
		noGradeTitle: 'אין ציון למבחן',
		noGradeNote: 'בלי הקלטה בחלק ג׳ (הקליפ) המבחן לא מקבל ציון, כמו בבגרות.',
		practiced: (questions: number, percent: number) =>
			`${questions === 1 ? 'שאלה אחת תורגלה' : `${questions} שאלות תורגלו`} · ${percent}% מההקלטות הגיעו ליעד`
	},
	cobeExam: {
		continueButton: 'המשך במבחן',
		continueNote: (minutes: number) => `התחלתם את המבחן. נשארו ${minutes} דקות.`,
		timeUpNote: 'הזמן של המבחן נגמר. ממשיכים להגשה.',
		micTitle: 'בדיקת מיקרופון',
		micNote: 'לפני שמתחילים: הקליטו 3 שניות והקשיבו. ככה יודעים שהמבחן ישמע אתכם.',
		micStart: 'הקלטת בדיקה',
		micRecording: 'מקליטים...',
		micOk: 'שומעים את עצמכם? אפשר להתחיל.',
		micAgain: 'בדיקה נוספת',
		micBlocked: 'אין גישה למיקרופון. אשרו גישה בהגדרות הדפדפן ונסו שוב.',
		partOf: (n: number, total: number) => `חלק ${n} מתוך ${total}`,
		clipTab: 'הקליפ',
		setTab: (n: number) => `סט ${n}`,
		pickTitle: 'בחרו נושא אחד',
		pickNote: 'קראו את שני הנושאים ובחרו את זה שיש לכם יותר מה להגיד עליו.',
		pickButton: 'בוחרים בנושא הזה',
		switchTopic: 'החלפת נושא',
		switchTitle: 'להחליף נושא?',
		switchDesc: 'ההקלטות של הנושא הנוכחי יימחקו.',
		switchConfirm: 'החלפה ומחיקה',
		cancel: 'ביטול',
		record: 'התחלת הקלטה',
		stop: 'סיום הקלטה',
		recording: 'מקליטים',
		maxNote: (time: string) => `ההקלטה נעצרת אוטומטית אחרי ${time}`,
		autoStopped: 'ההקלטה הגיעה לזמן המקסימלי ונעצרה.',
		minMark: (time: string) => `מינימום ${time}`,
		takesTitle: 'ההקלטות שלכם',
		take: (n: number) => `הקלטה ${n}`,
		cloudTake: 'הקלטה ממכשיר אחר',
		tooShortTag: 'פחות מ-20 שניות',
		saving: 'שומרים בענן...',
		noMic: 'אין גישה למיקרופון. אשרו גישה בהגדרות הדפדפן כדי להקליט.',
		nextPart: 'לחלק הבא',
		toSubmit: 'לבחירת הקלטות והגשה',
		nextTitle: 'לעבור לחלק הבא?',
		nextDesc: 'אי אפשר לחזור לחלק הזה אחר כך.',
		nextEmpty: 'לא הקלטתם תשובה בחלק הזה, והוא יקבל 0.',
		nextConfirm: 'מעבר לחלק הבא',
		chooseTitle: 'בחרו הקלטה לכל סט',
		chooseNote: 'הקשיבו ובחרו את ההקלטה שתישלח לבדיקה. ההקלטה האחרונה מסומנת מראש.',
		chosen: 'נבחרה',
		missing: 'אין הקלטה - 0 נקודות',
		partBShort: 'פחות מדקה: יורדות נקודות מכל הקריטריונים',
		noPartC: 'אין הקלטה בחלק ג׳: המבחן לא יקבל ציון.',
		submit: 'הגשת המבחן',
		submitTitle: 'להגיש את המבחן?',
		submitDesc: 'ההקלטות שבחרתם יישלחו לבדיקה, וכל השאר יימחקו.',
		submitConfirm: 'הגשה',
		submitting: 'שולחים...',
		submitFailed: 'השליחה לא הצליחה. בדקו את החיבור ונסו שוב.',
		lockedFailed: 'כבר עשיתם את המבחן הזה ב-24 השעות האחרונות. נסו שוב מחר.',
		exitTitle: 'לצאת מהמבחן?',
		exitDesc: 'ההקלטות שמורות, ואפשר להמשיך מכל מכשיר. השעון ממשיך לרוץ.',
		exitConfirm: 'יציאה',
		exitCancel: 'המשך במבחן'
	},
	video: {
		playerTitle: 'הקליפ של חלק ג׳',
		placeholderTitle: 'כאן יופיע הקליפ',
		placeholderNote: 'הקליפ עוד לא הועלה. בינתיים אפשר לענות על השאלות כתרגול.'
	},
	speak: {
		start: 'התחלת הקלטה',
		stop: 'סיום',
		again: 'הקלטה חדשה',
		recording: 'מקליטים - הקלטה אחת, בלי עצירות',
		target: (time: string) => `יעד: ${time}`,
		reached: (time: string) => `יפה! דיברתם ${time} - עמדתם ביעד`,
		short: (time: string) => `דיברתם ${time}, קצת פחות מהיעד. אפשר להקליט שוב`,
		listenBack: 'האזינו לעצמכם',
		listenQuestion: 'הקשיבו לשאלה. היא תופיע אחרי ההקלטה',
		noMic: 'אין גישה למיקרופון, אז מודדים רק זמן. דברו בקול ולחצו סיום.',
		privacy: 'ההקלטה נשארת רק במכשיר הזה'
	},
	wordCard: {
		listenLabel: 'השמעה',
		listenSlowLabel: 'השמעה לאט',
		hookLabel: 'טיפ לזיכרון',
		exampleLabel: 'בטקסט',
		sentenceLabel: 'במשפט',
		examLabel: 'ככה זה יכול להיראות בבחינה',
		spellCopyPrompt: 'הקלידו את המילה באנגלית',
		spellListenPrompt: 'הקשיבו למילה והקלידו אותה באנגלית',
		inputPlaceholder: 'הקלידו כאן באנגלית...',
		correctFeedback: 'נכון!',
		incorrectFeedback: (word: string) => `כמעט. האיות הנכון: ${word}`
	},
	writingTask: {
		wordBankLabel: 'מילים לשימוש',
		linePlaceholder: (n: number) => `משפט ${n}...`,
		checkSentences: (n: number) => `כל ${n} המשפטים מולאו`,
		checkMinSentences: (n: number) => `לפחות ${n} משפטים`,
		checkMoves: (list: string) => `כל המהלכים שהמשימה ביקשה: ${list}`,
		movesMissing: (list: string) =>
			`חסר: ${list}. המשימה בונה על מה שלמדתם קודם - כל מהלך צריך להופיע.`,
		move: {
			stance: 'עמדה (I think...)',
			because: 'because',
			'in-addition': 'In addition',
			'for-example': 'For example',
			'for-instance': 'For instance',
			'as-a-result': 'As a result',
			'in-conclusion': 'In conclusion'
		} as Record<string, string>,
		timeUp: 'הזמן נגמר. בבחינה הייתם מגישים עכשיו - סיימו את המשפט ובדקו.',
		timeTaken: (time: string, limit: number) => `זמן כתיבה: ${time} (יעד: עד ${limit} דקות)`,
		reviewToggle: 'תשובה לדוגמה ובדיקה עצמית',
		checklistTitle: 'השוו לתשובה לדוגמה, וסמנו רק מה שבאמת יש אצלכם:',
		checklistDone: 'מעולה - זה בדיוק מה שהבודק מחפש.',
		checkLength: (min: number, words: number) =>
			`לפחות ${min} מילים (נספרו ${words}; שאלה שהועתקה לא נספרת)`,
		sentencesPhrase: (n: number) => (n === 1 ? 'משפט אחד' : n === 2 ? 'שני משפטים' : `${n} משפטים`),
		wordsPhrase: (n: number) => (n === 1 ? 'מילה אחת' : n === 2 ? 'שתי מילים' : `${n} מילים`),
		checkPunctuation: (capitalIsError: boolean, maxTypos: number) =>
			`${capitalIsError ? 'אות גדולה ונקודה בסוף' : 'נקודה בסוף'} - ${
				maxTypos === 0
					? 'ללא טעויות'
					: maxTypos === 1
						? 'טעות קטנה אחת מותרת'
						: `עד ${maxTypos} טעויות קטנות מותרות`
			}`,
		checkWordBank: (n: number) => `שימוש בלפחות ${n} מהמילים`,
		checkContent: 'תוכן: סיבות ספציפיות, בלי חזרות',
		checkAccepted: 'המשפט מתאים לאחת התשובות המתקבלות',
		acceptedExamples: 'למשל:',
		lintVague: (n: number, word: string) =>
			`משפט ${n}: "${word}" כללי מדי - מה בדיוק? הוסיפו פרט או הסבר.`,
		lintRepeat: (n: number, of: number) => `משפט ${n} חוזר על משפט ${of} - הוסיפו רעיון חדש.`,
		lintShort: (n: number) => `משפט ${n} קצר מדי - כתבו משפט מלא עם סיבה או פרט.`,
		lintNoDetail: (n: number) => `משפט ${n}: בדוגמה חסר פרט - מספר, שם, מקום או מקרה אמיתי.`
	},
	ocr: {
		button: 'סריקת כתב יד',
		albumTitle: 'אלבום הסריקה',
		takePhoto: 'צילום עכשיו',
		pickPhotos: 'בחירה מהגלריה',
		addPhoto: 'צילום עמוד',
		addFromGallery: 'מהגלריה',
		pageLabel: (n: number) => `עמוד ${n}`,
		moveEarlier: 'הזזה קדימה',
		moveLater: 'הזזה אחורה',
		replace: 'החלפת התמונה',
		remove: 'מחיקה',
		rotate: 'סיבוב',
		view: 'הצגה במסך מלא',
		closeView: 'סגירה',
		deleteMode: 'מצב מחיקה',
		selectAll: 'הכול',
		deleteSelected: (n: number) => `מחיקה (${n})`,
		read: (n: number) => (n === 1 ? 'קריאת העמוד' : `קריאת ${n} עמודים`),
		scanning: 'קוראים את הכתב...',
		hint: 'כתבתם על דף? צלמו אותו (אפשר כמה עמודים), בדקו ותקנו, והטקסט ייכנס לתשובה.',
		failed: 'לא הצלחנו לקרוא את התמונה. נסו שוב או הקלידו.',
		limit: 'נגמרה מכסת סריקת התמונות להיום. אפשר להקליד, או לסרוק שוב מחר.',
		empty: 'לא מצאנו טקסט באנגלית בתמונה. צלמו מקרוב ובאור טוב.',
		pageProgress: (i: number, n: number) => `קוראים עמוד ${i} מתוך ${n}...`,
		reviewTitle: 'בדיקת הטקסט שנקרא',
		reviewHint: 'השוו לדף שכתבתם ותקנו רק מה שנקרא לא נכון. [?] = מילה שלא הצלחנו לקרוא.',
		addPage: 'הוספת עמוד',
		insert: 'הכנסה לתשובה',
		cancel: 'ביטול'
	},
	writingCheck: {
		title: 'בדיקה אוטומטית',
		loading: 'בודקים...',
		allClear: 'לא נמצאו טעויות כתיב או פיסוק.',
		notEnglish: 'הטקסט צריך להיות באנגלית.',
		lengthOk: (min: number, max: number) => `אורך תקין (${min}-${max} מילים)`,
		lengthShort: (valid: number, deduction: number, min: number, max: number) =>
			deduction > 0
				? `קצר מדי: ${valid} מילים. בבחינה יורדות ${deduction} נקודות מהתוכן.`
				: `קצר מדי: ${valid} מילים. היעד הוא ${min}-${max}.`,
		lengthZero: 'מתחת ל-25 מילים - בבחינה המטלה כולה מקבלת 0.',
		lengthLong: (valid: number, max: number) =>
			`${valid} מילים - יותר מהיעד (${max}). אין הורדת נקודות, אבל קצרו אם אפשר.`,
		maybe: 'אולי',
		more: (n: number) => `ועוד ${n}...`,

		area: {
			mechanics: 'כתיב ופיסוק',
			language: 'שימוש בשפה',
			vocabulary: 'אוצר מילים'
		},
		rule: {
			typo: 'שגיאת כתיב',
			'capital-start': 'משפט מתחיל באות גדולה',
			'capital-i': 'האות I תמיד גדולה',
			'capital-name': 'ימים, חודשים, שפות ומקומות נכתבים באות גדולה',
			'end-mark': 'חסר סימן פיסוק בסוף המשפט',
			'space-before-mark': 'אין רווח לפני סימן פיסוק',
			'space-after-mark': 'צריך רווח אחרי סימן פיסוק',
			'repeat-word': 'מילה כפולה',
			'run-on': 'שני משפטים מחוברים בפסיק - עדיף לסיים משפט בנקודה',
			agreement: 'התאמה בין הנושא לפועל (he/she/it + s)',
			'be-agreement': 'התאמה בין הנושא ל-is/are',
			'verb-form': 'צורת הפועל אחרי מודאלי/to',
			'past-tense': 'מדובר בעבר - צריך זמן עבר',
			plural: 'צורת רבים, או מילה שאינה נספרת',
			article: 'a או an - לפי הצליל הראשון של המילה הבאה',
			preposition: 'מילת יחס',
			'word-order': 'סדר המילים',
			'double-comparative': 'לא משתמשים ב-more/most יחד עם צורת השוואה',
			'hebrew-ism': 'תרגום מילולי מעברית - באנגלית אומרים אחרת',
			'pronoun-repeat': 'הנושא מופיע פעמיים - מספיק אחד'
		} as Record<string, string>
	},
	feedback: {
		pass: 'עבודה טובה - התשובה מתאימה לשאלה',
		fail: 'התשובה עדיין לא מתאימה',
		checking: 'בודקים את התשובה...',
		partial: 'הבדיקה המלאה לא זמינה כרגע. אלה הטעויות שמצאנו בינתיים.',
		limit: 'נגמרה מכסת הבדיקות המלאות להיום. אלה הטעויות שמצאנו בינתיים, ומחר אפשר לבדוק שוב.',
		replayNote: 'השאלה תחזור בסוף השיעור.',
		tapHint: 'הטעויות מסומנות בתשובה שלכם - לחצו על סימון כדי לראות מה לתקן.',
		gate: {
			empty: 'עוד לא כתבתם תשובה.',
			'not-english': 'התשובה צריכה להיות באנגלית.',
			'too-short': 'התשובה קצרה מדי - הרחיבו אותה לפני הבדיקה.',
			unreadable: 'יש בטקסט [?] - מילה שלא נקראה. תקנו אותה ושלחו שוב.',
			typos: 'יש יותר מדי טעויות כתיב או פיסוק - תקנו אותן ושלחו שוב.',
			'accepted-miss': 'התשובה לא תואמת לאף אחת מהתשובות המתקבלות.',
			'word-bank': 'חסרות מילים מבנק המילים.'
		} as Record<string, string>,
		tag: {
			'off-topic': 'לא עונה על השאלה',
			incomplete: 'עונה רק על חלק מהשאלה',
			unclear: 'לא ברור מה הכוונה',
			repeats: 'חוזר על רעיון שכבר נאמר',
			'off-point': 'משפט שלא עוזר לענות על השאלה',
			'wrong-word': 'מילה אחרת מהמילה שהתכוונתם אליה',
			'word-choice': 'מילה לא מתאימה כאן',
			tense: 'זמן הפועל',
			agreement: 'התאמה בין הנושא לפועל',
			'word-form': 'צורת המילה (רבים, ing, שם תואר/תואר פועל)',
			preposition: 'מילת יחס',
			'word-order': 'סדר המילים',
			'missing-word': 'חסרה מילה',
			'extra-word': 'מילה מיותרת'
		} as Record<string, string>
	},
	install: {
		title: 'התקנה על הטלפון',
		heading: 'EngUp על מסך הבית',
		perks: ['נפתח במסך מלא, בלי שורת כתובת', 'תזכורת יומית לתרגול', 'אותו חשבון ואותה התקדמות'],
		installNow: 'התקנה',
		platforms: { ios: 'אייפון', android: 'אנדרואיד', desktop: 'מחשב' },
		steps: {
			ios: [
				'פותחים את האתר בספארי',
				'מקישים על כפתור השיתוף בתחתית המסך',
				'גוללים ובוחרים "הוספה למסך הבית" (Add to Home Screen)',
				'מקישים "הוספה" ופותחים את EngUp מהאייקון החדש'
			],
			android: [
				'פותחים את האתר בכרום',
				'מקישים על שלוש הנקודות בפינה העליונה',
				'בוחרים "התקנת אפליקציה" או "הוספה למסך הבית"',
				'מאשרים ופותחים את EngUp מהאייקון החדש'
			],
			desktop: [
				"פותחים את האתר בכרום או באדג'",
				'לוחצים על סמל ההתקנה בקצה שורת הכתובת',
				'מאשרים "התקנה"'
			]
		},
		iosNote: 'באייפון התזכורת היומית מגיעה רק לאפליקציה המותקנת, אז שווה להתקין.',
		inAppNote:
			'פתחתם את האתר מתוך אפליקציה אחרת. כדי להתקין, פתחו אותו בדפדפן: בתפריט בוחרים "פתיחה בדפדפן".',
		installedTitle: 'האפליקציה מותקנת',
		installedBody: 'נשאר צעד אחד: תזכורת יומית, כדי שהתרגול יהיה הרגל.',
		toPractice: 'חזרה לתרגול'
	},
	settings: {
		title: 'הגדרות',
		interfaceLanguage: 'שפת הממשק',
		interfaceLanguageEn: 'Interface language',
		appearanceSection: 'מראה ושפה',
		theme: 'ערכת נושא',
		themeSystem: 'אוטומטי',
		themeLight: 'בהיר',
		themeDark: 'כהה',
		goalSection: 'הפרופיל שלי',
		nameLabel: 'השם שלי',
		unitsLabel: 'רמת יחידות',
		examLabel: 'מועד הבגרות',
		practiceSection: 'חוויית תרגול',
		soundEffects: 'אפקטי קול',
		soundEffectsDesc: 'צליל בתשובה נכונה או שגויה',
		voice: 'קול המילים',
		voiceDesc: 'מי מקריא את מילות אוצר המילים',
		voiceFemale: 'סקיי (נקבה)',
		voiceMale: 'אדם (זכר)',
		dailyReminders: 'תזכורת יומית',
		dailyRemindersDesc: 'התראה אחת בשעה שתבחרו, רק בימים שעוד לא תרגלתם',
		remindersHour: 'שעת התזכורת',
		remindersBusy: 'רגע...',
		remindersDenied: 'ההתראות חסומות בדפדפן. אפשרו אותן בהגדרות האתר ונסו שוב.',
		remindersNeedInstall: 'במכשיר הזה התזכורות עובדות אחרי התקנה למסך הבית.',
		remindersInstall: 'להתקנה',
		remindersIosUpdate: 'תזכורות באייפון דורשות iOS 16.4 ומעלה. עדכנו את המכשיר ונסו שוב.',
		remindersInApp: 'כדי לקבל תזכורות, פתחו את האתר בדפדפן (ספארי או כרום) ולא מתוך אפליקציה.',
		remindersUnsupported: 'הדפדפן הזה לא תומך בהתראות. נסו בכרום או בספארי.',
		remindersFailed: 'לא הצלחנו לשמור. נסו שוב בעוד רגע.',
		installRow: 'התקנה על הטלפון',
		installRowDesc: 'אייקון במסך הבית, נפתח כמו אפליקציה',
		developerSection: 'מפתחים',
		debugTools: 'כלי דיבוג',
		debugToolsDesc: 'הצגת כפתור דיבוג צף בכל האפליקציה',
		opsPanel: 'פאנל צוות',
		opsPanelDesc: 'עלויות, משימות, שיעורים ותמונות מילים (בלשונית חדשה)',
		accountSection: 'חשבון',
		signedInAs: 'מחוברים בתור',
		signOut: 'יציאה',
		deleteAccount: 'מחיקת חשבון',
		deleteAccountDesc: 'מוחק את החשבון ואת ההתקדמות השמורה במכשיר הזה.',
		deleteHold: 'החזיקו לחיצה ממושכת כדי למחוק לצמיתות',
		deleteConfirm: 'למחוק לצמיתות? הקישו שוב לאישור',
		deleting: 'מוחקים...',
		deleteFailed: 'המחיקה לא הצליחה. נסו שוב בעוד רגע.',
		subscriptionSection: 'ניהול מנויים',
		subscriptionPeriod: (from: string, until: string) => `${from} - ${until}`,
		subscriptionRenews: (date: string, price: string) => `מתחדש ב-${date} לחודש נוסף, ב-${price} ₪`,
		subscriptionCancelled: (date: string) => `החידוש בוטל. הגישה פתוחה עד ${date}`,
		subscriptionReminder: 'תזכורת נשלחת במייל שבוע לפני כל חידוש.',
		cancelRenewal: 'ביטול',
		cancelAll: 'ביטול הכול',
		cancelRenewalHold: 'החזיקו לחיצה ממושכת כדי לבטל',
		cancelRenewalConfirm: 'לבטל את החידוש? הקישו שוב לאישור',
		cancelling: 'מבטלים...',
		cancelFailed: 'הביטול לא הצליח. נסו שוב בעוד רגע.',
		supportSection: 'עזרה ותמיכה',
		supportHint: 'נתקעתם, מצאתם טעות או שיש לכם רעיון? כתבו לנו, אנחנו עונים בדרך כלל תוך יום.',
		supportWhatsapp: 'וואטסאפ',
		supportWhatsappDesc: 'הדרך הכי מהירה',
		supportEmail: 'אימייל',
		supportMessage: 'היי, יש לי שאלה על האפליקציה:',
		supportSubject: 'פנייה מהאפליקציה',
		aboutSection: 'אודות',
		version: 'גרסה',
		versionValue: '0.1.0'
	},
	error: {
		defaultMessage: 'משהו השתבש',
		notFound: 'העמוד המבוקש לא נמצא',
		unitNotFound: 'רמת היחידות המבוקשת לא נמצאה',
		moduleNotFound: 'המודול המבוקש לא נמצא',
		examNotFound: 'המבחן המבוקש לא נמצא',
		noDeck: 'אין אוצר מילים למודול הזה',
		subtitle: 'אפשר לחזור לדף הבית ולהמשיך משם.',
		crashSubtitle: 'נסו לרענן את העמוד. אם זה חוזר, ספרו לנו בכפתור המשוב.',
		reload: 'רענון',
		backButton: 'חזרה לדף הבית'
	},
	testerFeedback: {
		button: 'משוב',
		title: 'דיווח ומשוב',
		description: 'ראיתם באג, משהו לא ברור או יש לכם רעיון? ספרו לנו, כל דיווח עוזר.',
		messageLabel: 'מה תרצו לספר לנו?',
		messagePlaceholder: 'מה קרה? מה ציפיתם שיקרה?',
		screenshot: 'צילום של המסך',
		screenshotDesc: 'המסך שמאחורי החלון הזה',
		noScreenshot: 'לא הצלחנו לצלם את המסך',
		contextNote: 'נצרף גם את כתובת העמוד ואת המסך בשיעור שבו אתם נמצאים.',
		send: 'שליחה',
		sending: 'שולחים...',
		sent: 'תודה! הדיווח הגיע אלינו.',
		failed: 'השליחה לא הצליחה. נסו שוב בעוד רגע.',
		limit: 'שלחתם הרבה דיווחים בשעה האחרונה. נסו שוב מאוחר יותר, או שלחו לנו מייל.',
		email: 'שלחו לנו מייל',
		emailSubject: 'משוב על EngUp'
	},
	/** Screen-reader-only words (the eye gets an icon or a color). */
	a11y: {
		right: 'תשובה נכונה',
		wrong: 'לא נכונה',
		pairMatched: (en: string, he: string) => `זוג נכון: ${en}, ${he}`,
		pairWrong: 'לא זוג. נסו שוב',
		missed: 'היה צריך לסמן',
		yourAnswer: 'התשובה שלכם'
	},
	/** /privacy, /terms and /accessibility. Plain Hebrew a student can read; facts and open items in docs/policies.md. */
	legal: {
		updated: 'עודכן לאחרונה: 14.12.2026',
		contact: 'support@engup.co.il',
		privacy: {
			intro:
				'אנחנו ב-EngUp שומרים על הפרטיות שלכם. כאן מוסבר בפשטות איזה מידע אנחנו שומרים, למה, עם מי הוא משותף ומה הזכויות שלכם. אנחנו פועלים בתום לב, ועושים כל מאמץ לשמור על המידע שלכם ולעמוד בכל דרישות החוק.',
			sections: [
				{
					title: 'בקצרה',
					items: [
						'הפרטים האישיים שאנחנו שומרים: כתובת מייל, שם (לא חובה), סיסמה מוצפנת, פרטי רכישות (בלי פרטי אשראי) וההתקדמות שלכם בלימוד.',
						'תשובות כתובות, הקלטות וצילומי כתב יד נשלחים ל-AI רק כדי לבדוק אותם, בלי פרטים מזהים.',
						'אנחנו לא מוכרים מידע ואין פרסומות. נתוני שימוש משמשים אותנו רק לשיפור האפליקציה.',
						'אפשר למחוק את החשבון בכל רגע, בהגדרות.',
						'מתחת לגיל 18? הראו את הדף הזה להורה. בהרשמה תאשרו שהוא מסכים.',
						'כשנפתח שירות חדש, נעדכן את המדיניות.'
					]
				},
				{
					title: 'מי אנחנו',
					body: [
						'EngUp היא אפליקציה להכנה לבגרות באנגלית. צוות EngUp אחראי על המידע שנשמר בה.',
						'לכל שאלה או בקשה בנושא פרטיות: support@engup.co.il.'
					]
				},
				{
					title: 'האם חובה למסור לנו מידע',
					body: [
						'אין חובה בחוק למסור לנו מידע. אתם מוסרים אותו מרצונכם ובהסכמתכם. עם זאת, בלי כתובת מייל אי אפשר לפתוח חשבון, ובלי לשלוח תשובות לבדיקה לא נוכל לתת עליהן משוב.'
					]
				},
				{
					title: 'הפרטים האישיים שלכם',
					body: ['מה אנחנו שומרים, למה, וכמה זמן:'],
					items: [
						'מייל וסיסמה, מתי אישרתם את התנאים, ואם בחרתם לקבל עדכונים במייל, גם מתי הסכמתם: כדי לפתוח חשבון, להתחבר, לשלוח מייל אישור ואיפוס סיסמה, ולתעד את ההסכמות. הסיסמה נשמרת מוצפנת, וגם אנחנו לא יכולים לראות אותה. נשמר עד שתמחקו את החשבון.',
						'שם (לא חובה), יחידות לימוד ומועד הבחינה: כדי לפנות אליכם בשם, להתאים את התוכן ולהראות כמה זמן נשאר לבחינה. נשמר עד שתמחקו את החשבון.',
						'רכישות (המסלול, קוד ההטבה, הסכום והתאריכים): כדי לתת לכם גישה ולנהל חשבונות כפי שהחוק דורש. פרטי אשראי לא נשמרים אצלנו. נשמר 7 שנים, כפי שחוקי המס דורשים, גם אחרי מחיקת החשבון.',
						'התקדמות: שיעורים שסיימתם, מילים שתרגלתם, ימי תרגול, ביטויים ששמרתם, מספר התרגולים בדיבור והמקום שבו עצרתם. במבחנים: הניסיון האחרון בכל מבחן, כולל התשובות שכתבתם (גם חיבורים) והמשוב שקיבלתם (במבחני COBE גם הטקסט שה-AI זיהה בהקלטה), והציונים של כל הניסיונות. כדי שתוכלו להמשיך מכל מכשיר ולראות את ההתקדמות לאורך זמן. נשמר עד שתמחקו את החשבון.'
					]
				},
				{
					title: 'מידע שנדרש כדי שהשירות יעבוד',
					items: [
						'מונה בדיקות AI (כמה בדיקות עשיתם בכל יום): למכסה הוגנת לכולם ולמניעת שימוש לרעה. נשמר עד שתמחקו את החשבון.',
						'תזכורות: אם הפעלתם תזכורת יומית, כתובת ההתראות של הדפדפן והשעה שבחרתם. התזכורת עוברת דרך שירות ההתראות של הדפדפן או הטלפון (כמו Google, Apple או Mozilla). נשמר עד שתכבו אותה, או שהדפדפן יבטל אותה.',
						'דיווחי משוב: מה שכתבתם, כתובת העמוד, המסך בשיעור או במבחן, גודל המסך, שפת הממשק, סוג הדפדפן והמכשיר, כתובת המייל ומספר החשבון שלכם, וצילום מסך (מסומן מראש, ואפשר לבטל אותו לפני השליחה, כי הוא עשוי להראות את התשובות שלכם). כדי לטפל בדיווח ולענות לכם. נשמר בתיבת המייל של הצוות כל עוד הוא נחוץ לטיפול בפנייה ולשירות, או עד שתבקשו למחוק.',
						'נתוני שימוש: אילו מסכים פתחתם, במה לחצתם, כמה זמן תרגלתם ואיפה התקשיתם. כדי להבין מה עובד ולשפר את האפליקציה, לשימוש פנימי בלבד: הם לא מתפרסמים ולא נמכרים. נשמרים כל עוד הם נחוצים לשיפור השירות.',
						'נתונים טכניים (כתובת IP, סוג דפדפן ומכשיר, זמני כניסה): לאבטחה, להגנה מפני רובוטים ולתיקון תקלות. נשמר עד 90 יום.'
					]
				},
				{
					title: 'מה לא נשמר אצלנו',
					items: [
						'הקלטות COBE בשיעורים ושיחות עם ה-AI: נשלחות לבדיקה ולא נשמרות אצלנו. נשמר רק מספר התרגולים, ובמבחן COBE גם הטקסט שה-AI זיהה בהקלטה והמשוב.',
						'הקלטות במבחן COBE: ההקלטות נשמרות במכשיר שלכם, וההקלטה האחרונה של כל סט נשמרת אצלנו (Supabase, במקום סגור) כדי שתוכלו להמשיך את המבחן ממכשיר אחר. כל ההקלטות נמחקות כשהמבחן נבדק, וההקלטות במכשיר נמחקות בהגשה וביציאה מהחשבון.',
						'צילומי כתב יד: נשלחים לזיהוי הטקסט ולא נשמרים אצלנו.',
						'הקלטות בתרגול השיעורים: נשמרות רק במכשיר שלכם, כדי שתוכלו לשמוע איך השתפרתם.',
						'הגדרות תצוגה ושפה: נשמרות רק במכשיר שלכם.'
					]
				},
				{
					title: 'בדיקה בעזרת AI',
					body: [
						'כדי לתת לכם משוב, תשובות כתובות, חיבורים, צילומי כתב יד והקלטות COBE נשלחים למודלים של OpenAI (GPT, ותמלול הקלטות), דרך שירות AI Gateway של Vercel. אם השירות של Vercel לא זמין, הבדיקה נשלחת ישירות ל-OpenAI.'
					],
					items: [
						'נשלחת רק התשובה עצמה, יחד עם השאלה. בלי שם, בלי מייל ובלי שום פרט שמזהה אתכם.',
						'המידע נשלח רק כדי לבדוק ולענות, ולא משמש לאימון מודלים.',
						'Vercel ו-OpenAI עשויות לשמור עותק לזמן מוגבל, לפי התנאים שלהן. הקישורים לתנאים בסעיף "עם מי המידע משותף".',
						'הציון והמשוב של ה-AI הם הערכה לתרגול בלבד. הם עלולים לטעות, ואינם משפיעים על שום דבר מחוץ לאפליקציה.',
						'אל תכתבו בתשובות פרטים אישיים שלא צריך.'
					]
				},
				{
					title: 'עם מי המידע משותף',
					body: [
						'אנחנו לא מוכרים מידע ולא מעבירים אותו למפרסמים. בתוך EngUp, רק אנשי צוות שצריכים את המידע לעבודתם יכולים לגשת אליו. נמסור מידע לרשויות רק אם החוק מחייב אותנו.',
						'המידע משותף רק עם ספקי שירות שעובדים בשבילנו, ורק במידע שהם צריכים כדי לתת את השירות. כל ספק שומר ומעבד את המידע לפי התנאים ומדיניות הפרטיות שלו, בקישורים שבסוף הסעיף:'
					],
					items: [
						'Supabase: מסד הנתונים והחשבונות (אירלנד).',
						'Vercel: אחסון האתר, השרתים ושירות AI Gateway (ארה״ב ואירופה).',
						'OpenAI: מודלי GPT לבדיקת תשובות, לקריאת צילומי כתב יד ולתמלול ובדיקה של הקלטות (ארה״ב).',
						'Google: תיבת המייל של הצוות ב-Gmail (ארה״ב ובעולם).',
						'Resend: שליחת מיילים, כמו אישור חשבון, איפוס סיסמה ודיווחי משוב (ארה״ב).',
						'ImprovMX: העברת מיילים שנשלחים אלינו לתיבת הצוות (צרפת וארה״ב).',
						'כלי לניתוח שימוש: כדי להבין איך משתמשים באפליקציה ולשפר אותה. כשנוסיף אותו, נפרט כאן את שם הספק.',
						'Cloudflare Turnstile: הגנה מפני רובוטים בהרשמה, בכניסה ובאיפוס סיסמה (ארה״ב ובעולם).',
						'YouTube (Google): הקליפים בחלק ג׳ של מבחני COBE מוטמעים מיוטיוב במצב פרטיות מוגברת, בלי עוגיות עד שמפעילים את הקליפ. כשמפעילים, Google מקבלת את כתובת ה-IP ופרטי הדפדפן לפי התנאים שלה (ארה״ב).',
						'Sentry: דיווח על תקלות, כדי שנוכל לתקן אותן מהר. נשלחים פרטי התקלה, הדף שבו קרתה, סוג הדפדפן והמכשיר ומספר החשבון, בלי מייל, בלי כתובת IP ובלי התשובות שלכם (גרמניה).',
						'Daily: שיחות הווידאו של השיעורים הקבוצתיים, והקלטות שלהם אם הוקלטו (ארה״ב).'
					],
					links: [
						{ label: 'Supabase', href: 'https://supabase.com/privacy' },
						{ label: 'Vercel', href: 'https://vercel.com/legal/privacy-notice' },
						{ label: 'Google', href: 'https://policies.google.com/privacy' },
						{ label: 'OpenAI API', href: 'https://openai.com/policies/row-privacy-policy/' },
						{ label: 'Resend', href: 'https://resend.com/legal/privacy-policy' },
						{ label: 'ImprovMX', href: 'https://improvmx.com/privacy/' },
						{
							label: 'Cloudflare Turnstile',
							href: 'https://www.cloudflare.com/turnstile-privacy-policy/'
						},
						{ label: 'Sentry', href: 'https://sentry.io/privacy/' },
						{ label: 'Daily', href: 'https://www.daily.co/legal/privacy/' }
					]
				},
				{
					title: 'מידע שעובר לחו״ל',
					body: [
						'חלק מהספקים מעבדים מידע מחוץ לישראל, באירופה ובארה״ב. אנחנו עובדים רק עם ספקים מוכרים, שמתחייבים לשמור על המידע ולהשתמש בו רק כדי לתת לנו שירות.'
					]
				},
				{
					title: 'מתחת לגיל 18',
					body: [
						'רוב המשתמשים שלנו בני 16 עד 18. אם אתם מתחת לגיל 18, הראו את המדיניות הזו להורה או לאפוטרופוס. בהרשמה תסמנו שאתם בני 18 ומעלה, או שהורה או אפוטרופוס מסכים.',
						'הורה או אפוטרופוס יכולים לפנות אלינו כדי לעיין במידע של הילד או לבקש למחוק אותו. נבקש לוודא שהם אכן ההורה או האפוטרופוס של בעל החשבון.'
					]
				},
				{
					title: 'הזכויות שלכם',
					body: [
						'לכל בקשה כתבו ל-support@engup.co.il מכתובת המייל של החשבון, ונענה תוך 30 יום. אם לא קיבלתם מענה, תוכלו לפנות לרשות להגנת הפרטיות.'
					],
					items: [
						'לעיין: לקבל עותק של המידע שלכם.',
						'לתקן: לבקש לתקן מידע לא נכון.',
						'למחוק: את החשבון אפשר למחוק בעצמכם, בהגדרות, בחלק "חשבון". המחיקה מוחקת את החשבון, ההתקדמות, המבחנים, מונה השימוש והתזכורות. רכישות נשארות 7 שנים, כפי שחוקי המס דורשים.',
						'להפסיק: לכבות תזכורות בכל רגע, ולבקש הסרה מרשימת ההמתנה.',
						'לבטל הסכמה לעדכונים: בקישור ההסרה שבכל מייל, או בפנייה אלינו.'
					]
				},
				{
					title: 'מיילים',
					items: [
						'מיילים הכרחיים נשלחים לכולם: אישור חשבון, איפוס סיסמה, ושינוי מהותי במדיניות או בתנאים.',
						'עדכונים והצעות (חדשות, טיפים, מבצעים) נשלחים רק למי שסימן בהרשמה שהוא רוצה לקבל אותם. הסימון נפרד מאישור התנאים, ואינו חובה. בכל מייל כזה יש קישור להסרה בלחיצה אחת.',
						'מי שנרשם לרשימת ההמתנה יקבל מייל אחד כשנפתח, ועדכונים נוספים רק אם יסכים.'
					]
				},
				{
					title: 'אבטחה',
					items: [
						'כל המידע עובר בחיבור מוצפן (HTTPS) ונשמר מוצפן.',
						'רק השרת שלנו יכול לגשת למסד הנתונים. הדפדפן של משתמש אחר לא יכול לקרוא את המידע שלכם.',
						'רק אנשי צוות מורשים יכולים לגשת למידע, ואנחנו בודקים את האבטחה באופן קבוע.',
						'אף מערכת אינה חסינה לגמרי. אם יקרה אירוע אבטחה שנוגע למידע שלכם, נעדכן אתכם ואת הרשויות כפי שהחוק דורש.'
					]
				},
				{
					title: 'אחסון בדפדפן',
					body: [
						'האפליקציה שומרת בדפדפן את פרטי הכניסה, עותק של ההתקדמות וההגדרות, כדי שתעבוד מהר. אין עוגיות פרסום. כלי ניתוח השימוש עשוי לשמור בדפדפן מזהה, כדי להבין איך משתמשים באפליקציה. שירות ההגנה מפני רובוטים (Cloudflare Turnstile) בודק נתונים טכניים של הדפדפן כדי לוודא שאתם לא רובוט.'
					]
				},
				{
					title: 'עדכונים ומשוב',
					items: [
						'לפני שנפתח שירות חדש, נוסיף ספק חדש או נתחיל לשמור מידע חדש, נעדכן את המדיניות הזו.',
						'דיווחי משוב (כולל צילומי מסך) משמשים רק לשיפור השירות. אם נרצה לצטט משוב שלכם, נעשה זאת בלי שם, או רק באישורכם.'
					]
				},
				{
					title: 'שיעורים עם מורה',
					body: [
						'במסלולים עם מורה, השיעור מתקיים בשיחת וידאו בתוך האפליקציה, דרך Daily. לא צריך חשבון או אפליקציה נוספת. המורה לא מקבל מאיתנו מידע מהחשבון שלכם. הוא ושאר התלמידים רואים רק את השם שבחרתם לשיעור, ואת מה שתבחרו לשתף בו.',
						'לא נקליט שיעור בלי להודיע מראש ולבקש את הסכמתכם. הקלטה נשמרת אצל Daily, ורק מי שהמסלול שלו כולל שיעורים יכול לצפות בה.'
					]
				},
				{
					title: 'שינויים במדיניות',
					body: [
						'אם נשנה את המדיניות, נעדכן את התאריך בראש הדף. על שינוי מהותי נודיע באפליקציה או במייל, לפני שייכנס לתוקף.'
					]
				},
				{
					title: 'יצירת קשר',
					body: ['support@engup.co.il']
				}
			]
		} as LegalDoc,
		terms: {
			intro:
				'ברוכים הבאים ל-EngUp. השימוש באתר ובאפליקציה כפוף לתנאים האלה. כתבנו אותם בפשטות, וכדאי לקרוא. אנחנו פועלים בתום לב, ועושים כל מאמץ שהשירות יעבוד היטב, יהיה הוגן לכולם ויעמוד בכל דרישות החוק.',
			sections: [
				{
					title: 'בקצרה',
					items: [
						'EngUp היא אפליקציה לתרגול והכנה לבגרות באנגלית. היא לא גוף רשמי, ולא מבטיחה ציון.',
						'משוב של AI עוזר ללמוד, אבל הוא עלול לטעות.',
						'המנוי מתחדש אוטומטית. נזכיר במייל שבוע לפני כל חיוב, ומבטלים בכל רגע בהגדרות.',
						'התוכן שלנו לשימוש אישי בלבד. מה שאתם כותבים שייך לכם.',
						'מתחת לגיל 18? הירשמו ורכשו בהסכמת הורה או אפוטרופוס.'
					]
				},
				{
					title: 'מי אנחנו והסכמה לתנאים',
					body: [
						'השירות מופעל על ידי צוות EngUp ("EngUp", "אנחנו"). התנאים חלים על האתר engup.co.il ועל האפליקציה.',
						'ביצירת חשבון או בשימוש בשירות אתם מסכימים להם, וגם למדיניות הפרטיות, שמסבירה איך אנחנו שומרים על המידע שלכם.'
					]
				},
				{
					title: 'השירות',
					body: [
						'EngUp נותנת שיעורים, תרגול אוצר מילים, מבחנים בתנאי אמת, משוב, תרגול COBE, ובחלק מהמסלולים גם שיעורים עם מורה בשידור חי.'
					],
					items: [
						'EngUp אינה קשורה למשרד החינוך. היא כלי תרגול, ולא תחליף לבית הספר.',
						'הציון בבגרות תלוי בכם. אנחנו עושים כל מאמץ שתגיעו מוכנים, אבל לא מתחייבים לציון מסוים.',
						'אנחנו משפרים את השירות כל הזמן, ולכן תוכן ותכונות יכולים להשתנות.'
					]
				},
				{
					title: 'שינויים בשירות',
					items: [
						'השירות ניתן כמות שהוא (AS IS). ייתכנו תקלות, ותוכן, תכונות ומסלולים יכולים להשתנות, להתווסף או להיעלם.',
						'גישה שניתנה בקוד הטבה תקפה עד התאריך של הקוד. כשהיא נגמרת, ההתקדמות שלכם נשמרת.',
						'משוב שתשלחו ישמש לשיפור השירות. נצטט אותו רק בלי שם, או באישורכם.'
					]
				},
				{
					title: 'משוב של AI',
					body: ['חלק מהמשוב והציונים ניתנים על ידי AI.'],
					items: [
						'הם נועדו לעזור לכם ללמוד, והם הערכה בלבד: לא ציון רשמי, ולא תחזית ודאית של הציון בבחינה.',
						'ה-AI עלול לטעות. נראה לכם שטעה? דווחו לנו דרך כפתור המשוב.',
						'לבדיקות ה-AI יש מכסה יומית לכל משתמש, כדי שהשירות יישאר זמין לכולם.'
					]
				},
				{
					title: 'החשבון שלכם',
					items: [
						'מתחת לגיל 18: הירשמו בהסכמת הורה או אפוטרופוס. בהרשמה תסמנו שאתם בני 18 ומעלה, או שהם מסכימים.',
						'חשבון אחד לכל תלמיד. אל תשתפו את החשבון או את הסיסמה.',
						'שמרו על הסיסמה. אתם אחראים על מה שנעשה בחשבון שלכם. חושדים שמישהו נכנס אליו? כתבו לנו מיד.',
						'אפשר למחוק את החשבון בכל עת, בהגדרות.'
					]
				},
				{
					title: 'שימוש הוגן',
					body: [
						'בהפרת הכללים האלה נוכל להגביל או להשעות את החשבון. בהפרה קלה נזהיר קודם.',
						'אסור:'
					],
					items: [
						'לנסות לפרוץ למערכת, לעקוף את המגבלות או את המכסות שלה, או לפגוע בפעולתה.',
						'להעתיק, להפיץ, למכור או לפרסם את התוכן, כולל צילומי מסך של שאלות ותשובות לשימוש מסחרי.',
						'להשתמש ברובוטים, בכלים אוטומטיים או בכמה חשבונות כדי לעקוף מכסות.',
						'לאסוף את התוכן באופן אוטומטי (סריקה, זחלנים, scraping), או להשתמש בו לאימון או להזנה של מערכות AI, בלי אישור בכתב מאיתנו.',
						'לשלוח ל-AI או לצוות תוכן פוגעני, מאיים או לא חוקי, או מידע אישי של אחרים.',
						'להתחזות למישהו אחר.'
					]
				},
				{
					title: 'התוכן',
					items: [
						'התוכן שלנו: השיעורים, המבחנים, ההסברים, התרגילים, העיצוב והקוד שייכים ל-EngUp, ומיועדים לשימוש אישי, ללימוד בלבד.',
						'טקסטים חיצוניים: חלק מקטעי הקריאה עובדו ממקורות אחרים לצורכי תרגול, והזכויות במקור שייכות לבעליהן. טקסטים ספרותיים מתוכנית הבגרות אינם כלולים, בגלל זכויות יוצרים.',
						'התוכן שלכם: מה שאתם כותבים ומקליטים שייך לכם. אתם מרשים לנו לעבד אותו כדי לתת לכם משוב ולשמור את ההתקדמות שלכם, כפי שמוסבר במדיניות הפרטיות.',
						'רעיונות ומשוב: אם תשלחו לנו הצעות לשיפור, נוכל להשתמש בהן בלי תמורה ובלי חובה כלפיכם.'
					]
				},
				{
					title: 'מסלולים ותשלום',
					items: [
						'הגישה ניתנת לפי המסלול או הקוד שהפעלתם. מה כלול בכל מסלול מופיע בדף המסלולים.',
						'מוצרים: מסלול האפליקציה ו-COBE הם מנויים נפרדים, כל אחד עם תאריכים, חידוש וביטול משלו, גם כשקונים אותם יחד. COBE זול יותר כשיש לכם מסלול פעיל.',
						'חידוש אוטומטי: בסוף התקופה כל מנוי מתחדש לחודש נוסף, במחיר החודשי הרגיל שלו (גם אחרי 3 או 6 חודשים), עד שמבטלים. COBE מתחדש במחיר המלא אם המסלול כבר לא פעיל. הנחה מקוד הטבה חלה על התשלום הראשון בלבד. גישה מקוד הטבה בלי תשלום לא מתחדשת.',
						'תזכורת: שבוע לפני כל חיוב נשלח מייל עם המסלול, הסכום והתאריך.',
						'ביטול החידוש: בכל עת, בהגדרות, לכל מנוי בנפרד או לכולם יחד. מרגע הביטול אין חיובים נוספים, והגישה נשארת עד סוף התקופה ששולמה.',
						'תקופות: חודש, 3 או 6 חודשים מתחילים ביום הרכישה. רכישה נוספת של אותו מוצר מתחילה כשהתקופה הקיימת שלו מסתיימת.',
						'מחירים: המחיר שמופיע בדף בזמן הרכישה הוא המחיר שתשלמו. מחיר השקה נשאר לכל התקופה שבחרתם.',
						'קודי הטבה: לשימוש אישי, עד מספר השימושים ותאריך התפוגה של הקוד. אי אפשר להמיר אותם בכסף.',
						'תשלום: מתבצע דרך ספק תשלומים חיצוני. פרטי האשראי לא נשמרים אצלנו.',
						'תשלומים: במסלולים של 3 חודשים ומעלה אפשר לשלם בתשלום חודשי. המחיר הכולל לא משתנה, וגם ההחזר בביטול מחושב לפיו.',
						'מתחת לגיל 18: רכישה נעשית בהסכמת הורה או אפוטרופוס.'
					]
				},
				{
					title: 'ביטול והחזר כספי',
					items: [
						'דמי ביטול: 5% מהמחיר ששילמתם או 100 ש״ח, הנמוך מביניהם, כפי שקובע חוק הגנת הצרכן.',
						'רכישה ראשונה, תוך 7 ימים: מקבלים את כל הסכום בחזרה, בלי דמי ביטול ובלי ניכוי. הגישה נסגרת עם הביטול.',
						'רכישה ראשונה נקבעת לפי כתובת המייל וכרטיס האשראי: מי שכבר רכש אצלנו עם אותו מייל או אותו כרטיס, גם מחשבון אחר, לא זכאי להחזר המלא של 7 הימים, וחל עליו הסעיף הבא.',
						'תוך 14 יום מהרכישה (ברכישה הראשונה: מהיום השמיני): מקבלים את כל הסכום בחזרה, בניכוי דמי הביטול ושיעורים עם מורה שכבר התקיימו (לפי מחירם במסלול). הגישה נסגרת עם הביטול.',
						'אחרי 14 יום, במסלולים של 3 חודשים ו-6 חודשים: אפשר לבטל בכל עת, ומקבלים בחזרה את החודשים שעוד לא התחילו, לפי המחיר ששילמתם לחודש, בניכוי דמי הביטול. חודש שכבר התחיל לא מוחזר, והגישה נשארת פתוחה עד סופו.',
						'דוגמה: שילמתם 894 ש״ח על 6 חודשים וביטלתם אחרי 20 יום. החודש הראשון כבר התחיל, אז מקבלים בחזרה 5 חודשים (745 ש״ח) פחות דמי ביטול (44.70 ש״ח): 700.30 ש״ח.',
						'במסלול חודשי, אחרי 14 יום אין החזר. הגישה נשארת פתוחה עד סוף החודש.',
						'חיוב של חידוש אוטומטי לא מוחזר. ביטול החידוש בהגדרות עוצר את החיובים הבאים.',
						'לבקשת החזר כתבו ל-support@engup.co.il מכתובת המייל של החשבון. ההחזר יינתן באמצעי התשלום שבו שילמתם, תוך 14 יום.'
					]
				},
				{
					title: 'שיעורים עם מורה',
					body: ['במסלולים שכוללים שיעורים עם מורה:'],
					items: [
						'שיעור קבוצתי אחד בכל שבוע. שיעור שלא הגעתם אליו לא עובר לשבוע אחר ולא מוחזר.',
						'התנהגות: מתנהגים בכבוד, למורה ולתלמידים האחרים. אסור להקליט או לצלם את השיעור בלי הסכמת כל המשתתפים.',
						'הקלטה: לא נקליט שיעור בלי להודיע מראש ולבקש את הסכמתכם.',
						'המורה לא מקבל מאיתנו מידע מהחשבון שלכם. הוא רואה רק את השם שבחרתם לשיעור, ואת מה שתבחרו לשתף.',
						'שיחות הווידאו עוברות דרך Daily, ועליהן חלים גם התנאים ומדיניות הפרטיות שלה.'
					]
				},
				{
					title: 'זמינות השירות',
					body: [
						'אנחנו עושים כל מאמץ שהשירות יעבוד כל הזמן, אבל ייתכנו הפסקות לתחזוקה או תקלות. אם תקלה ארוכה מונעת מכם להשתמש בשירות ששילמתם עליו, כתבו לנו ונמצא פתרון הוגן, כמו הארכת התקופה.'
					]
				},
				{
					title: 'אחריות',
					body: [
						'השירות ניתן כמות שהוא (AS IS). בכל מקרה, האחריות שלנו מוגבלת לסכום ששילמתם לנו ב-12 החודשים שלפני האירוע. שום דבר בתנאים האלה לא גורע מזכויות שהחוק נותן לכם כצרכנים.',
						'ככל שהחוק מתיר, איננו אחראים:'
					],
					items: [
						'לתוצאה בבחינה או בכל מבחן אחר.',
						'לנזק עקיף, או לנזק שנגרם משימוש לא נכון בשירות.',
						'לאובדן נתונים, מעבר למה שהחוק מחייב.'
					]
				},
				{
					title: 'הפסקת שימוש',
					items: [
						'אתם יכולים להפסיק להשתמש ולמחוק את החשבון בכל עת.',
						'אנחנו רשאים להשעות או לסגור חשבון שמפר את התנאים. אם הסגירה לא נובעת מהפרה, נחזיר את החלק היחסי של מה ששילמתם.',
						'אם נפסיק את השירות כולו, נודיע לפחות 30 יום מראש ונחזיר את החלק היחסי של מה ששילמתם על תקופה שלא נוצלה.'
					]
				},
				{
					title: 'שינויים בתנאים',
					body: [
						'אם נשנה את התנאים, נעדכן את התאריך בראש הדף. על שינוי מהותי נודיע באפליקציה או במייל, לפני שייכנס לתוקף.',
						'המשך שימוש אחרי שהשינוי נכנס לתוקף הוא הסכמה לו. שינוי לא יפגע ברכישה שכבר עשיתם.'
					]
				},
				{
					title: 'דין ושיפוט',
					body: [
						'על התנאים חל הדין הישראלי. סמכות השיפוט הבלעדית נתונה לבתי המשפט המוסמכים במחוז חיפה.'
					]
				},
				{
					title: 'נגישות',
					body: [
						'אנחנו פועלים להנגיש את השירות. נתקלתם בקושי? כתבו לנו, ונעזור. פרטים נוספים בהצהרת הנגישות שלנו.'
					]
				},
				{
					title: 'יצירת קשר',
					body: ['support@engup.co.il']
				}
			]
		} as LegalDoc,
		/** "מה עוד לא נגיש": update after every accessibility fix (docs/design.md). */
		accessibility: {
			intro:
				'אנחנו רוצים ש-EngUp תתאים לכל תלמיד ותלמידה, גם לאנשים עם מוגבלות. כאן מוסבר מה כבר נגיש, מה עוד לא, ואיך לפנות אלינו.',
			sections: [
				{
					title: 'המחויבות שלנו',
					body: [
						'אנחנו פועלים בתום לב, ועושים כל מאמץ לעמוד בכל הדרישות, כדי שכל אחד ואחת יוכלו ליהנות מהשירות שלנו במלואו.',
						'אנחנו פועלים להנגיש את האתר לפי תקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג-2013, ולפי התקן הישראלי ת״י 5568, ברמה AA. התקן מבוסס על ההנחיות הבינלאומיות WCAG 2.0.'
					]
				},
				{
					title: 'מה כבר נגיש',
					items: [
						'האתר מוגדר בעברית ומימין לשמאל, כך שתוכנות הקראה קוראות אותו נכון.',
						'אפשר להגדיל את הטקסט ואת התצוגה בדפדפן ובטלפון, והעמוד מתאים את עצמו לכל גודל מסך.',
						'מצב בהיר ומצב כהה, לבחירתכם.',
						'מי שהגדיר במכשיר "הפחתת תנועה" יקבל אפליקציה בלי אנימציות.',
						'לכפתורים, לחלונות ולתפריטים יש תיאורים שתוכנות הקראה משמיעות, ולכל שדה תשובה יש תווית.',
						'חלון שנפתח (גם שיעור או מבחן) מודיע על עצמו, והמקלדת נשארת בתוכו עד שסוגרים אותו.',
						'תשובה נכונה או שגויה מסומנת בסמל ובמילים, ולא רק בצבע.',
						'טקסט באנגלית מסומן כאנגלית, כך שתוכנת הקראה מקריאה אותו בהגייה אנגלית. במשפט שמשלב עברית ואנגלית, כל חלק מוקרא בשפה שלו.',
						'בניווט במקלדת רואים בכל מסך איפה נמצאים.',
						'לקליפים יש כתוביות באנגלית, ולשיחה עם ה-AI יש תמליל כתוב.',
						'לתמונות של מילים יש תיאור טקסט.'
					]
				},
				{
					title: 'מה עוד לא נגיש',
					body: ['אנחנו משפרים את הנגישות של EngUp בכל עדכון. ידוע לנו על:'],
					items: [
						'תרגילי הדיבור (COBE) דורשים דיבור, כי זו מהות הבחינה. מתקשים לדבר? פנו אלינו, ונמצא יחד דרך לתרגל.'
					]
				},
				{
					title: 'איך בדקנו',
					body: [
						'את רוב התאמות הנגישות בנינו בעזרת AI, ואנשי הצוות שלנו החליטו בכל מקום שהיה ספק. האתר נבדק על ידי בודקים ועל ידי המפתחים.'
					]
				},
				{
					title: 'פנייה בנושא נגישות',
					body: [
						'נתקלתם במסך או בתרגיל שלא הצלחתם להשתמש בו? ספרו לנו, ונעזור לכם בדרך אחרת עד שנתקן.',
						'אחראי הנגישות ב-EngUp: support@engup.co.il',
						'כדאי לפרט באיזה עמוד או תרגיל, מה ניסיתם לעשות, ובאיזה מכשיר ודפדפן. נענה תוך 30 יום.'
					]
				}
			]
		} as LegalDoc
	},
	/** Content titles by id (section / lesson / exam / exam part) - see titles.he.ts. */
	titles: titlesHe
};

export type Dictionary = typeof he;

/** Same shape as Dictionary, but every section's keys are optional. */
export type DictionaryOverride = {
	[K in keyof Dictionary]?: Dictionary[K] extends object ? Partial<Dictionary[K]> : Dictionary[K];
};
