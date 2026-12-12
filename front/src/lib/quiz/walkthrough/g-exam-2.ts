import type { Walkthrough } from './types.ts';

// Guided solution of g-exam-2 "Is Your Phone Listening to You?" (reading part). Solved with .claude/skills/solve-reading-exam.
export const gExam2Walkthrough: Walkthrough = {
	quizId: 'g-exam-2',
	scan: [
		{
			title: 'קודם הכותרת',
			body: 'האם הטלפון שלכם מקשיב לכם? הכותרת היא שאלה, והטקסט כנראה יענה עליה.',
			focus: 'title',
			marks: []
		},
		{
			title: 'עכשיו הפסקה הראשונה',
			body: 'נועה דיברה על נעלי ריצה, ושעה אחר כך ראתה פרסומת עליהן. היא בטוחה שהטלפון מקשיב, והרבה משתמשים חושדים כמוה.',
			focus: 'p1',
			marks: [
				{ para: 'p1', text: '"My phone must be listening to me,"', kind: 'scan' },
				{
					para: 'p1',
					text: 'a large number of smartphone users share the same suspicion',
					kind: 'scan'
				}
			]
		},
		{
			title: 'מסמנים מספרים',
			body: 'כאן יש הרבה: שעה, שנים, כמות אפליקציות ומאות פרסומות. שאלה עם 2018 או 2024 תשלח אותנו ישר לפסקה הנכונה.',
			focus: 'all',
			marks: [],
			spot: {
				kind: 'number',
				label: 'מספרים',
				words: ['an hour later', '2018', '17,000', 'hundreds', '2024'],
				caseSensitive: true
			}
		},
		{
			title: 'מסמנים שמות',
			body: 'אדם, אפליקציה, אוניברסיטה ועיר: Noa, Instagram, Northeastern University, Boston. כל אחד מהם שייך לפסקה שלו.',
			focus: 'all',
			marks: [],
			spot: {
				kind: 'name',
				label: 'שמות',
				words: ['Noa', 'Instagram', 'Northeastern University', 'Boston'],
				caseSensitive: true
			}
		},
		{
			title: 'מסמנים שלילה',
			body: 'מילים כמו not, no, never, without ו-None הופכות משפט. כאן הן כל הסיפור: אין ראיות, הטלפון לא מקשיב.',
			focus: 'all',
			marks: [],
			spot: {
				kind: 'negation',
				label: 'שלילה',
				words: ['not', 'no', 'never', 'without', 'none']
			}
		},
		{
			title: 'מסמנים מילות הגבלה',
			body: 'בפסקה I יש the most, אבל לפניו one of: אחת מהתיאוריות הכי פופולריות, לא היחידה.',
			focus: 'all',
			marks: [],
			spot: { kind: 'limiter', label: 'הגבלה', words: ['the most', 'the only', 'the main'] }
		},
		{
			title: 'מסמנים מילות ניגוד',
			body: 'במילים yet, however ו-but הטקסט פונה. בפסקה I: לא חיפשה, Yet הפרסומת הגיעה. בפסקה II: אין ראיות, However גילו משהו אחר.',
			focus: 'all',
			marks: [],
			spot: { kind: 'contrast', label: 'ניגוד', words: ['yet', 'however', 'but'] }
		},
		{
			title: 'הטקסט מוכן לשאלות',
			body: 'יש לנו את השאלה של הכותרת, את השנים והשמות שמחזיקים כל פסקה, ואת הפניות. את השאר קוראים רק כשהשאלה שולחת.',
			focus: 'all',
			marks: []
		}
	],
	questions: [
		{
			screen: 1,
			hebrew: 'למה נועה הופתעה מהפרסומת? שתי סיבות.',
			asks: 'שתי סיבות',
			blockers: [['advertisement', 'פרסומת']],
			magnets: ['Noa', 'advertisement', 'TWO'],
			magnetNote: 'נועה מסומנת מהסקירה, והמילה advertisement מופיעה בפסקה I.',
			para: 'p1',
			marks: [
				{ para: 'p1', text: 'She had never searched for them online', kind: 'evidence' },
				{ para: 'p1', text: 'she did not even own a pair', kind: 'evidence' },
				{ para: 'p1', text: 'Yet an hour later', kind: 'evidence' },
				{ para: 'p1', text: 'advertisement', kind: 'magnet' }
			],
			findNote:
				'שלוש עובדות לפני הפרסומת: היא אף פעם לא חיפשה נעליים, אין לה זוג, ו-Yet שעה אחרי השיחה הפרסומת חיכתה לה. מספיקות שתיים.',
			answerNote:
				'שתי סיבות, כל אחת ברעיון אחר. ושימו לב לשלילה: never ו-not הן כל העניין, בלעדיהן התשובה הפוכה.',
			answer: [
				'(i) She had never searched for running shoes online. (ii) The ad appeared only an hour after she talked about them.',
				'(i) She did not even own a pair of running shoes. (ii) The ad appeared only an hour after she talked about them.'
			]
		},
		{
			screen: 2,
			hebrew: 'בשביל מה הכותב מזכיר סקרים בפסקה I? מה הם באים להראות?',
			asks: 'למה זה מוזכר',
			blockers: [
				['surveys', 'סקרים'],
				['in order to', 'כדי']
			],
			magnets: ['surveys', 'paragraph I'],
			magnetNote: 'המילה Surveys מופיעה בסוף פסקה I, מיד אחרי הסיפור של נועה.',
			para: 'p1',
			marks: [
				{ para: 'p1', text: 'Noa is far from alone.', kind: 'evidence' },
				{ para: 'p1', text: 'Surveys show', kind: 'magnet' },
				{
					para: 'p1',
					text: 'a large number of smartphone users share the same suspicion',
					kind: 'evidence'
				}
			],
			findNote:
				'רגע לפני הסקרים כתוב Noa is far from alone: נועה ממש לא לבד. הסקרים באים להוכיח את זה, הרבה משתמשים חושדים כמוה.',
			answerNote:
				'שאלה על למה משהו מוזכר שואלת על התפקיד שלו: דוגמה, הוכחה או ביקורת. כאן זו הוכחה שנועה לא לבד.'
		},
		{
			screen: 3,
			hebrew:
				'השלימו לפי פסקה II: החוקרים לא מצאו הוכחה ש-(i)... אבל גילו שחלק מהאפליקציות (ii)... שני חלקים.',
			asks: 'שני ממצאים',
			blockers: [
				['evidence', 'הוכחה, ראיה'],
				['discovered', 'גילו']
			],
			magnets: ['no evidence', 'However', 'discovered'],
			magnetNote: 'הביטויים no evidence ו-However מהשאלה מופיעים בפסקה II כמעט באותו סדר.',
			para: 'p2',
			marks: [
				{
					para: 'p2',
					text: 'whether any of them were secretly recording conversations',
					kind: 'evidence'
				},
				{ para: 'p2', text: 'no evidence', kind: 'magnet' },
				{
					para: 'p2',
					text: "some apps were recording users' screens and sending the images to other companies",
					kind: 'evidence'
				}
			],
			findNote:
				'המשפט They found no evidence of this מצביע אחורה, על מה שבדקו: האם אפליקציות מקליטות שיחות בסתר. ואחרי However מגיע הגילוי: אפליקציות שהקליטו את המסך ושלחו תמונות לחברות אחרות.',
			answerNote:
				'ממשיכים כל גזע בלי לחזור עליו, ובזמן שמתאים לו: (i) apps were secretly recording..., (ii) recorded users’ screens...'
		},
		{
			screen: 4,
			hebrew: 'למה הכותב אומר שההסבר האמיתי מטריד יותר?',
			asks: 'סיבה',
			blockers: [['disturbing', 'מטריד']],
			magnets: ['more disturbing'],
			magnetNote: 'הביטוי more disturbing מופיע בתחילת פסקה III.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'more disturbing', kind: 'magnet' },
				{
					para: 'p3',
					text: 'Our phones do not need to hear us because they already know a great deal about us.',
					kind: 'evidence'
				},
				{
					para: 'p3',
					text: 'Every search, "like", purchase and location is collected and analyzed.',
					kind: 'evidence'
				}
			],
			findNote:
				'מיד אחרי more disturbing בא ההסבר: הטלפון לא צריך לשמוע אותנו, כי הוא כבר יודע עלינו הרבה. וזה מטריד יותר מהקשבה.',
			answerNote: 'שאלת Why נענית ב-because. הנקודה היא הניגוד: הטלפון לא מקשיב, אבל כבר יודע.'
		},
		{
			screen: 5,
			hebrew: 'השלימו לפי הדוגמה בפסקה III: נועה אולי ראתה את הפרסומת כי החברה שלה... ושתיהן...',
			asks: 'שני תנאים',
			magnets: ['Noa', 'her friend'],
			magnetNote: 'נועה מסומנת מהסקירה, והיא חוזרת בסוף פסקה III: Noa’s friend.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: "If Noa's friend", kind: 'magnet' },
				{ para: 'p3', text: 'had recently searched for running shoes', kind: 'evidence' },
				{
					para: 'p3',
					text: 'were sitting in the same café, connected to the same Wi-Fi network',
					kind: 'evidence'
				}
			],
			findNote:
				'המשפט מתחיל ב-If ונותן שני תנאים: החברה חיפשה נעליים לא מזמן, ושתיהן ישבו באותו בית קפה, על אותה רשת.',
			answerNote:
				'שני חלקים. ממשיכים כל חלק בפועל שמתאים לגזע: her friend had searched, the two of them were.',
			answer: [
				'(i) had recently searched for running shoes (ii) were sitting in the same café',
				'(i) had recently searched for running shoes (ii) were connected to the same Wi-Fi network'
			]
		},
		{
			screen: 6,
			hebrew:
				'השלימו לפי פסקה IV: אנחנו שוכחים כמעט את כל הפרסומות שאנחנו רואים, אבל זוכרים פרסומת כאשר...',
			asks: 'תנאי',
			magnets: ['forget almost all', 'remember'],
			magnetNote: 'הביטוי forget almost all מופיע בפסקה IV, וממש אחריו But שסימנו.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'forget almost all of them', kind: 'magnet' },
				{
					para: 'p4',
					text: 'when an ad happens to match a recent conversation',
					kind: 'evidence'
				}
			],
			findNote:
				'מילת הניגוד שסימנו עושה את ההבדל: שוכחים כמעט הכול, But זוכרים פרסומת כשהיא מתאימה לשיחה שהייתה לא מזמן.',
			answerNote: 'ממשיכים אחרי when בלי לכתוב אותו שוב.',
			answer: ['it happens to match a recent conversation, so it stands out.']
		},
		{
			screen: 7,
			hebrew: 'למה מתייחסות המילים hits ו-misses בפסקה IV?',
			asks: 'הפניה',
			blockers: [
				['hits', 'פגיעות, הצלחות'],
				['misses', 'החטאות']
			],
			magnets: ['"hits"', '"misses"'],
			magnetNote: 'שתי המילים מופיעות במירכאות בסוף פסקה IV. כמו בכל הפניה, קוראים את מה שלפניהן.',
			para: 'p4',
			marks: [
				{
					para: 'p4',
					text: 'when an ad happens to match a recent conversation, it stands out, and we remember it',
					kind: 'evidence'
				},
				{ para: 'p4', text: '"hits"', kind: 'magnet' },
				{ para: 'p4', text: '"misses,"', kind: 'magnet' }
			],
			findNote:
				'לפני המילים: פרסומת שמתאימה לשיחה נזכרת, ואת כל השאר שוכחים. כלומר hits הן הפרסומות שהתאימו, ו-misses הן כל השאר.',
			answerNote: 'פוסלים את מה שלקוח מנושא אחר בטקסט: אפליקציות שמקשיבות שייכות לפסקה II, לא לכאן.'
		},
		{
			screen: 8,
			hebrew: 'לפי הכותב, מה הראה המקרה של 2024?',
			asks: 'מסקנה',
			blockers: [['incident', 'מקרה, אירוע']],
			magnets: ['2024', 'incident'],
			magnetNote: 'המספר 2024 מסומן מהסקירה, בפסקה V, וגם המילה incident מופיעה שם.',
			para: 'p5',
			marks: [
				{ para: 'p5', text: 'the incident showed', kind: 'magnet' },
				{ para: 'p5', text: 'how valuable personal data has become', kind: 'evidence' }
			],
			findNote:
				'המשפט עונה בעצמו: the incident showed, ואחריו מה הוא הראה. מידע אישי נהיה שווה הרבה.',
			answerNote: 'עונים במה שהמקרה הראה, לא במה שקרה בו. מה שהחברה טענה הוא הסיפור, לא המסקנה.'
		},
		{
			screen: 9,
			hebrew: 'מה המטרה העיקרית של המאמר? תשובה אחת.',
			asks: 'מטרת הטקסט',
			blockers: [['purpose', 'מטרה']],
			magnets: ['main purpose'],
			magnetNote:
				'שאלה על הטקסט כולו, ולכן עונים עליה בסוף. אין מילת מפתח אחת: בודקים מה הטקסט עושה מתחילתו ועד סופו.',
			para: 'p3,p5',
			marks: [
				{ para: 'p3', text: 'why do ads seem so accurate?', kind: 'evidence' },
				{
					para: 'p5',
					text: 'Experts recommend checking which apps have permission to use the microphone, camera and location',
					kind: 'evidence'
				}
			],
			findNote:
				'פסקאות III ו-IV מסבירות למה פרסומות נראות מדויקות, ופסקה V ממליצה איך לשמור על פרטיות. מטרה טובה מכסה את שני החלקים.',
			answerNote:
				'בשאלה על כל הטקסט בודקים: האפשרות מתאימה גם להתחלה וגם לסוף? אפשרות שנכונה רק לפסקה אחת, או שהטקסט סותר, נופלת.'
		}
	]
};
