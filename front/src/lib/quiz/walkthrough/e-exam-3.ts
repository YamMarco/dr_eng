import type { Walkthrough } from './types';
import { eOpening } from './method.ts';

// Guided solution of e-exam-3 "The Rise of TikTok Learning". Module E method: content/e/e-1.ts.
export const eExam3Walkthrough: Walkthrough = {
	quizId: 'e-exam-3',
	method: 'e',
	scan: eOpening(
		'העלייה של הלמידה בטיקטוק: הכתבה על סרטונים קצרים שבני נוער לומדים מהם, ומה טוב ומה בעייתי בזה.'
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
					text: 'Short educational videos have become a common way for teenagers to review school subjects',
					kind: 'evidence'
				}
			],
			findNote:
				'הסיפור על דניאל הוא דוגמה. המשפט האחרון מרחיב לכל בני הנוער: סרטונים קצרים לחזרה על חומר. שם: "בני נוער לומדים מסרטונים קצרים".',
			answerNote:
				'בודקים מול 3 המלכודות: פרט נכון (mathematics), נושא של פסקה אחרת (מידע שגוי, פסקה III), ומה שלא כתוב.'
		},
		{
			screen: 2,
			hebrew: 'לפי פסקה II, מה יתרון של סרטונים לימודיים קצרים? תשובה אחת, ממשיכה את Students can.',
			asks: 'יתרון · Give ONE',
			magnets: ['paragraph II', 'advantage', 'Give ONE answer'],
			magnetNote:
				'המקום נתון: פסקה II. מילת התוכן advantage פותחת את הפסקה. Give ONE = כותבים יתרון אחד.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'One advantage of these videos', kind: 'magnet' },
				{
					para: 'p2',
					text: 'students can choose exactly what they want to learn',
					kind: 'evidence'
				},
				{ para: 'p2', text: 'can also make information easier to understand', kind: 'evidence' },
				{
					para: 'p2',
					text: 'Students can pause a video or replay a difficult part',
					kind: 'evidence'
				}
			],
			findNote:
				'One advantage פותח, ו-also מוסיף עוד: לבחור בדיוק מה ללמוד, להבין בקלות, לעצור ולהריץ שוב.',
			answerNote: 'בוחרים אחת. אחרי can בא פועל בסיס: choose, understand, pause.',
			answer: [
				'choose exactly what they want to learn',
				'understand information more easily',
				'pause a video or replay a difficult part'
			]
		},
		{
			screen: 3,
			hebrew: 'בשורה 12 כתוב "The combination". מה משולב?',
			asks: 'הפניה',
			magnets: ['line 12', 'The combination'],
			magnetNote:
				'שאלת הפניה, אבל כאן התשובה באה אחרי המילים: combination of = שילוב של... מוצאים את שורה 12 בפסקה II.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'The combination of', kind: 'magnet' },
				{ para: 'p2', text: 'pictures, spoken explanations and examples', kind: 'evidence' }
			],
			findNote: 'מה שבא מיד אחרי of הוא מה שמשולב: תמונות, הסברים מדוברים ודוגמאות.',
			answerNote:
				'פוסלים פעולות מסוף הפסקה (pause, replay) ודברים מפסקה אחרת (music and images, פסקה III).'
		},
		{
			screen: 4,
			hebrew:
				'לפי שורות 18-20, מה עלול לקרות כשיוצרי תוכן מפשטים נושא יותר מדי? ממשיכים את Important details may be.',
			asks: 'תוצאה',
			blockers: [
				['simplify', 'לפשט'],
				['creators', 'יוצרי תוכן (ב-Glossary)']
			],
			magnets: ['lines 18-20', 'simplify a subject too much'],
			magnetNote:
				'שאלת שורות: רק 18-20, תחילת פסקה III. מילות התוכן simplify a subject מופיעות שם.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'Some creators simplify a subject so much', kind: 'magnet' },
				{ para: 'p3', text: 'they leave out important details', kind: 'evidence' }
			],
			findNote: 'so much that = עד כדי כך ש... מה שבא אחרי that הוא התוצאה: משמיטים פרטים חשובים.',
			answerNote:
				'ההתחלה Important details may be דורשת צורת עבר שלישית: left out. leave out נכון במשמעות, אבל זו שגיאת דקדוק.'
		},
		{
			screen: 5,
			hebrew: 'מה אפשר להבין משורות 21-23?',
			asks: 'מסקנה משורות',
			magnets: ['lines 21-23'],
			magnetNote: 'שאלת שורות: רק 21-23, אמצע פסקה III. משפט אחד שם עונה.',
			para: 'p3',
			marks: [
				{
					para: 'p3',
					text: 'Students who see an attractive video may remember its music or images without really understanding the idea it presents.',
					kind: 'evidence'
				}
			],
			findNote:
				'without really understanding = בלי באמת להבין. כלומר: נהנו מהסרטון וזכרו מוזיקה ותמונות, אבל לא למדו את הרעיון.',
			answerNote:
				'What can we understand: אותו רעיון במילים אחרות. פוסלים: הפוך מהטקסט (מבינים יותר), עצה שלא כתובה, ו-most שחזק מדי ונמצא מחוץ לשורות.'
		},
		{
			screen: 6,
			hebrew: 'למה המורים מעודדים לבדוק מי יצר סרטון? ממשיכים את Because some videos.',
			asks: 'סיבה',
			blockers: [['encourage', 'מעודדים']],
			magnets: ['check who made a video'],
			magnetNote:
				'Why = מחפשים סיבה. מילות התוכן check who made a video מופיעות בסוף פסקה III, כמעט כמו בשאלה.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'check who made a video', kind: 'magnet' },
				{ para: 'p3', text: 'Others may share incorrect information.', kind: 'evidence' },
				{ para: 'p3', text: 'they leave out important details', kind: 'evidence' }
			],
			findNote:
				'לפני מילות המפתח כתוב That is why = "בגלל זה". הסיבה כתובה לפני הביטוי: מידע שגוי ופרטים חסרים.',
			answerNote:
				'כאן קוראים גם את המשפטים שלפני, כי That is why מפנה אחורה. ממשיכים את some videos בפועל: share.',
			answer: ['share incorrect information', 'leave out important details']
		},
		{
			screen: 7,
			hebrew:
				'בחלק מהכיתות, מה התלמידים חייבים לעשות אחרי שהם צופים בהסבר קצר? תשובה אחת, ממשיכה את They must.',
			asks: 'פעולה · Give ONE',
			magnets: ['after they watch a short explanation', 'Give ONE answer'],
			magnetNote:
				'מילות התוכן after they watch a short explanation מופיעות בפסקה IV כמעט מילה במילה.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'After students watch a short explanation', kind: 'magnet' },
				{
					para: 'p4',
					text: 'they must solve a new problem or explain the idea in their own words',
					kind: 'evidence'
				}
			],
			findNote: 'or מחבר שתי תשובות נכונות: לפתור בעיה חדשה, או להסביר את הרעיון במילים שלהם.',
			answerNote: 'Give ONE = כותבים אחת. אחרי must בא פועל בסיס: solve, explain.',
			answer: ['solve a new problem', 'explain the idea in their own words']
		},
		{
			screen: 8,
			hebrew: 'מה הגישה בפסקה IV עוזרת למורים לגלות?',
			asks: 'מטרה',
			blockers: [['approach', 'גישה, דרך']],
			magnets: ['paragraph IV', 'find out'],
			magnetNote: 'המקום נתון: פסקה IV. מילות התוכן find out מופיעות בה כמו בשאלה.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'help teachers find out', kind: 'magnet' },
				{ para: 'p4', text: 'whether students have actually learned something', kind: 'evidence' }
			],
			findNote: 'מה שבא אחרי find out הוא התשובה: האם התלמידים באמת למדו.',
			answerNote:
				'actually learned = really learned. פוסלים את repeat sentences: הפסקה אומרת שחזרה על משפט לא מוכיחה למידה.'
		},
		{
			screen: 9,
			hebrew: 'לפי פסקה V, למה סרטונים לא מספיקים לבד? ממשיכים את Students still need time to.',
			asks: 'סיבה',
			blockers: [['on their own', 'לבד']],
			magnets: ['paragraph V', 'not enough on their own'],
			magnetNote: 'הפסקה נתונה: V. ההתחלה Students still need time מופיעה בה כמעט מילה במילה.',
			para: 'p5',
			marks: [
				{ para: 'p5', text: 'rather than as a complete replacement', kind: 'magnet' },
				{
					para: 'p5',
					text: 'students still need time to ask questions, make mistakes and apply what they have learned',
					kind: 'evidence'
				}
			],
			findNote: 'rather than = ולא כתחליף מלא. ואחרי but בא ההסבר: צריך זמן לשאול, לטעות וליישם.',
			answerNote: 'אחרי to בא פועל בסיס: ask, make, apply. apply (ב-Glossary) = ליישם.'
		}
	],
	vocab: [
		{
			screen: 0,
			note: 'כל המילים פעלים. to dislike בנויה מ-dis + like: התחילית dis- הופכת את המשמעות.',
			defs: [
				{ clue: 'not to like', he: 'לא לאהוב.' },
				{
					clue: 'in order to catch them',
					he: 'לרוץ אחרי מישהו כדי לתפוס אותו = לרדוף אחרי.',
					trap: 'to investigate (לחקור) גם מחפש מישהו, אבל לא רץ אחריו כדי לתפוס.'
				},
				{ clue: 'using numbers', he: 'למצוא כמות בעזרת מספרים = לחשב.' }
			]
		},
		{
			screen: 1,
			note: 'כל המילים שמות עצם. ההגדרות מוחשיות: כל אחת מצביעה על מילה אחת.',
			defs: [
				{ clue: 'a, e, i, o, u', he: 'אחת מאותיות התנועה.' },
				{ clue: 'stress', he: 'לחץ שנגרם מיותר מדי עבודה.' },
				{ clue: 'less than its usual price', he: 'משהו שקונים בפחות מהמחיר הרגיל = מציאה.' }
			]
		},
		{
			screen: 2,
			note: 'כל המילים תארים. שתי הגדרות מדברות על זמן (first, earlier): שם צריך לדייק.',
			defs: [
				{
					clue: 'at the beginning',
					he: 'ראשון, בהתחלה = ראשוני.',
					trap: 'former גם מדבר על מה שהיה קודם, אבל פירושו לשעבר, לא בהתחלה.'
				},
				{ clue: 'a particular one', he: 'מדויק וברור, אחד מסוים = ספציפי.' },
				{ clue: 'from an earlier time', he: 'מתקופה קודמת = לשעבר.' }
			]
		},
		{
			screen: 3,
			note: 'כל המילים תוארי פועל. בהגדרה הראשונה מילה מהקריאה: still, במובן של ובכל זאת.',
			defs: [
				{ clue: 'in spite of that', he: 'למרות זאת, ובכל זאת.' },
				{ clue: 'inside a building', he: 'בתוך בניין = בפנים.' },
				{
					clue: 'basically',
					he: 'ביסודו, בעיקרון.',
					trap: 'naturally = כמובן, באופן טבעי. basically = essentially.'
				}
			]
		},
		{
			screen: 4,
			note: 'כל המילים צירופים. let = לתת, out = החוצה: לפעמים חלקי הצירוף עוזרים.',
			defs: [
				{
					clue: 'allow someone or something to leave',
					he: 'לתת למישהו או למשהו לצאת = לשחרר.',
					trap: 'to log out דומה בצליל, אבל פירושו להתנתק מחשבון.'
				},
				{ clue: 'at the beginning', he: 'בהתחלה, קודם כול.' },
				{ clue: 'without being punished', he: 'לעשות משהו לא בסדר ולא להיענש = לצאת מזה בלי עונש.' }
			]
		}
	]
};
