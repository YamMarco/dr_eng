import type { Walkthrough } from './types.ts';

// Guided solution of c-exam-3 "Unusual Friendships" (reading part). Solved with .claude/skills/solve-reading-exam.
export const cExam3Walkthrough: Walkthrough = {
	quizId: 'c-exam-3',
	scan: [
		{
			title: 'קודם הכותרת',
			body: 'חברויות מיוחדות בין חיות שונות. כבר יודעים: הטקסט על חיות שלא אמורות להיות חברות, ובכל זאת הן כן.',
			focus: 'title',
			marks: []
		},
		{
			title: 'עכשיו הפסקה הראשונה',
			body: 'בדרך כלל חיות מבלות עם בני המין שלהן. ואז But: לפעמים שתי חיות שונות מאוד נהיות חברות קרובות, וזה מפתיע אנשים.',
			focus: 'p1',
			marks: [
				{
					para: 'p1',
					text: 'But sometimes, two very different animals become close friends.',
					kind: 'scan'
				},
				{ para: 'p1', text: 'These unusual friendships surprise people', kind: 'scan' }
			]
		},
		{
			title: 'מסמנים מספרים',
			body: 'אין כאן שנים, אחוזים או כמויות גדולות. יש רק two, שתי חיות, וגם אותו מסמנים.',
			focus: 'all',
			marks: [],
			spot: { kind: 'number', label: 'מספרים', words: ['two'], caseSensitive: true }
		},
		{
			title: 'מסמנים שמות',
			body: 'מחפשים מילים עם אות גדולה באמצע משפט. כלב, אייל, אריה ועז הם לא שמות, אלא סוגי חיות. בטקסט הזה אין אף שם.',
			focus: 'all',
			marks: [],
			spot: { kind: 'name', label: 'שמות', words: [], caseSensitive: true }
		},
		{
			title: 'מסמנים שלילה',
			body: 'מילים כמו not ו-never הופכות את המשמעות. בפסקה II השלילה היא אפילו הסיפור כולו: האריה did not eat את העז.',
			focus: 'all',
			marks: [],
			spot: { kind: 'negation', label: 'שלילה', words: ['not', 'never'] }
		},
		{
			title: 'מסמנים מילות הגבלה',
			body: 'בפסקה I יש the most, אבל לפניו some of: כמה מהדוגמאות הכי מפורסמות, לא אחת. ושימו לב: Most animals בלי the פירושו רוב החיות, וזו לא מילת הגבלה.',
			focus: 'all',
			marks: [],
			spot: { kind: 'limiter', label: 'הגבלה', words: ['the most', 'the only', 'the main'] }
		},
		{
			title: 'מסמנים מילות ניגוד',
			body: 'במילים but ו-instead הטקסט פונה. בפסקה I: מה שרגיל, ואז But מה שמפתיע. בפסקה II: מה שציפו, ואז But ו-Instead מה שקרה באמת.',
			focus: 'all',
			marks: [],
			spot: { kind: 'contrast', label: 'ניגוד', words: ['but', 'instead'] }
		},
		{
			title: 'הטקסט מוכן לשאלות',
			body: 'יש לנו את הנושא, את הפנייה אחרי But, ואת השלילות שכדאי לזכור. את שאר הטקסט נקרא רק כשהשאלה תשלח אותנו אליו.',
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
			magnetNote: 'השאלה שולחת לפסקה I, ואותה כבר קראנו בסקירה. הולכים רק אליה.',
			para: 'p1',
			marks: [
				{
					para: 'p1',
					text: 'But sometimes, two very different animals become close friends.',
					kind: 'evidence'
				}
			],
			findNote:
				'הפסקה פותחת במה שרגיל, חיות עם בני המין שלהן. ואז But: לפעמים חיות שונות מאוד נהיות חברות קרובות. זה הרעיון.',
			answerNote:
				'אחרי But מגיעה הנקודה החשובה. פוסלים את מה שהוא רק הרקע שלפני But, ואת מה שלא כתוב.',
			options: [
				'זה הרקע שלפני But, וגם לא כתוב למה. הרעיון של הפסקה בא אחרי But.',
				'נכון. But sometimes, two very different animals become close friends.',
				'מלכודת: surprise כתוב, אבל אנשים מופתעים מהחברויות, לא מרוב החיות.',
				'המילה protect מופיעה רק כפרט ברקע, ולא כתוב איך. זה לא הרעיון של הפסקה.'
			]
		},
		{
			screen: 2,
			hebrew: 'לפי פסקה II, מה קרה בין האריה לעז? תשובה אחת.',
			asks: 'מה קרה',
			blockers: [['goat', 'עז']],
			magnets: ['paragraph II', 'lion', 'goat'],
			magnetNote: 'פסקה II. האריה והעז מגיעים בחצי השני שלה, אחרי Another famous example.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'a lion and a goat', kind: 'magnet' },
				{
					para: 'p2',
					text: 'But the lion did not eat the goat. Instead, the two animals became friends.',
					kind: 'evidence'
				}
			],
			findNote:
				'הסימונים מהסקירה עושים את העבודה: העז הובאה כאוכל, But האריה did not eat אותה, ו-Instead הם נהיו חברים.',
			answerNote: 'אפשרות אחת אומרת בדיוק את זה, בניסוח קצת אחר. שאר האפשרויות לא כתובות.',
			options: [
				'לא כתוב. הם לא נלחמו, הם נהיו חברים.',
				'לא כתוב. ההפך: העז הובאה כדי להיות אוכל.',
				'נכון. But the lion did not eat the goat. Instead, the two animals became friends.',
				'לא כתוב. הטקסט לא אומר שהם עזבו את גן החיות.'
			]
		},
		{
			screen: 3,
			hebrew: 'השלימו: הכלב והאייל התחילו לשחק יחד כל יום, ותוך זמן קצר הם... מה קרה בסוף?',
			asks: 'תוצאה',
			blockers: [
				['deer', 'אייל, צבי'],
				['soon', 'תוך זמן קצר']
			],
			magnets: ['began to play together every day'],
			magnetNote: 'המשפט בשאלה לקוח כמעט מילה במילה מפסקה II: began to play together every day.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'began to play together every day', kind: 'magnet' },
				{ para: 'p2', text: 'became best friends', kind: 'evidence' }
			],
			findNote: 'מיד אחרי and soon they באה התשובה: became best friends.',
			answerNote: 'ממשיכים את המשפט בפועל בזמן עבר, כמו began שבתחילתו: became.'
		},
		{
			screen: 4,
			hebrew: 'לפי פסקה III, למה חלק מהגורים מחפשים חברות אצל חיה אחרת? סיבה אחת.',
			asks: 'סיבה אחת',
			blockers: [['look for', 'מחפשים']],
			magnets: ['paragraph III', 'young animals', 'another animal'],
			magnetNote:
				'פסקה III. בשאלה young animals ו-another animal, ובטקסט כמעט אותו דבר: a young animal ו-another animal.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'a young animal', kind: 'magnet' },
				{ para: 'p3', text: 'loses its mother', kind: 'evidence' }
			],
			findNote:
				'הגור מאבד את אמא שלו, ולכן מחפש אהבה אצל חיה אחרת. שימו לב לפרפרזה: friendship בשאלה, love בטקסט.',
			answerNote: 'שאלת Why נענית ב-because, וסיבה אחת בלבד, כמו שביקשו.',
			answer: ['Because they lose their mother.']
		},
		{
			screen: 5,
			hebrew: 'לפי פסקה III, מה המדענים אומרים על חיות שמרגישות בודדות? תשובה אחת.',
			asks: 'פרט',
			blockers: [['lonely', 'בודדות']],
			magnets: ['paragraph III', 'scientists', 'lonely'],
			magnetNote: 'המילה lonely מופיעה בסוף פסקה III, במשפט שמתחיל ב-Scientists also say.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'many animals feel lonely', kind: 'magnet' },
				{
					para: 'p3',
					text: 'When they find a friend, even one that looks very different, they are happy to keep that friendship.',
					kind: 'evidence'
				}
			],
			findNote:
				'חיות מרגישות בודדות, כמו אנשים. וכשהן מוצאות חבר, גם אם הוא נראה אחרת, הן שמחות לשמור על החברות.',
			answerNote:
				'האפשרות הנכונה חוזרת על המשפט כמעט מילה במילה. השאר נשמעות אפשריות, אבל לא כתובות.',
			options: [
				'לא כתוב. אוכל ומחלה לא מוזכרים.',
				'לא כתוב. משפחות לא מוזכרות בפסקה.',
				'נכון. they are happy to keep that friendship.',
				'לא כתוב. ההפך: הן מחפשות חבר.'
			]
		},
		{
			screen: 6,
			hebrew: 'לפי פסקה III, איך חיות שגדלות יחד הופכות לחברות?',
			asks: 'דרך (איך)',
			blockers: [['grow up', 'גדלות']],
			magnets: ['paragraph III', 'grow up together'],
			magnetNote: 'הביטוי grow up together מופיע בפסקה III בדיוק כמו בשאלה.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'grow up together', kind: 'magnet' },
				{ para: 'p3', text: 'get used to each other', kind: 'evidence' }
			],
			findNote: 'חיות שגדלות יחד מתרגלות זו לזו (get used to each other). כך נוצרת החברות.',
			answerNote: 'התשובה היא החלק שבא אחרי and. כותבים אותה במשפט קצר, בלי לחזור על השאלה.',
			answer: ['They get used to each other.']
		},
		{
			screen: 7,
			hebrew: 'לפי פסקה IV, מה החברויות המיוחדות האלה מראות לנו?',
			asks: 'מסקנה',
			magnets: ['paragraph IV', 'show us'],
			magnetNote: 'הביטוי show us מופיע בפסקה IV, במשפט השני: They show us.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'They show us', kind: 'magnet' },
				{
					para: 'p4',
					text: 'being friends does not mean you have to be the same',
					kind: 'evidence'
				}
			],
			findNote:
				'שימו לב לשלילה שסימנו: does not mean. כלומר, כדי להיות חברים לא צריך להיות אותו דבר.',
			answerNote:
				'עונים במה שהן מראות, וזהירים עם השלילה: אם does not נופלת מהתשובה, היא אומרת את ההפך.',
			answer: [
				'That being friends does not mean you have to be the same.',
				'That animals can be close to others who look different and live in different ways.'
			]
		},
		{
			screen: 8,
			hebrew: 'לפי פסקה IV, מה עושים חלק ממקלטי החיות כדי לעזור לחיות בודדות?',
			asks: 'פעולה',
			blockers: [['shelters', 'מקלטים לבעלי חיים']],
			magnets: ['paragraph IV', 'animal shelters', 'lonely animals'],
			magnetNote: 'הביטוי animal shelters מופיע במשפט האחרון של פסקה IV.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'Some animal shelters', kind: 'magnet' },
				{ para: 'p4', text: 'put different kinds of animals together', kind: 'evidence' }
			],
			findNote: 'הם שמים יחד חיות מסוגים שונים, כדי שחיות בודדות ימצאו חבר.',
			answerNote: 'השאלה שואלת מה הם עושים. עונים בפעולה עצמה, ולא בסיבה שכבר כתובה בשאלה.',
			answer: ['They put different kinds of animals together.']
		},
		{
			screen: 9,
			hebrew: 'לפי פסקה IV, איך אנשים מרגישים כשהם רואים את החברויות האלה? תשובה אחת.',
			asks: 'רגש',
			magnets: ['paragraph IV', 'people', 'feel'],
			magnetNote:
				'המילים people ו-feel מופיעות יחד בפסקה IV: Many people who see these friendships say they feel.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'Many people who see these friendships', kind: 'magnet' },
				{ para: 'p4', text: 'they feel happy and full of hope', kind: 'evidence' }
			],
			findNote: 'הם מרגישים שמחים ומלאי תקווה. זה כתוב מילה במילה.',
			answerNote: 'רק אפשרות אחת מופיעה בטקסט. שאר הרגשות לא מוזכרים בכלל.',
			options: [
				'לא כתוב. ההפך: הם שמחים.',
				'מלכודת: surprise מופיע בפסקה I, לא כאן, ו-scared לא כתוב בכלל.',
				'נכון. happy and full of hope, מילה במילה.',
				'לא כתוב. הטקסט מציג את השוני כדבר טוב.'
			]
		}
	]
};
