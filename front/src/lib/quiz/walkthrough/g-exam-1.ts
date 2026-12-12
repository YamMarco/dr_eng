import type { Walkthrough } from './types';

// Guided solution of g-exam-1 "Missing Out" (reading part). Solved with .claude/skills/solve-reading-exam.
export const gExam1Walkthrough: Walkthrough = {
	quizId: 'g-exam-1',
	scan: [
		{
			title: 'קודם הכותרת',
			body: 'לפספס דברים - וליהנות מזה. עוד לפני שקראנו משפט אחד, ברור על מה הטקסט.',
			focus: 'title',
			marks: []
		},
		{
			title: 'עכשיו הפסקה הראשונה',
			body: 'מי ומה? מאיה, בת 17 מחיפה, גוללת בלילה תמונות ממסיבה שלא הלכה אליה. בסוף הפסקה מגיע המושג שכל הטקסט מסביר: FOMO.',
			focus: 'p1',
			marks: [
				{ para: 'p1', text: 'Maya, a seventeen-year-old from Haifa', kind: 'scan' },
				{ para: 'p1', text: 'FOMO, the "fear of missing out."', kind: 'scan' }
			]
		},
		{
			title: 'מסמנים מספרים',
			body: 'עוברים על כל הטקסט ומסמנים כל מספר: שעות, גילים, שנים, כמויות. כשמספר יופיע בשאלה, נדע מיד לאן ללכת.',
			focus: 'all',
			marks: [],
			spot: {
				kind: 'number',
				label: 'מספרים',
				words: ["eleven o'clock", 'seventeen-year-old', '2000s', 'dozens'],
				caseSensitive: true
			}
		},
		{
			title: 'מסמנים שמות',
			body: 'שם באנגלית מתחיל באות גדולה, גם באמצע משפט: אנשים, מקומות, וגם מושגים עם שם כמו FOMO ו-JOMO. שאלה עם שם שולחת אותנו ישר לפסקה שלו.',
			focus: 'all',
			marks: [],
			spot: {
				kind: 'name',
				label: 'שמות',
				words: ['Maya', 'Haifa', 'FOMO', 'JOMO'],
				caseSensitive: true
			}
		},
		{
			title: 'מסמנים שלילה',
			body: 'מילים כמו not ו-without הופכות את המשמעות של המשפט. מי שמפספס אותן עונה בדיוק הפוך.',
			focus: 'all',
			marks: [],
			spot: { kind: 'negation', label: 'שלילה', words: ['not', 'without'] }
		},
		{
			title: 'מסמנים מילות הגבלה',
			body: 'מילים כמו the most, the only ו-the main אומרות הכי, רק אחד. כשהן בשאלה, עונים בדבר אחד בלבד. בטקסט הזה אין אף אחת. ושימו לב: Most experts בלי the פירושו רוב המומחים, וזו לא מילת הגבלה.',
			focus: 'all',
			marks: [],
			spot: { kind: 'limiter', label: 'הגבלה', words: ['the most', 'the only', 'the main'] }
		},
		{
			title: 'מסמנים מילות ניגוד',
			body: 'במילים כמו but, however ו-instead הטקסט פונה. מה שבא אחריהן הוא בדרך כלל הנקודה החשובה.',
			focus: 'all',
			marks: [],
			spot: { kind: 'contrast', label: 'ניגוד', words: ['but', 'however', 'instead'] }
		},
		{
			title: 'הטקסט מוכן לשאלות',
			body: 'קראנו כותרת ופסקה ראשונה, וסימנו את מה שהשאלות אוהבות לשאול עליו. את שאר הטקסט נקרא רק כשהשאלה תשלח אותנו אליו.',
			focus: 'all',
			marks: []
		}
	],
	questions: [
		{
			screen: 1,
			hebrew: 'השלימו: עם כל תמונה מאיה מרגישה רע יותר, כי היא מאמינה ש... כלומר, מה מאיה חושבת?',
			asks: 'סיבה',
			blockers: [['believes', 'מאמינה, חושבת']],
			magnets: ['With every picture', 'Maya', 'believes'],
			magnetNote:
				'הביטוי With every picture לקוח מילה במילה מהטקסט, ומאיה כבר מסומנת מהסקירה. שניהם בפסקה I.',
			para: 'p1',
			marks: [
				{ para: 'p1', text: 'With every picture', kind: 'magnet' },
				{
					para: 'p1',
					text: 'Her friends seem to be having the time of their lives',
					kind: 'evidence'
				},
				{ para: 'p1', text: 'she is convinced she has made a terrible mistake', kind: 'evidence' }
			],
			findNote:
				'המשפט עם מילת המפתח אומר רק שהיא מרגישה רע. הסיבה במשפט שאחריו: convinced = בטוחה, כמעט believes.',
			answerNote:
				'ממשיכים את הגזע ולא פותחים משפט חדש: אחרי believes that באים her friends או she, לא I.'
		},
		{
			screen: 2,
			hebrew: 'לפי פסקה II, מה ההבדל העיקרי בין FOMO פעם ל-FOMO היום? תשובה אחת.',
			asks: 'השוואה',
			magnets: ['paragraph II', 'in the past', 'today'],
			magnetNote:
				'השאלה שולחת לפסקה II. בתוכה מחפשים את In the past ואת Today, שני הצדדים של ההשוואה.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'What has changed is the scale.', kind: 'evidence' },
				{ para: 'p2', text: 'In the past', kind: 'magnet' },
				{ para: 'p2', text: 'Today, you can watch it happen in real time', kind: 'evidence' }
			],
			findNote:
				'המילים What has changed אומרות מה השתנה. ומיד אחריהן הפירוט: פעם שמעו על המסיבה למחרת, היום רואים אותה בזמן אמת.',
			answerNote: 'פוסלים קודם כל תשובה שלא כתובה בטקסט, גם אם היא נשמעת הגיונית.'
		},
		{
			screen: 3,
			hebrew: 'למה בני נוער מושפעים מ-FOMO במיוחד? מחפשים סיבה אחת.',
			asks: 'סיבה',
			blockers: [['affected', 'מושפעים']],
			magnets: ['teenagers', 'especially affected'],
			magnetNote:
				'המילה teenagers פותחת את פסקה III. שימו לב לפרפרזה: especially affected בשאלה = particularly vulnerable בטקסט.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'teenagers', kind: 'magnet' },
				{
					para: 'p3',
					text: 'During adolescence, the need to belong to a group is especially strong, and being left out can feel like a genuine threat.',
					kind: 'evidence'
				}
			],
			findNote:
				'אין כאן because. הסיבה מגיעה במשפט הבא: בגיל ההתבגרות הצורך להשתייך לקבוצה חזק במיוחד, ולהישאר בחוץ מרגיש כמו איום אמיתי.',
			answerNote: 'שאלת Why נענית ב-because. רעיון אחד מהטקסט, בלי לחזור על השאלה.'
		},
		{
			screen: 4,
			hebrew: 'אילו שתי תוצאות של FOMO מוזכרות בפסקה III? בוחרים בדיוק שתיים.',
			asks: 'שתי תוצאות',
			blockers: [['effects', 'תוצאות, השפעות']],
			magnets: ['TWO', 'effects', 'paragraph III'],
			magnetNote:
				'השאלה שולחת לפסקה III. תוצאות = מה FOMO עושה לבני נוער, ולכן מחפשים את המשפט על בני נוער עם הרבה FOMO.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'Teens who report high levels of FOMO', kind: 'magnet' },
				{
					para: 'p3',
					text: 'check their phones more often, sleep less and find it harder to concentrate in class',
					kind: 'evidence'
				}
			],
			findNote: 'רשימה אחת, שלושה פריטים. שניים מהם מחכים בין התשובות.',
			answerNote:
				'מסמנים V או X לכל אפשרות מול הרשימה. מה שלא כתוב בה מקבל X, גם אם זה קורה בחיים. נשארות בדיוק שתיים.'
		},
		{
			screen: 5,
			hebrew: 'מה אירוני אצל בני נוער שהולכים לאירועים רק כדי לא להרגיש FOMO? מחפשים את הסתירה.',
			asks: 'אירוניה',
			blockers: [
				['ironic', 'אירוני: קורה ההפך ממה שרצו'],
				['avoid', 'להימנע מ-']
			],
			magnets: ['ironic', 'go to events'],
			magnetNote:
				'המילה ironic בשאלה מופיעה כמעט כמו שהיא בטקסט: Ironically, בסוף פסקה III, ממש אחרי attending events.',
			para: 'p3',
			marks: [
				{
					para: 'p3',
					text: 'attending events they do not enjoy, simply to avoid feeling excluded',
					kind: 'evidence'
				},
				{ para: 'p3', text: 'Ironically', kind: 'magnet' },
				{
					para: 'p3',
					text: 'many of them spend much of the evening on their phones, checking what is happening elsewhere',
					kind: 'evidence'
				}
			],
			findNote:
				'הם הולכים כדי לא להרגיש בחוץ, אבל מבלים את הערב בטלפון ובודקים מה קורה במקום אחר. כלומר, עדיין מפספסים, הפעם את מה שקורה מולם.',
			answerNote:
				'באירוניה יש שני צדדים: מה רצו, ומה קרה בפועל. כותבים את שניהם, אחרת לא רואים מה אירוני.'
		},
		{
			screen: 6,
			hebrew: 'אילו שני דברים מתארים את JOMO לפי פסקה IV? בוחרים בדיוק שתיים.',
			asks: 'שני תיאורים',
			magnets: ['TWO', 'JOMO', 'paragraph IV'],
			magnetNote: 'המושג JOMO כבר מסומן מהסקירה, ופסקה IV פותחת בו.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'JOMO', kind: 'magnet' },
				{
					para: 'p4',
					text: 'JOMO is not about avoiding friends or rejecting fun.',
					kind: 'evidence'
				},
				{ para: 'p4', text: 'Rather, it is about making conscious choices.', kind: 'evidence' },
				{ para: 'p4', text: 'feel satisfied rather than guilty', kind: 'evidence' }
			],
			findNote:
				'השלילה עושה חצי מהעבודה: is not about avoiding friends or rejecting fun מפילה שתי אפשרויות. מה כן? המשפט שמתחיל ב-Rather, ומי שנשאר בבית מרגיש satisfied rather than guilty.',
			answerNote: 'מסמנים V או X לכל אפשרות. שתיים נופלות על השלילה, ואחת כי היא בכלל לא כתובה.'
		},
		{
			screen: 7,
			hebrew: 'למה מתייחסות המילים this approach בפסקה IV? כלומר, על איזו גישה מדובר?',
			asks: 'הפניה',
			blockers: [
				['refer to', 'מתייחסות ל-'],
				['approach', 'גישה, דרך']
			],
			magnets: ['this approach', 'paragraph IV'],
			magnetNote: 'מילת המפתח היא הביטוי עצמו. מוצאים אותו בפסקה IV, ואז קוראים לפניו.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'enjoy what they are actually doing', kind: 'evidence' },
				{ para: 'p4', text: 'Rather, it is about making conscious choices.', kind: 'evidence' },
				{ para: 'p4', text: 'this approach', kind: 'magnet' }
			],
			findNote:
				'המילה this מצביעה על מה שתואר קודם. חוזרים כמה משפטים אחורה: לבחור בכוונה איך לבלות, וליהנות ממה שעושים.',
			answerNote: 'עונים במה שהביטוי מחליף. השם JOMO לבד לא מספיק: הוא לא מסביר מה הגישה.'
		},
		{
			screen: 8,
			hebrew:
				'השלימו לפי פסקה V: לפי היועצת, להישאר בבית זה בריא כאשר (i)... אבל פחות בריא כאשר (ii)... שני חלקים.',
			asks: 'שני תנאים',
			blockers: [['counselor', 'יועץ, יועצת']],
			magnets: ['school counselor', 'healthy', 'less healthy'],
			magnetNote:
				'היועצת מופיעה בפסקה V, וממש לידה הציטוט עם healthy ו-less healthy, אותן מילים כמו בשאלה.',
			para: 'p5',
			marks: [
				{ para: 'p5', text: 'healthy when it is a real choice', kind: 'evidence' },
				{ para: 'p5', text: 'school counselor', kind: 'magnet' },
				{
					para: 'p5',
					text: 'It is less healthy when it hides a fear of rejection.',
					kind: 'evidence'
				}
			],
			findNote:
				'הציטוט עונה מילה במילה: when it is a real choice, ו-when it hides a fear of rejection.',
			answerNote:
				'שני חלקים, ארבע נקודות כל אחד. ממשיכים אחרי when בלי לכתוב אותו שוב: it is a real choice.'
		},
		{
			screen: 9,
			hebrew: 'איך ההתנהגות של מאיה השתנתה בין פסקה I לפסקה V? דוגמה אחת מכל פסקה.',
			asks: 'לפני ואחרי',
			blockers: [['behavior', 'התנהגות']],
			magnets: ['Maya', 'paragraph I', 'paragraph V'],
			magnetNote: 'מאיה מסומנת מהסקירה: בפסקה I, ושוב בסוף פסקה V. שם שתי הדוגמאות.',
			para: 'p1,p5',
			marks: [
				{
					para: 'p1',
					text: 'she is scrolling through photos of a party she decided not to attend',
					kind: 'evidence'
				},
				{ para: 'p5', text: 'As for Maya', kind: 'magnet' },
				{
					para: 'p5',
					text: 'she has started leaving her phone in the kitchen at night',
					kind: 'evidence'
				},
				{ para: 'p5', text: "But I've stopped missing sleep.", kind: 'evidence' }
			],
			findNote:
				'בפסקה I היא גוללת בלילה תמונות במקום לישון. בפסקה V היא משאירה את הטלפון במטבח בלילה, ואומרת שהפסיקה לפספס שינה.',
			answerNote:
				'דוגמה אחת מכל פסקה, וכותבים ליד כל אחת מאיזו פסקה היא. דוגמה מפסקה אחת בלבד שווה חצי.',
			answer: [
				'Paragraph I: she stayed up late at night scrolling through photos of a party she missed. Paragraph V: she leaves her phone in the kitchen at night, so she sleeps better.'
			]
		}
	]
};
