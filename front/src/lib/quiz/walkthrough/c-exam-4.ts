import type { Walkthrough } from './types.ts';

// Guided solution of c-exam-4 "Sitting Too Much" (reading part). Solved with .claude/skills/solve-reading-exam.
export const cExam4Walkthrough: Walkthrough = {
	quizId: 'c-exam-4',
	scan: [
		{
			title: 'קודם הכותרת',
			body: 'איך ישיבה רבה מדי משפיעה עלינו. כבר יודעים לאן הטקסט הולך: לבעיות של ישיבה.',
			focus: 'title',
			marks: []
		},
		{
			title: 'עכשיו הפסקה הראשונה',
			body: 'רובנו יושבים הרבה שעות ביום, וזה נקרא sitting lifestyle. לשבת נעים, אבל However: לפי המחקר, ישיבה רבה מדי מזיקה.',
			focus: 'p1',
			marks: [
				{ para: 'p1', text: 'is called a "sitting lifestyle."', kind: 'scan' },
				{ para: 'p1', text: 'too much sitting can be very bad for us', kind: 'scan' }
			]
		},
		{
			title: 'מסמנים מספרים',
			body: 'מחפשים שנים, אחוזים וכמויות. בטקסט הזה אין אף אחד מהם: many hours ו-many years הם לא מספרים.',
			focus: 'all',
			marks: [],
			spot: { kind: 'number', label: 'מספרים', words: [], caseSensitive: true }
		},
		{
			title: 'מסמנים שמות',
			body: 'שם של אדם ושם של ארגון, שניהם באותיות גדולות: Dr. Sarah Collins והארגון Get Up and Move. שאלה עליה תשלח אותנו ישר לפסקה IV.',
			focus: 'all',
			marks: [],
			spot: {
				kind: 'name',
				label: 'שמות',
				words: ['Dr. Sarah Collins', 'Get Up and Move'],
				caseSensitive: true
			}
		},
		{
			title: 'מסמנים שלילה',
			body: "בטקסט הזה השלילה מתחבאת בקיצורים: don't ו-didn't הן do not ו-did not. מסמנים גם אותן, וגם not ו-without.",
			focus: 'all',
			marks: [],
			spot: {
				kind: 'negation',
				label: 'שלילה',
				words: ["don't", "didn't", 'not', 'without']
			}
		},
		{
			title: 'מסמנים מילות הגבלה',
			body: 'המילה most מופיעה כאן ארבע פעמים, אבל אף פעם לא the most: Most of us, most people. בלי the זה רוב, ולא מילת הגבלה.',
			focus: 'all',
			marks: [],
			spot: { kind: 'limiter', label: 'הגבלה', words: ['the most', 'the only', 'the main'] }
		},
		{
			title: 'מסמנים מילות ניגוד',
			body: 'במילים however, but ו-instead הטקסט פונה. בפסקה I: לשבת נעים, However מזיק. בפסקה IV: But this can change.',
			focus: 'all',
			marks: [],
			spot: { kind: 'contrast', label: 'ניגוד', words: ['however', 'but', 'instead'] }
		},
		{
			title: 'הטקסט מוכן לשאלות',
			body: 'יש לנו את המושג, את הפנייה לבעיות, ואת השם שיחזיק את פסקה IV. את שאר הטקסט נקרא רק כשהשאלה תשלח אותנו אליו.',
			focus: 'all',
			marks: []
		}
	],
	questions: [
		{
			screen: 1,
			hebrew: 'מה לומדים בפסקה I על sitting lifestyle? תשובה אחת.',
			asks: 'הגדרה',
			blockers: [['lifestyle', 'אורח חיים']],
			magnets: ['sitting lifestyle', 'paragraph I'],
			magnetNote: 'הביטוי sitting lifestyle מופיע בפסקה I בתוך מירכאות, וכבר סימנו אותו בסקירה.',
			para: 'p1',
			marks: [
				{
					para: 'p1',
					text: 'Spending most of the day in a chair without moving much is called a "sitting lifestyle."',
					kind: 'evidence'
				}
			],
			findNote:
				'המשפט מגדיר את המושג: לבלות רוב היום בכיסא בלי לזוז הרבה. המילים is called אומרות נקרא.',
			answerNote:
				'המשפט עונה על השאלה מה זה. פוסלים את מה שלא כתוב בפסקה I, ואת מה שכתוב רק בפסקה אחרת.',
			options: [
				'לא כתוב בפסקה I. איך משנים מגיע רק בפסקה IV.',
				'נכון. is called a "sitting lifestyle": הפסקה מסבירה מה זה.',
				'מלכודת: research מוזכר, אבל לא כתוב מי חוקר.',
				'מלכודת: נכון בטקסט, אבל בפסקה II. בפסקה I כתוב רק שזה can be very bad.'
			]
		},
		{
			screen: 2,
			hebrew: 'לפי פסקה I, איפה אנשים יושבים?',
			asks: 'מקום',
			magnets: ['paragraph I', 'sit'],
			magnetNote: 'בפסקה I המילה sit מופיעה ליד many different places, ואחריה such as פותח רשימה.',
			para: 'p1',
			marks: [
				{ para: 'p1', text: 'many different places', kind: 'magnet' },
				{
					para: 'p1',
					text: 'in cars and buses, and in front of computers and TV screens',
					kind: 'evidence'
				}
			],
			findNote:
				'המילים such as אומרות כמו, ואחריהן הרשימה: מכוניות ואוטובוסים, ומול מחשבים ומסכי טלוויזיה.',
			answerNote: 'שאלת Where נענית במקום מהטקסט. מעתיקים את הרשימה, בלי such as.'
		},
		{
			screen: 3,
			hebrew:
				'אילו בעיות יכולות לקרות מישיבה של הרבה שעות? שתי תשובות מפסקה II. בשורה הזו כותבים את הראשונה.',
			asks: 'שתי בעיות',
			blockers: [['caused by', 'נגרמות מ-']],
			magnets: ['TWO', 'paragraph II', 'sitting for many hours'],
			magnetNote:
				'פסקה II פותחת ב-When we sit for many hours, כמעט כמו בשאלה. כל המשפטים בה הם בעיות.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'When we sit for many hours', kind: 'magnet' },
				{
					para: 'p2',
					text: 'we burn fewer calories, and we can easily put on weight',
					kind: 'evidence'
				},
				{ para: 'p2', text: 'cause pain in our backs and necks', kind: 'evidence' },
				{ para: 'p2', text: 'feel tired and weak', kind: 'evidence' }
			],
			findNote:
				'שלוש בעיות, וכל אחת נפתחת במילה משלה: As a result, also, In addition. המילים In addition מסמנות שעוד תשובה בדרך.',
			answerNote: 'הביטוי Give TWO אומר שתי תשובות, אחת בכל שורה. בשורה הזו כותבים אחת מהן.',
			answer: [
				'We burn fewer calories and can easily put on weight.',
				'Pain in our backs and necks.',
				'We feel tired and weak.'
			]
		},
		{
			screen: 4,
			hebrew: 'אותה שאלה, התשובה השנייה. היא חייבת להיות בעיה אחרת מזו שבשורה הראשונה.',
			asks: 'בעיה שנייה',
			magnets: ['TWO', 'paragraph II'],
			magnetNote: 'אותה פסקה II. לא מחפשים מההתחלה: ממשיכים מהבעיה הראשונה לזו שבאה אחריה.',
			para: 'p2',
			marks: [
				{
					para: 'p2',
					text: 'we burn fewer calories, and we can easily put on weight',
					kind: 'evidence'
				},
				{ para: 'p2', text: 'cause pain in our backs and necks', kind: 'evidence' },
				{ para: 'p2', text: 'In addition', kind: 'magnet' },
				{ para: 'p2', text: 'feel tired and weak', kind: 'evidence' }
			],
			findNote: 'בעיה שכבר כתבתם לא נספרת פעמיים. בוחרים אחת משתי האחרות.',
			answerNote:
				'רק בעיה שונה מהראשונה מקבלת נקודות. ושימו לב: fewer calories ו-put on weight הן אותה בעיה, מאותו משפט.',
			answer: [
				'We burn fewer calories and can easily put on weight.',
				'Pain in our backs and necks.',
				'We feel tired and weak.'
			]
		},
		{
			screen: 5,
			hebrew: 'מה עלול לקרות לאנשים שלא פעילים שנים רבות? השלימו: הם עלולים לפתח...',
			asks: 'תוצאה',
			blockers: [
				['active', 'פעילים'],
				['develop', 'לפתח']
			],
			magnets: ['not active for many years', 'develop'],
			magnetNote:
				'הביטוי not active for many years מופיע בסוף פסקה II כמעט בדיוק. והשלילה not היא חלק ממנו.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'not active for many years', kind: 'magnet' },
				{ para: 'p2', text: 'serious health problems, such as diabetes', kind: 'evidence' }
			],
			findNote: 'אחרי can develop באה התשובה: בעיות בריאות רציניות, כמו סוכרת.',
			answerNote: 'ממשיכים אחרי develop בלי לכתוב אותו שוב.'
		},
		{
			screen: 6,
			hebrew: 'מה לומדים מפסקה III? כלומר, על מה הפסקה כולה. תשובה אחת.',
			asks: 'רעיון מרכזי',
			magnets: ['paragraph III'],
			magnetNote: 'השאלה שולחת לפסקה III. קוראים קודם את המשפט הראשון שלה.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'Sitting too much can also affect the way we feel.', kind: 'evidence' }
			],
			findNote: 'המשפט הראשון אומר את הרעיון, ושאר הפסקה נותנת דוגמאות: משעמם, עצוב, בודד.',
			answerNote: 'פוסלים פרט קטן מתוך הפסקה שלא מתאר את כולה, ואת מה שלא כתוב.',
			options: [
				'פרט: משחקי מחשב הם דוגמה, ולא כתוב למה רוב הצעירים משחקים.',
				'פרט: מבוגרים ליד שולחן הם דוגמה, ולא כתוב למה הם חייבים לשבת.',
				'נכון. Sitting too much can also affect the way we feel.',
				'לא כתוב. המילה bored מופיעה, אבל לא איך עושים משחקים פחות משעממים.'
			]
		},
		{
			screen: 7,
			hebrew: 'למה בדידות ועצב יכולים לפגוע בקשרים עם אחרים? השלימו: כי...',
			asks: 'סיבה',
			blockers: [
				['relationships', 'קשרים, יחסים'],
				['negative effect', 'השפעה שלילית']
			],
			magnets: ['lonely and sad', 'negative effect on relationships'],
			magnetNote:
				'הביטוי negative effect on relationships מופיע במשפט האחרון של פסקה III, וממש לפניו lonely and sad.',
			para: 'p3',
			marks: [
				{
					para: 'p3',
					text: "people who feel lonely and sad often don't want to meet others",
					kind: 'evidence'
				},
				{ para: 'p3', text: 'negative effect on relationships', kind: 'magnet' }
			],
			findNote:
				"המשפט האחרון, This too, מצביע אחורה על המשפט שלפניו: אנשים בודדים ועצובים לא רוצים לפגוש אחרים. שימו לב ל-don't שסימנו.",
			answerNote:
				"בגזע כבר יש Because, אז לא כותבים אותו שוב. ממשיכים: they often don't want to meet others."
		},
		{
			screen: 8,
			hebrew: 'מה ד״ר שרה קולינס מסבירה? בוחרים בדיוק שתי תשובות.',
			asks: 'שני דברים',
			magnets: ['Dr. Sarah Collins', 'TWO'],
			magnetNote: 'השם שסימנו בסקירה שולח לפסקה IV. קוראים רק את מה שהיא אומרת, בתוך המירכאות.',
			para: 'p4',
			marks: [
				{
					para: 'p4',
					text: "That's because most people don't realize how harmful sitting is.",
					kind: 'evidence'
				},
				{ para: 'p4', text: 'Dr. Sarah Collins', kind: 'magnet' },
				{
					para: 'p4',
					text: 'schools and workplaces can also help by giving people short breaks to stand up and walk around',
					kind: 'evidence'
				}
			],
			findNote:
				'היא מסבירה למה אנשים ממשיכים לשבת: הם לא מבינים כמה זה מזיק. ומה יכול לעזור: הפסקות קצרות לקום ולהסתובב. החגורות הן רק דוגמה.',
			answerNote:
				'מסמנים V או X לכל אפשרות. המלכודת כאן: הרבה אפשרויות על חגורות בטיחות, אבל הן רק הדוגמה שלה, לא מה שהיא מסבירה.',
			options: [
				'מלכודת: ממשלות חוקקו חוק, אבל היא לא מסבירה איך מחוקקים.',
				'מלכודת: כתוב שחגורות מצילות חיים, אבל לא למה. הן רק דוגמה.',
				"נכון. That's because most people don't realize how harmful sitting is.",
				'לא כתוב מתי אנשים למדו על הסכנות של ישיבה.',
				'נכון. giving people short breaks to stand up and walk around.',
				'מלכודת: החוק מוזכר, אבל כדוגמה, לא כהסבר שלה.'
			]
		}
	]
};
