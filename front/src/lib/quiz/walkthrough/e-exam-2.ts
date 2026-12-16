import type { Walkthrough } from './types';
import { eOpening } from './method.ts';

// Guided solution of e-exam-2 "Why Is Gen Z Bringing Back Old Trends?". Module E method: content/e/e-1.ts.
export const eExam2Walkthrough: Walkthrough = {
	quizId: 'e-exam-2',
	method: 'e',
	scan: eOpening(
		'למה דור ה-Z מחזיר טרנדים ישנים? הכתבה על צעירים שאוהבים חפצים מפעם, וכנראה גם תסביר למה.'
	),
	questions: [
		{
			screen: 1,
			hebrew: 'מה מספרים לנו בפסקה I? מחפשים את הנושא של כל הפסקה, לא פרט אחד ממנה.',
			asks: 'שאלת נושא',
			magnets: ['paragraph I'],
			magnetNote:
				'בשאלת נושא אין מילת מפתח: המילים של כמה אפשרויות מופיעות באותה פסקה. קוראים את כל פסקה I.',
			para: 'p1',
			marks: [
				{
					para: 'p1',
					text: 'Yet Maya is part of a growing interest among young people in objects that were popular long before they were born.',
					kind: 'evidence'
				}
			],
			findNote:
				'הפסקה פותחת בסיפור על מאיה, אבל Yet מוביל לרעיון הכללי: עניין גובר של צעירים בחפצים ישנים. שם ב-3-4 מילים: "צעירים אוהבים חפצים ישנים".',
			answerNote:
				'מאיה היא רק הדוגמה. בודקים מול 3 המלכודות: פרט נכון (החברים הופתעו), נושא של פסקה אחרת (תקליט בפסקה II), ומה שלא כתוב.'
		},
		{
			screen: 2,
			hebrew: 'תנו דוגמה אחת מפסקה II לצעד נוסף שחפצים ישנים דורשים. ממשיכים את People have to.',
			asks: 'דוגמה · Give ONE',
			magnets: ['Give ONE example', 'paragraph II', 'extra step'],
			magnetNote:
				'המקום נתון: פסקה II. מילות התוכן extra step מופיעות שם כמעט כמו בשאלה. Give ONE = כותבים דוגמה אחת.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'these extra steps', kind: 'magnet' },
				{
					para: 'p2',
					text: 'choosing an album and turning it over halfway through',
					kind: 'evidence'
				},
				{
					para: 'p2',
					text: 'people cannot immediately delete an unsuccessful photograph',
					kind: 'evidence'
				}
			],
			findNote:
				'extra steps מופיע בסוף הפסקה ומסכם את מה שלפניו. לכן חוזרים אחורה: for example מוביל לדוגמאות של תקליט ומצלמת פילם.',
			answerNote: 'בוחרים אחת. אחרי have to בא פועל בסיס: choose, turn, be.',
			answer: [
				'choose an album',
				'turn a record over halfway through',
				'be patient, because they cannot delete a bad photograph immediately'
			]
		},
		{
			screen: 3,
			hebrew: 'מה אפשר להבין מפסקה II על בני נוער שמשתמשים בחפצים ישנים?',
			asks: 'מסקנה',
			magnets: ['paragraph II', 'teenagers'],
			magnetNote:
				'What can we understand: התשובה לא מצוטטת. בפסקה II מחפשים את המשפט על teenagers.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'For some teenagers', kind: 'magnet' },
				{ para: 'p2', text: 'requires patience', kind: 'evidence' },
				{ para: 'p2', text: 'make an ordinary activity feel more special', kind: 'evidence' }
			],
			findNote:
				'הצעדים הנוספים לוקחים זמן ודורשים סבלנות, ובכל זאת הם הופכים פעילות רגילה למיוחדת. כלומר: לא אכפת להם להשקיע עוד זמן.',
			answerNote:
				'מחפשים אפשרות שאומרת אותו דבר במילים אחרות. פוסלים מה שהפוך מהטקסט (often delete) ומה שלא כתוב (every day).'
		},
		{
			screen: 4,
			hebrew: 'לפי פסקה III, למה בני נוער בוחרים בגדי יד שנייה? ממשיכים את Because they want to.',
			asks: 'סיבה',
			blockers: [['second-hand', 'יד שנייה (ב-Glossary)']],
			magnets: ['paragraph III', 'second-hand clothes'],
			magnetNote:
				'Why = מחפשים סיבה. המקום נתון: פסקה III. מילת התוכן second-hand מופיעה שם (second-hand shops).',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'second-hand shops', kind: 'magnet' },
				{
					para: 'p3',
					text: 'Another attraction is the chance to express a personal style.',
					kind: 'evidence'
				},
				{ para: 'p3', text: 'Buying used items can also cost less', kind: 'evidence' }
			],
			findNote:
				'attraction = משהו שמושך. המשפט הראשון בפסקה נותן את הסיבה: להביע סגנון אישי. בהמשך also מוסיף סיבה: זה עולה פחות.',
			answerNote: 'אחרי want to בא פועל בסיס: express, לא expressing.',
			answer: ['express their personal style', 'create an outfit that looks different', 'pay less']
		},
		{
			screen: 5,
			hebrew: 'מה לומדים על מחירים מפסקה III?',
			asks: 'מה לומדים על X',
			magnets: ['prices', 'paragraph III'],
			magnetNote:
				'What do we learn about X: מחפשים בפסקה III את המשפט על מחיר. בטקסט אין price, יש cost ו-expensive: אותו רעיון, מילה אחרת.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'cost less', kind: 'magnet' },
				{
					para: 'p3',
					text: 'although rare vintage products sometimes become surprisingly expensive',
					kind: 'evidence'
				}
			],
			findNote:
				'although מחבר שני חלקים: בדרך כלל זול יותר, אבל וינטג׳ נדיר יכול להיות יקר. קוראים את המשפט עד הסוף.',
			answerNote: 'פוסלים מילים מוחלטות (always, only) ואת המחירים באתרי קניות, שלא כתובים בכלל.'
		},
		{
			screen: 6,
			hebrew: 'לפי שורות 25-30, איך עסקים הגיבו לטרנד? תשובה אחת, ממשיכה את By.',
			asks: 'דרך · Give ONE',
			blockers: [['reacted', 'הגיבו']],
			magnets: ['lines 25-30', 'businesses', 'Give ONE answer'],
			magnetNote:
				'שאלת שורות: רק 25-30, תחילת פסקה IV. How = מחפשים פעולות. מילת התוכן businesses פותחת את הפסקה.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'Businesses have noticed the trend', kind: 'magnet' },
				{
					para: 'p4',
					text: 'Some clothing companies have begun selling new products that look as if they were made decades ago',
					kind: 'evidence'
				},
				{
					para: 'p4',
					text: 'Music shops are offering a wider selection of records',
					kind: 'evidence'
				},
				{
					para: 'p4',
					text: 'camera makers have introduced products with a traditional appearance',
					kind: 'evidence'
				}
			],
			findNote:
				'שלוש תגובות: בגדים שנראים ישנים, יותר תקליטים, מצלמות במראה ישן. However בשורה 30 כבר עובר ללקוחות.',
			answerNote: 'בוחרים אחת. אחרי By בא פועל + ing: selling, offering, introducing.',
			answer: [
				'selling new products that look old',
				'offering a wider selection of records',
				'introducing cameras with a traditional appearance'
			]
		},
		{
			screen: 7,
			hebrew: 'לפי שורות 30-32, מה צעירים רבים עושים עם חפצים ישנים? ממשיכים את They use them.',
			asks: 'פרט',
			magnets: ['lines 30-32', 'older objects'],
			magnetNote: 'שאלת שורות: רק 30-32, סוף פסקה IV. מילות התוכן older objects מופיעות שם בדיוק.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'Many use older objects', kind: 'magnet' },
				{
					para: 'p4',
					text: 'not every young customer wants to replace modern technology',
					kind: 'evidence'
				},
				{ para: 'p4', text: 'alongside their smartphones and streaming services', kind: 'evidence' }
			],
			findNote:
				'However פותח את השורות: לא כל הצעירים רוצים להחליף טכנולוגיה מודרנית. alongside (ב-Glossary) = לצד.',
			answerNote:
				'ההתחלה היא They use them, אז ממשיכים במה שבא אחרי older objects. instead of הפוך מהטקסט.'
		},
		{
			screen: 8,
			hebrew: 'מה מספרים לנו בפסקה V? מחפשים את הנושא של כל הפסקה.',
			asks: 'שאלת נושא',
			magnets: ['paragraph V'],
			magnetNote: 'שאלת נושא: קוראים את כל פסקה V ונותנים לה שם.',
			para: 'p5',
			marks: [
				{
					para: 'p5',
					text: 'does not necessarily mean that Gen Z wants to live in the past',
					kind: 'evidence'
				},
				{
					para: 'p5',
					text: 'What matters to them is not simply how old an object is, but what they can do with it and how it makes them feel.',
					kind: 'evidence'
				}
			],
			findNote:
				'קודם מה שזה לא (לא לחיות בעבר), ואז Instead ו-not ... but מובילים למה שזה כן. שם: "מה חפצים ישנים אומרים לצעירים".',
			answerNote:
				'פוסלים: הפוך מהטקסט (live in the past), נושא של פסקה IV (חברות), ומה שהפסקה אומרת שאינו העיקר (הגיל של החפץ).'
		},
		{
			screen: 9,
			hebrew: 'לפי פסקה V, ממה צעירים נהנים? ממשיכים את Young people enjoy.',
			asks: 'פרט',
			magnets: ['paragraph V', 'enjoy'],
			magnetNote: 'הפסקה נתונה: V. מילת התוכן enjoy מופיעה בה כמו בשאלה.',
			para: 'p5',
			marks: [
				{ para: 'p5', text: 'young people enjoy', kind: 'magnet' },
				{ para: 'p5', text: 'combining ideas from different periods', kind: 'evidence' }
			],
			findNote: 'מה שבא מיד אחרי enjoy הוא התשובה: לשלב רעיונות מתקופות שונות.',
			answerNote: 'אחרי enjoy בא פועל + ing: combining, לא to combine.'
		}
	],
	vocab: [
		{
			screen: 0,
			note: 'כל המילים פעלים. שלוש ההגדרות קצרות וברורות.',
			defs: [
				{ clue: 'smaller or less', he: 'להיות קטן יותר או פחות = לרדת, לפחות.' },
				{ clue: 'write your name', he: 'לכתוב את השם שלך על מסמך = לחתום.' },
				{ clue: 'press', he: 'ללחוץ חזק על משהו = לסחוט.' }
			]
		},
		{
			screen: 1,
			note: 'כל המילים שמות עצם. שתיים מהן קרובות: instruction ו-material. מחליטים לפי מילת הליבה.',
			defs: [
				{ clue: 'pattern or decoration', he: 'דוגמה או עיטור.' },
				{
					clue: 'teaching',
					he: 'לימוד של מקצוע או מיומנות = הדרכה.',
					trap: 'material קשור ללימודים, אבל הוא החומר עצמו. teaching = ההדרכה, instruction.'
				},
				{
					clue: 'information',
					he: 'מידע שמשתמשים בו לכתיבה או ללימוד = חומר.',
					trap: 'instruction כבר תפוסה בהגדרה 2. information = החומר, material.'
				}
			]
		},
		{
			screen: 2,
			note: 'כל המילים תארים. שתיים נראות כמעט אותו דבר: peculiar ו-particular.',
			defs: [
				{
					clue: 'strange',
					he: 'מוזר, לא רגיל.',
					trap: 'particular נראית דומה, אבל פירושה מסוים. strange = peculiar.'
				},
				{ clue: 'many people', he: 'שהרבה אנשים מאמינים בו או עושים אותו = נפוץ.' },
				{ clue: 'morally wrong', he: 'לא מוסרי. התחילית im- = לא: im + moral.' }
			]
		},
		{
			screen: 3,
			note: 'כל המילים תוארי פועל. בהגדרות שני חלקים, וכל חלק עוזר.',
			defs: [
				{ clue: 'in total', he: 'לגמרי, בסך הכול.' },
				{ clue: 'one side', he: 'לצד אחד = הצידה.' },
				{
					clue: 'almost not',
					he: 'רק בקושי, כמעט לא.',
					trap: 'lightly = בעדינות. almost not = כמעט לא, barely.'
				}
			]
		},
		{
			screen: 4,
			note: 'כל המילים צירופים. כל צירוף הוא יחידה אחת עם משמעות משלו.',
			defs: [
				{ clue: 'change into', he: 'להשתנות למשהו אחר = להפוך ל-.' },
				{ clue: 'well', he: 'לעשות משהו טוב = לעשות עבודה טובה.' },
				{ clue: 'duty', he: 'החובה לטפל במשהו = להיות אחראי ל-.' }
			]
		}
	]
};
