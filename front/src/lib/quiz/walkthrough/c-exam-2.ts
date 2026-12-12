import type { Walkthrough } from './types.ts';

// Guided solution of c-exam-2 "Smart Glasses" (reading part). Solved with .claude/skills/solve-reading-exam.
export const cExam2Walkthrough: Walkthrough = {
	quizId: 'c-exam-2',
	scan: [
		{
			title: 'קודם הכותרת',
			body: 'משקפיים חכמים שעוזרים לעיוורים לראות. הנושא ברור עוד לפני הטקסט: טכנולוגיה שעוזרת לאנשים.',
			focus: 'title',
			marks: []
		},
		{
			title: 'עכשיו הפסקה הראשונה',
			body: 'מי ומה? אנשים שלא רואים טוב או עיוורים, שגם משימות פשוטות קשות להם. ואז הפתרון: סוג חדש של משקפיים חכמים שמדברים אל המשתמש.',
			focus: 'p1',
			marks: [
				{ para: 'p1', text: 'cannot see well or are blind', kind: 'scan' },
				{
					para: 'p1',
					text: 'A new kind of smart glasses is now helping these people.',
					kind: 'scan'
				}
			]
		},
		{
			title: 'מסמנים מספרים',
			body: 'בטקסט הזה אין מספרים מדויקים, אין שנים ואין אחוזים. יש רק זמנים: a few hours ו-the first time. גם אותם מסמנים.',
			focus: 'all',
			marks: [],
			spot: {
				kind: 'number',
				label: 'מספרים',
				words: ['a few hours', 'the first time'],
				caseSensitive: true
			}
		},
		{
			title: 'מסמנים שמות',
			body: 'מחפשים מילים עם אות גדולה באמצע משפט: אנשים, מקומות, מושגים. בטקסט הזה אין אף שם. זה קורה, ואז ממשיכים הלאה.',
			focus: 'all',
			marks: [],
			spot: { kind: 'name', label: 'שמות', words: [], caseSensitive: true }
		},
		{
			title: 'מסמנים שלילה',
			body: 'מילים כמו not ו-cannot הופכות את המשמעות. כאן הן מסמנות בדיוק את הבעיות: מי שלא רואה, מה שלא מושלם, ומי שלא יכול לקנות.',
			focus: 'all',
			marks: [],
			spot: { kind: 'negation', label: 'שלילה', words: ['not', 'cannot'] }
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
			body: 'פסקה III פותחת ב-But. עד עכשיו דיברו על מה שהמשקפיים עושים, ומכאן מגיעות הבעיות שלהם.',
			focus: 'all',
			marks: [],
			spot: { kind: 'contrast', label: 'ניגוד', words: ['but'] }
		},
		{
			title: 'הטקסט מוכן לשאלות',
			body: 'יש לנו נושא, פתרון, ונקודת פנייה לבעיות בפסקה III. את שאר הטקסט נקרא רק כשהשאלה תשלח אותנו אליו.',
			focus: 'all',
			marks: []
		}
	],
	questions: [
		{
			screen: 1,
			hebrew: 'מה לומדים מפסקה I? כלומר, על מה הפסקה כולה. תשובה אחת.',
			asks: 'רעיון מרכזי',
			magnets: ['paragraph I'],
			magnetNote:
				'השאלה שולחת לפסקה I, ואותה כבר קראנו בסקירה. לפי כלל הזהב, הולכים רק לפסקה I ולא לאחרות.',
			para: 'p1',
			marks: [
				{
					para: 'p1',
					text: 'A new kind of smart glasses is now helping these people.',
					kind: 'evidence'
				},
				{
					para: 'p1',
					text: 'The glasses talk to the user through a small speaker and tell them about the world around them.',
					kind: 'evidence'
				}
			],
			findNote:
				'הפסקה פותחת בבעיה של עיוורים, אבל העיקר מגיע אחריה: משקפיים חכמים חדשים עוזרים להם.',
			answerNote:
				'שאלה על מה לומדים מפסקה שלמה שואלת על הרעיון שלה כולה. פוסלים את מה שלא כתוב, וגם פרט קטן שנכון רק לחלק.',
			options: [
				'לא כתוב. הפסקה אומרת שמשימות פשוטות קשות להם, לא שקשה להם להשתמש בטכנולוגיה.',
				'נכון. A new kind of smart glasses is now helping these people.',
				'לא כתוב למה. הפסקה אומרת רק שיש הרבה אנשים כאלה, לא מה הסיבה.',
				'לא כתוב איך מייצרים את המשקפיים, רק מה הם עושים.'
			]
		},
		{
			screen: 2,
			hebrew: 'לפי פסקה II, איך המשקפיים עוזרים למשתמש? תשובה אחת.',
			asks: 'דרך (איך)',
			blockers: [['user', 'משתמש']],
			magnets: ['paragraph II', 'help the user'],
			magnetNote: 'השאלה שולחת לפסקה II. מחפשים בה מה המשקפיים עושים: המצלמה, והתוכנה שמדברת.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'small camera', kind: 'magnet' },
				{ para: 'p2', text: 'a computer program tells them what it sees', kind: 'evidence' }
			],
			findNote:
				'המצלמה מסתכלת קדימה, ותוכנה אומרת למשתמש מה היא רואה. אחר כך באות דוגמאות, כמו there is a step in front of you.',
			answerNote:
				'פוסלים את מה שלא מופיע בפסקה II: אין תמונות שנשמרות, אין טלפון ואין הליכה מהירה.',
			options: [
				'לא כתוב. המצלמה מסתכלת, אבל אף אחד לא שומר תמונות.',
				'נכון. a computer program tells them what it sees.',
				'לא כתוב. טלפון לא מוזכר בטקסט בכלל.',
				'נשמע הגיוני, אבל לא כתוב. הטקסט אומר שהם יודעים מה יש לפניהם, לא שהם הולכים מהר יותר.'
			]
		},
		{
			screen: 3,
			hebrew: 'השלימו: המשקפיים יכולים גם להקריא בקול מילים מתוך... מאיפה?',
			asks: 'פרט',
			blockers: [['out loud', 'בקול']],
			magnets: ['read words from', 'out loud'],
			magnetNote: 'המשפט בשאלה לקוח כמעט מילה במילה מסוף פסקה II. מחפשים בה את read words.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'read words from', kind: 'magnet' },
				{ para: 'p2', text: 'books, signs, and screens', kind: 'evidence' }
			],
			findNote: 'החלק החסר יושב בדיוק בין from ל-out loud: books, signs, and screens.',
			answerNote: 'ממשיכים את המשפט בלי לכתוב את from שוב. ברשימה שלושה דברים, וכותבים את שלושתם.'
		},
		{
			screen: 4,
			hebrew: 'לפי פסקה III, למה המשקפיים יכולים לטעות? סיבה אחת בלבד.',
			asks: 'סיבה אחת',
			blockers: [['mistakes', 'טעויות']],
			magnets: ['paragraph III', 'make mistakes', 'one reason'],
			magnetNote:
				'פסקה III, והביטוי make mistakes מופיע בה בדיוק כמו בשאלה. היא גם פותחת ב-But שסימנו: כאן מתחילות הבעיות.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'make mistakes', kind: 'magnet' },
				{ para: 'p3', text: 'when it is dark or when things move fast', kind: 'evidence' }
			],
			findNote: 'מיד אחרי make mistakes באות שתי סיבות: כשחשוך, וכשדברים זזים מהר.',
			answerNote:
				'הביטוי Give one reason אומר סיבה אחת. בטקסט יש שתיים, בוחרים אחת וכותבים רק אותה.',
			answer: ['Because it is dark.', 'Because things move fast.']
		},
		{
			screen: 5,
			hebrew: 'לפי פסקה III, איזו בעיה יש למשתמשים עם הסוללה? תשובה אחת.',
			asks: 'בעיה',
			blockers: [['battery', 'סוללה']],
			magnets: ['paragraph III', 'battery'],
			magnetNote: 'המילה battery מופיעה בפסקה III פעם אחת בלבד, וקל למצוא אותה.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'battery', kind: 'magnet' },
				{
					para: 'p3',
					text: 'runs out after a few hours, so users need to charge them often',
					kind: 'evidence'
				}
			],
			findNote: 'הסוללה נגמרת (runs out) אחרי כמה שעות, ולכן צריך לטעון את המשקפיים הרבה.',
			answerNote:
				'שלוש אפשרויות מדברות על הסוללה, אבל רק אחת כתובה. והמחיר שבפסקה שייך למשקפיים, לא לסוללה.',
			options: [
				'לא כתוב. גודל ומשקל לא מוזכרים.',
				'נכון. The battery runs out after a few hours.',
				'מלכודת: expensive כתוב בפסקה, אבל על המשקפיים, לא על הסוללה.',
				'לא כתוב. ויש בה only, מילה קיצונית שכדאי לחשוד בה.'
			]
		},
		{
			screen: 6,
			hebrew: 'לפי פסקה III, למה הרבה משפחות לא יכולות לקנות את המשקפיים?',
			asks: 'סיבה',
			magnets: ['paragraph III', 'families', 'not buy'],
			magnetNote:
				'המילה families מופיעה בסוף פסקה III. ושימו לב לשלילה בשאלה: מחפשים למה הן לא יכולות.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'The glasses are also very expensive', kind: 'evidence' },
				{ para: 'p3', text: 'families', kind: 'magnet' },
				{ para: 'p3', text: 'cannot afford to buy them', kind: 'evidence' }
			],
			findNote:
				'המשקפיים יקרים מאוד, ולכן משפחות רבות cannot afford them. מילה ששווה להכיר: afford = להרשות לעצמך.',
			answerNote: 'שאלת Why נענית ב-because, ובקצרה. לא צריך להעתיק את כל המשפט.',
			answer: ['Because the glasses are very expensive.']
		},
		{
			screen: 7,
			hebrew: 'לפי פסקה IV, איך המשקפיים עוזרים לתלמידים בכיתה?',
			asks: 'דרך (איך)',
			magnets: ['paragraph IV', 'students', 'in class'],
			magnetNote: 'פסקה IV, והמילים students ו-in class מופיעות בה ממש כמו בשאלה.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'Students use them in class', kind: 'magnet' },
				{ para: 'p4', text: 'to read the board', kind: 'evidence' }
			],
			findNote: 'תלמידים משתמשים בהם בכיתה כדי לקרוא את הלוח. זו כל התשובה.',
			answerNote: 'עונים במה שהמשקפיים עושים בשבילם, במשפט אחד.',
			answer: ['They help students read the board.']
		},
		{
			screen: 8,
			hebrew: 'לפי פסקה IV, איך המשקפיים עזרו לאיש אחד?',
			asks: 'תוצאה',
			magnets: ['paragraph IV', 'one man'],
			magnetNote: 'פסקה IV, והביטוי One man מופיע בה בדיוק.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'One man', kind: 'magnet' },
				{
					para: 'p4',
					text: "helped him see his daughter's face for the first time",
					kind: 'evidence'
				}
			],
			findNote: 'המשקפיים עזרו לו לראות את הפנים של הבת שלו, בפעם הראשונה (the first time שסימנו).',
			answerNote: 'עונים במה שקרה לו, בגוף שלישי: he, לא I.',
			answer: ["They helped him see his daughter's face for the first time."]
		},
		{
			screen: 9,
			hebrew: 'לפי פסקה IV, מה החברות מקוות לעשות בעתיד?',
			asks: 'תוכנית לעתיד',
			magnets: ['paragraph IV', 'companies', 'in the future'],
			magnetNote: 'המילים In the future ו-companies מופיעות במשפט האחרון של פסקה IV.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'In the future', kind: 'magnet' },
				{ para: 'p4', text: 'make the glasses smaller, cheaper, and better', kind: 'evidence' }
			],
			findNote: 'המשפט האחרון אומר בדיוק מה החברות רוצות: משקפיים קטנים, זולים וטובים יותר.',
			answerNote:
				'אפשרות אחת מעתיקה את הטקסט כמעט מילה במילה. שלוש האחרות לא כתובות, ופוסלים אותן.',
			options: [
				'מוגזם. בטקסט cheaper, כלומר זולים יותר, לא free, בחינם.',
				'לא כתוב, ויש בה only. בטקסט: so that more people can use them, יותר אנשים ולא רק תלמידים.',
				'נכון. smaller, cheaper, and better, מילה במילה.',
				'לא כתוב בכלל.'
			]
		}
	]
};
