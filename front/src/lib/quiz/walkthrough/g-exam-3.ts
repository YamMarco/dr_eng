import type { Walkthrough } from './types.ts';

// Guided solution of g-exam-3 "Why Teenagers Can't Wake Up" (reading part). Solved with .claude/skills/solve-reading-exam.
export const gExam3Walkthrough: Walkthrough = {
	quizId: 'g-exam-3',
	scan: [
		{
			title: 'קודם הכותרת',
			body: 'למה בני נוער לא מצליחים לקום. הכותרת מבטיחה הסבר, סיבה.',
			focus: 'title',
			marks: []
		},
		{
			title: 'עכשיו הפסקה הראשונה',
			body: 'שעון מעורר, דפיקות בדלת, ונער חצי ישן. מבוגרים מאשימים עצלות, טלפון או חוסר משמעת. אבל המדענים, however, אומרים שהסיבה היא ביולוגיה ולא אופי.',
			focus: 'p1',
			marks: [
				{
					para: 'p1',
					text: 'Many adults are quick to blame laziness, late-night phone use or a lack of discipline.',
					kind: 'scan'
				},
				{
					para: 'p1',
					text: 'the real reason has more to do with biology than with character',
					kind: 'scan'
				}
			]
		},
		{
			title: 'מסמנים מספרים',
			body: 'הטקסט מלא שעות: מתי השעון מצלצל, מתי הגוף מוכן לישון, כמה שעות צריך. וגם שנה, 2014. כל מספר כזה הוא שלט דרכים לשאלה.',
			focus: 'all',
			marks: [],
			spot: {
				kind: 'number',
				label: 'מספרים',
				words: [
					'6:30',
					'6:40',
					'6:50',
					'eleven',
					'sixteen-year-old',
					'seven',
					'four or five',
					'eight and ten hours',
					'2014',
					'8:30',
					'7:50',
					'8:45',
					'half an hour'
				],
				caseSensitive: true
			}
		},
		{
			title: 'מסמנים שמות',
			body: 'ארגון ושני מקומות: American Academy of Pediatrics, California ו-Seattle. כולם בפסקה IV, שם מתחילים לעשות משהו.',
			focus: 'all',
			marks: [],
			spot: {
				kind: 'name',
				label: 'שמות',
				words: ['American Academy of Pediatrics', 'California', 'Seattle'],
				caseSensitive: true
			}
		},
		{
			title: 'מסמנים שלילה',
			body: 'מילים כמו not, cannot ו-no הופכות משפט. כאן הן בדיוק הבעיה: הגוף לא מייצר מלטונין, נערים לא מצליחים להירדם.',
			focus: 'all',
			marks: [],
			spot: { kind: 'negation', label: 'שלילה', words: ['not', 'cannot', 'no'] }
		},
		{
			title: 'מסמנים מילות הגבלה',
			body: 'מילים כמו the most, the only ו-the main אומרות הכי, רק אחד. בטקסט הזה אין אף אחת.',
			focus: 'all',
			marks: [],
			spot: { kind: 'limiter', label: 'הגבלה', words: ['the most', 'the only', 'the main'] }
		},
		{
			title: 'מסמנים מילות ניגוד',
			body: 'במילים however ו-but הטקסט פונה. בפסקה I: מבוגרים מאשימים עצלות, המדענים however אומרים אחרת.',
			focus: 'all',
			marks: [],
			spot: { kind: 'contrast', label: 'ניגוד', words: ['however', 'but'] }
		},
		{
			title: 'הטקסט מוכן לשאלות',
			body: 'יש לנו את הטענה המרכזית, ביולוגיה ולא אופי, ושלטים של שעות ושמות לכל פסקה. את השאר קוראים רק כשהשאלה שולחת.',
			focus: 'all',
			marks: []
		}
	],
	questions: [
		{
			screen: 1,
			hebrew: 'אילו שני הסברים נותנים מבוגרים רבים להתנהגות של בני נוער בבוקר? בוחרים בדיוק שתיים.',
			asks: 'שני הסברים',
			blockers: [
				['explanations', 'הסברים'],
				['behavior', 'התנהגות']
			],
			magnets: ['many adults', 'TWO'],
			magnetNote: 'הביטוי Many adults מופיע בפסקה I, ואת המשפט שלו כבר סימנו בסקירה.',
			para: 'p1',
			marks: [
				{ para: 'p1', text: 'Many adults', kind: 'magnet' },
				{
					para: 'p1',
					text: 'blame laziness, late-night phone use or a lack of discipline',
					kind: 'evidence'
				}
			],
			findNote:
				'המילה blame אומרת מאשימים, ואחריה רשימה: עצלות, טלפון בלילה וחוסר משמעת. שתיים מהן בין התשובות.',
			answerNote:
				'מסמנים V או X לכל אפשרות מול הרשימה. ושימו לב לפרפרזה: late-night phone use = using their phones late at night.'
		},
		{
			screen: 2,
			hebrew: 'השלימו: לפי המדענים, לבני נוער קשה לקום בגלל... ולא בגלל...',
			asks: 'כן ולא',
			magnets: ['scientists', 'not because of'],
			magnetNote: 'המילה Scientists מופיעה בסוף פסקה I, וממש אחריה however שסימנו.',
			para: 'p1',
			marks: [
				{ para: 'p1', text: 'Scientists, however,', kind: 'magnet' },
				{ para: 'p1', text: 'more to do with biology than with character', kind: 'evidence' }
			],
			findNote: 'המבנה more to do with X than with Y אומר: יותר X מ-Y. כלומר, ביולוגיה ולא אופי.',
			answerNote: 'שני חלקים, כל אחד מילה או שתיים מהטקסט. הראשון הוא מה שכן, השני מה שלא.',
			answer: ['(i) biology (ii) character', '(i) biology (ii) laziness or a lack of discipline']
		},
		{
			screen: 3,
			hebrew:
				'השלימו לפי פסקה II: אצל ילדים ומבוגרים מלטונין משתחרר בדרך כלל (i)... אבל גוף של נער עשוי לא לייצר אותו עד (ii)...',
			asks: 'שני זמנים',
			blockers: [
				['released', 'משתחרר'],
				['melatonin', 'הורמון השינה']
			],
			magnets: ['melatonin', 'children and adults'],
			magnetNote:
				'המילים children and adults מופיעות בפסקה II כמעט כמו בשאלה, והמספר eleven כבר מסומן.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'In children and adults', kind: 'magnet' },
				{ para: 'p2', text: 'in the early evening', kind: 'evidence' },
				{ para: 'p2', text: 'until around eleven at night', kind: 'evidence' }
			],
			findNote:
				'המשפט הבא נפתח ב-though, ניגוד: אצל ילדים ומבוגרים בערב המוקדם, ואצל נערים רק בסביבות אחת עשרה בלילה.',
			answerNote: 'שני חלקים. ממשיכים כל גזע בלי לחזור על until.'
		},
		{
			screen: 4,
			hebrew: 'למה החוקר משווה נער בשבע בבוקר למבוגר בארבע או חמש לפנות בוקר?',
			asks: 'למה ההשוואה',
			blockers: [['compare', 'משווה']],
			magnets: ['seven a.m.', 'four or five a.m.'],
			magnetNote: 'שני המספרים כבר מסומנים מהסקירה, בסוף פסקה II.',
			para: 'p2',
			marks: [
				{
					para: 'p2',
					text: 'Asking a sixteen-year-old to be alert at seven in the morning',
					kind: 'evidence'
				},
				{ para: 'p2', text: 'four or five a.m.', kind: 'magnet' }
			],
			findNote:
				'ההשוואה עוזרת למבוגרים להרגיש את זה: לבקש מנער להיות ערני בשבע זה כמו לבקש ממבוגר לתפקד בארבע לפנות בוקר. כלומר, קשה מאוד.',
			answerNote:
				'שאלה על למה משהו מוזכר שואלת על התפקיד שלו. כאן ההשוואה היא דוגמה שמראה כמה זה קשה.'
		},
		{
			screen: 5,
			hebrew: 'למה התוצאה ברורה מאליה? הסבירו בעזרת המידע מפסקאות II ו-III.',
			asks: 'הסבר (חישוב)',
			blockers: [
				['outcome', 'תוצאה'],
				['obvious', 'ברורה מאליה']
			],
			magnets: ['the outcome obvious', 'paragraphs II and III'],
			magnetNote:
				'הביטוי the outcome is obvious מופיע בפסקה III. והשאלה אומרת במפורש לחבר אותו למידע מפסקה II.',
			para: 'p2,p3',
			marks: [
				{
					para: 'p2',
					text: 'may not begin producing melatonin until around eleven at night',
					kind: 'evidence'
				},
				{ para: 'p3', text: 'between eight and ten hours a night', kind: 'evidence' },
				{ para: 'p3', text: 'wake up at six- thirty', kind: 'evidence' },
				{ para: 'p3', text: 'the outcome is obvious', kind: 'magnet' }
			],
			findNote:
				'מחברים מספרים: צריך 8-10 שעות שינה, אבל נרדמים באחת עשרה וקמים בשש וחצי. כלומר, בערך שבע וחצי שעות. לכן התוצאה ברורה: חסרה שינה.',
			answerNote: 'שאלה שמבקשת מידע משתי פסקאות צריכה פרט מכל אחת: כמה צריך, וכמה מקבלים בפועל.'
		},
		{
			screen: 6,
			hebrew: 'תנו שתי תוצאות של חוסר שינה מפסקה III שאינן קשורות לבית הספר.',
			asks: 'שתי תוצאות',
			blockers: [['consequences', 'תוצאות, השלכות']],
			magnets: ['lack of sleep', 'NOT connected to school'],
			magnetNote:
				'הביטוי Lack of sleep פותח משפט בפסקה III, ואחריו רשימת תוצאות. וה-NOT בשאלה הוא מילת ציד: מחפשים את מה שלא קשור לבית הספר.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'Lack of sleep has been linked to', kind: 'magnet' },
				{
					para: 'p3',
					text: 'mood swings and a higher risk of car accidents among young drivers',
					kind: 'evidence'
				},
				{
					para: 'p3',
					text: 'It can also affect physical health and weaken the immune system.',
					kind: 'evidence'
				}
			],
			findNote:
				'ברשימה כמה תוצאות. מסננים: poor concentration ו-weaker memory קשורות ללימודים, ולכן לא. נשארות: מצבי רוח, תאונות דרכים, ובריאות הגוף.',
			answerNote:
				'שתי תוצאות שונות, ואף אחת מהן לא קשורה ללימודים. כל שתיים מהשלוש שנשארו מתקבלות.',
			answer: ['(1) Mood swings. (2) A higher risk of car accidents among young drivers.']
		},
		{
			screen: 7,
			hebrew: 'אילו שתי תוצאות של הניסוי בסיאטל מוזכרות בפסקה IV? בוחרים בדיוק שתיים.',
			asks: 'שתי תוצאות',
			blockers: [['experiment', 'ניסוי']],
			magnets: ['Seattle', 'TWO'],
			magnetNote: 'השם Seattle כבר מסומן מהסקירה, בפסקה IV.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'Seattle', kind: 'magnet' },
				{
					para: 'p4',
					text: 'they slept, on average, more than half an hour longer each night',
					kind: 'evidence'
				},
				{ para: 'p4', text: 'Their grades improved', kind: 'evidence' },
				{ para: 'p4', text: 'fewer students arrived late or missed class', kind: 'evidence' }
			],
			findNote:
				'החוקרים מצאו שלוש תוצאות: ישנו יותר, הציונים עלו, ופחות איחורים. שתיים מהן בין התשובות.',
			answerNote: 'מסמנים V או X לכל אפשרות. מורים וטלפונים לא מוזכרים, והורים מופיעים רק בפסקה V.'
		},
		{
			screen: 8,
			hebrew: 'איך עונים תומכי שעת ההתחלה המאוחרת למתנגדים?',
			asks: 'תשובה לטענה',
			blockers: [
				['supporters', 'תומכים'],
				['opponents', 'מתנגדים']
			],
			magnets: ['supporters', 'opponents'],
			magnetNote:
				'המילים Opponents ו-Supporters מופיעות שתיהן בפסקה V. מחפשים את Supporters reply.',
			para: 'p5',
			marks: [
				{ para: 'p5', text: 'Supporters reply', kind: 'magnet' },
				{
					para: 'p5',
					text: "the evidence is clear and that schools should be organized around students' needs rather than adults' convenience",
					kind: 'evidence'
				}
			],
			findNote:
				'שני דברים: הראיות ברורות, ובתי ספר צריכים להתארגן לפי צורכי התלמידים, לא לפי הנוחות של המבוגרים. המילים rather than אומרות ולא.',
			answerNote:
				'עונים במה שהתומכים אומרים, לא במה שהמתנגדים טוענים. מי שמעתיק את הטענות שלפני Supporters עונה על שאלה אחרת.'
		},
		{
			screen: 9,
			hebrew: 'מה הכותרת הטובה ביותר למאמר? תשובה אחת.',
			asks: 'כותרת',
			magnets: ['best title'],
			magnetNote:
				'שאלה על הטקסט כולו, ולכן עונים עליה בסוף. בודקים מול הפסקה הראשונה וגם מול האחרונה.',
			para: 'p1,p5',
			marks: [
				{
					para: 'p1',
					text: 'the real reason has more to do with biology than with character',
					kind: 'evidence'
				},
				{ para: 'p5', text: 'These steps will not change biology', kind: 'evidence' }
			],
			findNote:
				'בהתחלה: הסיבה היא ביולוגיה, לא אופי. ובסוף: הצעדים לא ישנו את הביולוגיה. השעון של הגוף עובר לאורך כל הטקסט.',
			answerNote:
				'כותרת טובה מתאימה לכל הטקסט. פוסלים כותרת שסותרת אותו, וכותרת שמתאימה רק לפרט אחד.'
		}
	]
};
