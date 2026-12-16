import type { Walkthrough } from './types';
import { eOpening } from './method.ts';

// Guided solution of e-exam-4 "Can Video Games Teach Real-Life Skills?". Module E method: content/e/e-1.ts.
export const eExam4Walkthrough: Walkthrough = {
	quizId: 'e-exam-4',
	method: 'e',
	scan: eOpening(
		'האם משחקי וידאו מלמדים מיומנויות לחיים? הכתבה על מה שמשחקים יכולים, ומה שלא יכולים, ללמד.'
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
					text: 'Situations like this have led some educators to ask whether certain video games can help young people practise skills they also need outside the screen.',
					kind: 'evidence'
				}
			],
			findNote:
				'ארבעת החברים הם דוגמה. Situations like this מחבר את הדוגמה לרעיון: אנשי חינוך שואלים אם משחקים מלמדים מיומנויות. שם: "למה אנשי חינוך מתעניינים במשחקים".',
			answerNote:
				'בודקים מול 3 המלכודות: פרט נכון (החברים משתפים פעולה), נושא של פסקה אחרת (מורים בפסקה III), ומה שלא כתוב.'
		},
		{
			screen: 2,
			hebrew:
				'לפי שורות 9-12, מה צוות צריך לעשות במשחק שיתופי? תשובה אחת, ממשיכה את The team may need to.',
			asks: 'פעולה · Give ONE',
			blockers: [['cooperative', 'שיתופי']],
			magnets: ['lines 9-12', 'team', 'Give ONE answer'],
			magnetNote:
				'שאלת שורות: רק 9-12, תחילת פסקה II. מילת התוכן team מופיעה שם, עם ההתחלה של התשובה.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'A team may need to', kind: 'magnet' },
				{
					para: 'p2',
					text: 'divide tasks, listen to different suggestions and change its plan when something goes wrong',
					kind: 'evidence'
				}
			],
			findNote:
				'A team may need to כמעט מילה במילה מהשאלה. אחריו רשימה של שלוש פעולות, עם פסיקים ו-and.',
			answerNote: 'רשימה = כמה תשובות נכונות. בוחרים אחת. אחרי need to בא פועל בסיס.',
			answer: [
				'divide tasks',
				'listen to different suggestions',
				'change its plan when something goes wrong'
			]
		},
		{
			screen: 3,
			hebrew: 'מה משותף לפעילויות המשחק שמתוארות בפסקה II?',
			asks: 'משותף',
			magnets: ['have in common', 'paragraph II'],
			magnetNote: 'שאלת משותף בתוך פסקה אחת: מחפשים משפט שמסכם כמה דברים יחד (These..., Both...).',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'These activities', kind: 'magnet' },
				{ para: 'p2', text: 'can involve planning and problem-solving', kind: 'evidence' }
			],
			findNote:
				'These activities מסכם את מה שתואר לפניו: משחקים שיתופיים ומשחקי אסטרטגיה. מה שבא אחריו נכון לכולם.',
			answerNote:
				'פוסלים: הפוך מהטקסט (success in everyday life), נושא של פסקה אחרת (quick reactions, פסקה IV), ומה שנכון רק לחלק (played alone).'
		},
		{
			screen: 4,
			hebrew: 'מה פסקה II אומרת על הצלחה במשחקים? ממשיכים את It does not automatically mean.',
			asks: 'הסתייגות',
			magnets: ['paragraph II', 'success in games'],
			magnetNote: 'What does X say about Y: בפסקה II מחפשים את המשפט על success. הוא בסוף הפסקה.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'success in a game', kind: 'magnet' },
				{
					para: 'p2',
					text: 'does not automatically mean success in everyday life',
					kind: 'evidence'
				}
			],
			findNote: 'although מסייג את מה שנאמר לפניו: הצלחה במשחק לא אומרת אוטומטית הצלחה בחיים.',
			answerNote: 'ההתחלה כבר כוללת does not automatically mean, אז כותבים רק את מה שבא אחריו.'
		},
		{
			screen: 5,
			hebrew: 'למה המורה מבקש מהתלמידים להסביר את הבחירות שלהם אחרי משחק בניית העיר?',
			asks: 'מטרה',
			magnets: ['explain their choices', 'town-building game'],
			magnetNote:
				'Why = מחפשים סיבה. מילות התוכן explain their choices מופיעות בפסקה III כמו בשאלה.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'explain their choices', kind: 'magnet' },
				{
					para: 'p3',
					text: 'it helps students connect decisions made in the game with ideas such as budgeting, cooperation and responsibility',
					kind: 'evidence'
				}
			],
			findNote:
				'המשפט שאחרי מילת המפתח: The discussion is important, והנקודתיים מובילות להסבר. הדיון מחבר את המשחק לרעיונות מהחיים.',
			answerNote:
				'פוסלים מה שלא כתוב (העיר הכי טובה, עיר אמיתית) ופרט מהמשחק שלא עונה על למה (כסף מוגבל).'
		},
		{
			screen: 6,
			hebrew:
				'בשורה 21 מוזכרים "limited money and resources". מה התלמידים צריכים לעשות איתם במשחק? ממשיכים את They must.',
			asks: 'פעולה',
			blockers: [['resources', 'משאבים (ב-Glossary)']],
			magnets: ['line 21', 'limited money and resources'],
			magnetNote: 'שאלת שורה: מוצאים את שורה 21 באמצע פסקה III. היא ממשיכה משפט שהתחיל בשורה 20.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'limited money and resources', kind: 'magnet' },
				{ para: 'p3', text: 'they must design a small town', kind: 'evidence' }
			],
			findNote: 'קוראים את כל המשפט, גם את החלק בשורה הקודמת: they must design a small town.',
			answerNote: 'אחרי must בא פועל בסיס: design.'
		},
		{
			screen: 7,
			hebrew:
				'לפי שורות 27-32, למה חלק מהמשחקים לא מלמדים הרבה? תשובה אחת, ממשיכה את Because players may.',
			asks: 'סיבה · Give ONE',
			magnets: ['lines 27-32', 'not teach much', 'Give ONE answer'],
			magnetNote: 'שאלת שורות: 27-32, פסקה IV. המשפט הראשון שם אומר את מילות התוכן במילים אחרות.',
			para: 'p4',
			marks: [
				{
					para: 'p4',
					text: 'Not all games offer the same opportunities to learn.',
					kind: 'magnet'
				},
				{
					para: 'p4',
					text: 'players can spend hours repeating actions without thinking about them',
					kind: 'evidence'
				},
				{
					para: 'p4',
					text: 'students who become frustrated may stop listening to their teammates',
					kind: 'evidence'
				}
			],
			findNote:
				'אחרי המשפט הראשון באות סיבות: חוזרים על פעולות בלי לחשוב, ו-In addition מוסיף עוד אחת: מתוסכלים מפסיקים להקשיב.',
			answerNote: 'Give ONE = כותבים אחת. אחרי may בא פועל בסיס: repeat, stop.',
			answer: ['repeat actions without thinking about them', 'stop listening to their teammates']
		},
		{
			screen: 8,
			hebrew: 'לפי פסקה IV, מה משפיע על כמה התלמידים לומדים ממשחק?',
			asks: 'גורם',
			magnets: ['paragraph IV', 'makes a difference'],
			magnetNote: 'המקום נתון: פסקה IV. מילות התוכן make a difference נמצאות בסוף הפסקה.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'all make a difference', kind: 'magnet' },
				{
					para: 'p4',
					text: 'the type of game, the tasks and the guidance students receive',
					kind: 'evidence'
				}
			],
			findNote:
				'therefore מסכם את הפסקה. לפני make a difference שלושה גורמים: סוג המשחק, המשימות וההדרכה.',
			answerNote: 'פוסלים: לא כתוב (מחיר), פסקה אחרת (הנאה, פסקה V), ופרט שמוזכר כבעיה (שעות משחק).'
		},
		{
			screen: 9,
			hebrew: 'לפי פסקה V, מה השאלה החשובה לגבי משחקי וידאו? ממשיכים את What students.',
			asks: 'העיקר',
			magnets: ['paragraph V', 'the important question'],
			magnetNote: 'הפסקה נתונה: V. מילות התוכן the important question מופיעות בה בדיוק.',
			para: 'p5',
			marks: [
				{ para: 'p5', text: 'The important question is not simply', kind: 'magnet' },
				{ para: 'p5', text: 'what they learn from the experience', kind: 'evidence' }
			],
			findNote: 'not simply ... but: קודם מה שפחות חשוב (אם נהנים), ואז העיקר: מה לומדים מהחוויה.',
			answerNote:
				'ההתחלה היא What students, אז ממשיכים בפועל: learn from the experience. enjoy playing הוא מה שהכותב אומר שאינו העיקר.'
		}
	],
	vocab: [
		{
			screen: 0,
			note: 'כל המילים פעלים. to question מוכרת כשם עצם (שאלה), וכאן היא פועל.',
			defs: [
				{ clue: 'in the ground', he: 'לשים משהו באדמה ולכסות = לקבור.' },
				{ clue: 'rude words', he: 'להשתמש במילים גסות = לקלל.' },
				{ clue: 'ask someone questions', he: 'לשאול מישהו שאלות, לרוב באופן רשמי = לחקור.' }
			]
		},
		{
			screen: 1,
			note: 'כל המילים שמות עצם מוחשיים. דמיינו כל הגדרה כתמונה.',
			defs: [
				{ clue: 'spirit of a dead person', he: 'הרוח של אדם מת = רוח רפאים.' },
				{ clue: 'shows a direction', he: 'סימן שמראה כיוון = חץ.' },
				{ clue: 'flow of water', he: 'מתקן ששולט בזרימת המים = ברז.' }
			]
		},
		{
			screen: 2,
			note: 'כל המילים תארים. painful בנויה מ-pain + ful, וזה כבר רמז.',
			defs: [
				{ clue: 'pain', he: 'שגורם כאב = מכאיב.' },
				{ clue: 'unable to hear', he: 'לא יכול לשמוע = חירש.' },
				{ clue: 'later than planned', he: 'מאוחר מהמתוכנן = מעוכב.' }
			]
		},
		{
			screen: 3,
			note: 'כל המילים תוארי פועל. ההגדרה הראשונה הכי קשה בסט: פותרים קודם את השתיים האחרות.',
			defs: [
				{
					clue: 'in every case',
					he: 'בכל מקרה, תמיד = בהכרח.',
					trap: 'automatically (אוטומטית, מעצמו) קרובה. in every case מתאים ל-necessarily, כמו ב-not necessarily = לא בכל מקרה.'
				},
				{ clue: 'soon', he: 'בקרוב.' },
				{ clue: 'small height', he: 'בגובה קטן = נמוך.' }
			]
		},
		{
			screen: 4,
			note: 'כל המילים צירופים. tears = דמעות, וזה כבר רמז לאחד מהם.',
			defs: [
				{ clue: 'begin crying', he: 'להתחיל לבכות פתאום = לפרוץ בבכי.' },
				{
					clue: 'start a business',
					he: 'להקים עסק או ארגון.',
					trap: 'to take place = להתקיים (אירוע), לא להקים.'
				},
				{ clue: 'trust', he: 'לסמוך על מישהו או משהו.' }
			]
		}
	]
};
