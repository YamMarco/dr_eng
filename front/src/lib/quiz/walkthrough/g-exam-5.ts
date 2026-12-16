import type { Walkthrough } from './types.ts';

// Guided solution of g-exam-5 "Friends You've Never Met" (reading part). Solved with .claude/skills/solve-reading-exam.
export const gExam5Walkthrough: Walkthrough = {
	quizId: 'g-exam-5',
	scan: [
		{
			title: 'קודם הכותרת',
			body: 'חברים שמעולם לא פגשתם. כבר יודעים: הטקסט על חברויות ברשת.',
			focus: 'title',
			marks: []
		},
		{
			title: 'עכשיו הפסקה הראשונה',
			body: 'שירה, בת 16, משחקת כל ערב עם חברים מברלין, מבואנוס איירס ומטורונטו. היא אף פעם לא פגשה אותם, ובכל זאת קוראת להם החברים הכי טובים שלה.',
			focus: 'p1',
			marks: [
				{ para: 'p1', text: 'Yet Shira has never seen any of them in person.', kind: 'scan' },
				{ para: 'p1', text: '"My best friends."', kind: 'scan' }
			]
		},
		{
			title: 'מסמנים מספרים',
			body: 'שעה, גיל, כמה זמן הם משחקים, וחלקים מהסקר: more than half ו-a third. שאלה על הסקר תגיע ישר לפסקה II.',
			focus: 'all',
			marks: [],
			spot: {
				kind: 'number',
				label: 'מספרים',
				words: ['nine', 'sixteen', 'two years', 'more than half', 'a third'],
				caseSensitive: true
			}
		},
		{
			title: 'מסמנים שמות',
			body: 'הרבה אנשים ומקומות: שירה והחברים שלה, וכל עיר שממנה הם מגיעים. שירה חוזרת גם בסוף פסקה V.',
			focus: 'all',
			marks: [],
			spot: {
				kind: 'name',
				label: 'שמות',
				words: ['Shira', 'Lena', 'Berlin', 'Mateo', 'Buenos Aires', 'Kai', 'Toronto'],
				caseSensitive: true
			}
		},
		{
			title: 'מסמנים שלילה',
			body: "השלילה כאן מגיעה בהרבה צורות: never, not, without, cannot, no longer, ואפילו isn't. כל אחת מהן הופכת משפט.",
			focus: 'all',
			marks: [],
			spot: {
				kind: 'negation',
				label: 'שלילה',
				words: ['never', 'not', 'without', 'cannot', 'no longer', "isn't"]
			}
		},
		{
			title: 'מסמנים מילות הגבלה',
			body: 'מילים כמו the most, the only ו-the main אומרות הכי, רק אחד. בטקסט הזה אין אף אחת. ו-Most experts בלי the פירושו רוב המומחים.',
			focus: 'all',
			marks: [],
			spot: { kind: 'limiter', label: 'הגבלה', words: ['the most', 'the only', 'the main'] }
		},
		{
			title: 'מסמנים מילות ניגוד',
			body: 'במילים yet, but ו-while הטקסט פונה. בפסקה I: היא אף פעם לא פגשה אותם, ובכל זאת אלה החברים הכי טובים שלה.',
			focus: 'all',
			marks: [],
			spot: { kind: 'contrast', label: 'ניגוד', words: ['yet', 'but', 'while'] }
		},
		{
			title: 'הטקסט מוכן לשאלות',
			body: 'יש לנו את שירה, את השאלה הגדולה של הטקסט, ושמות ומספרים שמחזיקים כל פסקה. את השאר קוראים רק כשהשאלה שולחת.',
			focus: 'all',
			marks: []
		}
	],
	questions: [
		{
			screen: 1,
			hebrew: 'ציינו שני דברים ששירה יודעת על החברים שלה מהרשת.',
			asks: 'שני פרטים',
			magnets: ['Shira', 'TWO', 'knows'],
			magnetNote: "שירה מסומנת מהסקירה, ובפסקה I מופיעה המילה know: They know each other's.",
			para: 'p1',
			marks: [
				{ para: 'p1', text: 'They know', kind: 'magnet' },
				{
					para: 'p1',
					text: "each other's favorite songs, the names of each other's pets and even which exams are coming up",
					kind: 'evidence'
				}
			],
			findNote:
				'אחרי They know באה רשימה של שלושה דברים: שירים אהובים, שמות של חיות מחמד, ואילו מבחנים מתקרבים.',
			answerNote: 'שני דברים שונים מהרשימה, כל אחד בשורה משלו. כל שניים מהשלושה מתקבלים.',
			answer: ['(1) Their favorite songs. (2) The names of their pets.']
		},
		{
			screen: 2,
			hebrew: 'למה הכותב מציין ששירה ענתה לסבתא שלה בלי להסס?',
			asks: 'למה זה מוזכר',
			blockers: [['hesitating', 'מהססת']],
			magnets: ['without hesitating', 'grandmother'],
			magnetNote: 'הביטוי without hesitating מופיע בסוף פסקה I, ליד הסבתא.',
			para: 'p1',
			marks: [
				{ para: 'p1', text: 'without hesitating', kind: 'magnet' },
				{ para: 'p1', text: '"My best friends."', kind: 'evidence' }
			],
			findNote:
				'בלי להסס = מיד ובביטחון. והתשובה עצמה: החברים הכי טובים שלי. היא בטוחה שאלה חברים אמיתיים.',
			answerNote: 'שאלה על למה משהו מוזכר שואלת על התפקיד שלו. כאן הפרט מראה כמה שירה בטוחה.'
		},
		{
			screen: 3,
			hebrew: 'השלימו: בעבר חברים הגיעו בדרך כלל מ... אבל היום חברויות יכולות להיבנות על...',
			asks: 'פעם והיום',
			blockers: [['based on', 'מבוססות על']],
			magnets: ['In the past', 'today'],
			magnetNote:
				'בפסקה II אין In the past, יש פרפרזה: For earlier generations. ומיד אחריה Today, כמו בשאלה.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'For earlier generations', kind: 'magnet' },
				{
					para: 'p2',
					text: 'someone from school, the neighborhood or a youth movement',
					kind: 'evidence'
				},
				{ para: 'p2', text: 'a shared interest rather than a shared address', kind: 'evidence' }
			],
			findNote:
				'פעם, חבר היה מבית הספר, מהשכונה או מתנועת הנוער. היום, חברות נבנית סביב תחביב משותף ולא סביב כתובת משותפת.',
			answerNote: 'שני חלקים. ממשיכים אחרי from ואחרי based on בלי לחזור עליהם.',
			answer: ['(i) school, the neighborhood or a youth movement (ii) a shared interest']
		},
		{
			screen: 4,
			hebrew: 'למה נער עם תחביב נדיר כבר לא צריך להרגיש לבד?',
			asks: 'סיבה',
			blockers: [
				['rare', 'נדיר'],
				['no longer', 'כבר לא']
			],
			magnets: ['rare hobby', 'no longer have to feel alone'],
			magnetNote:
				'הביטוי rare hobby מופיע בפסקה II, ואחריו no longer has to feel alone, כמעט כמו בשאלה.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'a rare hobby', kind: 'magnet' },
				{
					para: 'p2',
					text: 'Somewhere in the world, there is someone who loves it too.',
					kind: 'evidence'
				}
			],
			findNote:
				'המשפט הבא נותן את הסיבה: איפשהו בעולם יש מישהו שאוהב את זה גם. ואת המישהו הזה אפשר למצוא ברשת.',
			answerNote: 'שאלת Why נענית ב-because, ומחברים לנושא של הטקסט: אפשר למצוא אותו ברשת.'
		},
		{
			screen: 5,
			hebrew: 'אילו שני חששות לגבי חברות ברשת מוזכרים בפסקה III? בוחרים בדיוק שתיים.',
			asks: 'שני חששות',
			blockers: [['concerns', 'חששות']],
			magnets: ['TWO', 'concerns', 'paragraph III'],
			magnetNote: 'פסקה III פותחת ב-Many parents find this worrying, ומשם מתחילה רשימת החששות.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'Critics point out', kind: 'magnet' },
				{
					para: 'p3',
					text: 'online friends can disappear simply by logging off',
					kind: 'evidence'
				},
				{
					para: 'p3',
					text: 'it is harder to know whether someone is being honest about who they are',
					kind: 'evidence'
				}
			],
			findNote:
				'המבקרים מציינים שני דברים שמחוברים ב-and: חבר יכול להיעלם כשהוא מתנתק, וקשה לדעת אם הוא אומר את האמת. אחר כך יש עוד חששות, בטיחות וזמן, אבל הם לא בין התשובות.',
			answerNote: 'מסמנים V או X. משחקים, כתיבה ואזורי זמן לא מוזכרים בפסקה בכלל.'
		},
		{
			screen: 6,
			hebrew: 'לפי פסקה IV, למה לפעמים קל יותר לשתף בעיה עם חבר מהרשת?',
			asks: 'סיבה',
			blockers: [['share', 'לשתף']],
			magnets: ['paragraph IV', 'easier to share a problem'],
			magnetNote: 'הביטוי easier to share a problem מופיע בפסקה IV מילה במילה.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'easier to share a problem', kind: 'magnet' },
				{
					para: 'p4',
					text: 'someone who is outside your daily life and will not repeat it in the school corridor',
					kind: 'evidence'
				}
			],
			findNote:
				'שימו לב לשלילה שסימנו: will not repeat. החבר מהרשת מחוץ לחיים היומיומיים, ולא יספר את זה במסדרון של בית הספר.',
			answerNote: "שאלת Why נענית ב-because. ושומרים על השלילה: won't repeat, אחרת התשובה הפוכה."
		},
		{
			screen: 7,
			hebrew: 'לפי היועץ לנוער, מה הופך חברות לאמיתית?',
			asks: 'תנאים',
			blockers: [['counselor', 'יועץ']],
			magnets: ['youth counselor', 'real'],
			magnetNote: 'הביטוי youth counselor מופיע בסוף פסקה IV, אחרי הציטוט.',
			para: 'p4',
			marks: [
				{
					para: 'p4',
					text: 'What matters is trust, kindness and whether the friend is there when you need them.',
					kind: 'evidence'
				},
				{ para: 'p4', text: 'youth counselor', kind: 'magnet' }
			],
			findNote:
				'היועץ אומר בעצמו מה חשוב: אמון, טוב לב, והאם החבר שם כשצריך אותו. המילים What matters אומרות מה חשוב.',
			answerNote:
				'שלושה דברים ברשימה אחת, וכותבים את שלושתם. לא מעתיקים את חלק הציטוט שמופיע לפני הרשימה.'
		},
		{
			screen: 8,
			hebrew:
				'מה יכולים לתת חברים קרובים שחברים מהרשת לא יכולים? דוגמה אחת מפסקה V, והסבר במילים שלכם.',
			asks: 'דוגמה והסבר',
			blockers: [
				['nearby', 'קרובים, בסביבה'],
				['in your own words', 'במילים שלכם']
			],
			magnets: ['friends nearby', 'ONE example', 'own words'],
			magnetNote:
				'הביטוי friends nearby מופיע בפסקה V, ואחריו something a screen cannot, פרפרזה של online friends cannot.',
			para: 'p5',
			marks: [
				{ para: 'p5', text: 'friends nearby offer something a screen cannot', kind: 'magnet' },
				{
					para: 'p5',
					text: 'a hand to hold, a shared walk home, a birthday cake in person',
					kind: 'evidence'
				}
			],
			findNote: 'אחרי הנקודתיים שלוש דוגמאות, וכולן אותו רעיון: להיות יחד באמת, פיזית.',
			answerNote: 'שני חלקים: דוגמה אחת מהטקסט, והסבר במילים שלכם. דוגמה בלי הסבר שווה חצי.',
			answer: [
				'A hand to hold: a friend nearby can be with you physically and comfort you.',
				'A shared walk home: you can spend time together in the real world, not on a screen.',
				'A birthday cake in person: they can celebrate with you face to face.'
			]
		},
		{
			screen: 9,
			hebrew: 'מה העמדה של הכותב לגבי חברות ברשת? תשובה אחת.',
			asks: 'עמדת הכותב',
			blockers: [['attitude', 'עמדה, יחס']],
			magnets: ["writer's attitude"],
			magnetNote:
				'שאלה על הטקסט כולו, ולכן עונים עליה בסוף. עמדת הכותב מגיעה בדרך כלל בסוף, אחרי ששני הצדדים הוצגו.',
			para: 'p3,p4,p5',
			marks: [
				{ para: 'p3', text: 'Many parents find this worrying.', kind: 'evidence' },
				{ para: 'p4', text: 'Others disagree.', kind: 'evidence' },
				{
					para: 'p5',
					text: 'the healthiest approach is to combine both worlds',
					kind: 'evidence'
				}
			],
			findNote:
				'פסקה III מציגה את החששות, פסקה IV את התומכים, ופסקה V את הכותב עצמו: הכי בריא לשלב בין שני העולמות.',
			answerNote:
				'פוסלים עמדה קיצונית (completely), עמדה שהיא בעצם של מישהו מצוטט, וטענה שאין לכותב דעה.'
		}
	]
};
