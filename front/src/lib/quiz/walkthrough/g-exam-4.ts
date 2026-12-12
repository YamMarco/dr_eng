import type { Walkthrough } from './types.ts';

// Guided solution of g-exam-4 "The Call That Nobody Answers" (reading part). Solved with .claude/skills/solve-reading-exam.
export const gExam4Walkthrough: Walkthrough = {
	quizId: 'g-exam-4',
	scan: [
		{
			title: 'קודם הכותרת',
			body: 'השיחה שאף אחד לא עונה לה. כבר יודעים: הטקסט על אנשים שלא עונים לטלפון.',
			focus: 'title',
			marks: []
		},
		{
			title: 'עכשיו הפסקה הראשונה',
			body: 'דניאל, בן 17, נלחץ כשמספר לא מוכר מתקשר אליו, ולא עונה. בסוף הפסקה מגיע המושג: telephobia, הפחד משיחות טלפון.',
			focus: 'p1',
			marks: [
				{ para: 'p1', text: 'His heart begins to race', kind: 'scan' },
				{
					para: 'p1',
					text: '"telephobia", the fear of making or receiving phone calls',
					kind: 'scan'
				}
			]
		},
		{
			title: 'מסמנים מספרים',
			body: 'גיל, שנה, גודל הסקר וחלקים ממנו: a quarter, more than half. פסקה II מלאה מספרים, ושאלה עליה תגיע לשם מהר.',
			focus: 'all',
			marks: [],
			spot: {
				kind: 'number',
				label: 'מספרים',
				words: ['seventeen-year-old', '2024', '2,000', 'a quarter', '18 to 34', 'more than half'],
				caseSensitive: true
			}
		},
		{
			title: 'מסמנים שמות',
			body: 'אדם, מקומות ומושגים: Daniel, Ramat Gan, Gen Z, COVID-19, Nottingham College ו-England. כל אחד מהם שולח לפסקה שלו.',
			focus: 'all',
			marks: [],
			spot: {
				kind: 'name',
				label: 'שמות',
				words: ['Daniel', 'Ramat Gan', 'Gen Z', 'COVID-19', 'Nottingham College', 'England'],
				caseSensitive: true
			}
		},
		{
			title: 'מסמנים שלילה',
			body: 'מילים כמו not, never, no, without ו-cannot הופכות משפט. שימו לב במיוחד ל-never answer ול-no such protection.',
			focus: 'all',
			marks: [],
			spot: {
				kind: 'negation',
				label: 'שלילה',
				words: ['not', 'never', 'no', 'without', 'cannot']
			}
		},
		{
			title: 'מסמנים מילות הגבלה',
			body: 'יש כאן פעמיים the most: the most natural thing, ו-The most obvious, ההסבר הכי ברור. ולעומתן most people ו-most experts בלי the, כלומר רוב.',
			focus: 'all',
			marks: [],
			spot: { kind: 'limiter', label: 'הגבלה', words: ['the most', 'the only', 'the main'] }
		},
		{
			title: 'מסמנים מילות ניגוד',
			body: 'המילה but פונה בפסקאות IV ו-V. גם Still בפסקה V הוא ניגוד, אבל בציטוט של דניאל still אומר עדיין, ולכן לא מסמנים אותו בכל מקום.',
			focus: 'all',
			marks: [],
			spot: { kind: 'contrast', label: 'ניגוד', words: ['but'] }
		},
		{
			title: 'הטקסט מוכן לשאלות',
			body: 'יש לנו את דניאל, את השם של הפחד, ומספרים ושמות שמחזיקים כל פסקה. את השאר קוראים רק כשהשאלה שולחת.',
			focus: 'all',
			marks: []
		}
	],
	questions: [
		{
			screen: 1,
			hebrew: 'מה דניאל עושה כשמספר לא מוכר מתקשר אליו? שני דברים.',
			asks: 'שתי פעולות',
			blockers: [['unknown', 'לא מוכר']],
			magnets: ['Daniel', 'unknown number', 'TWO'],
			magnetNote:
				'דניאל מסומן מהסקירה, בפסקה I. ומספר לא מוכר מופיע שם בפרפרזה: a number he does not recognize.',
			para: 'p1',
			marks: [
				{ para: 'p1', text: 'a number he does not recognize', kind: 'magnet' },
				{
					para: 'p1',
					text: 'he watches the phone until it finally stops ringing',
					kind: 'evidence'
				},
				{
					para: 'p1',
					text: 'he searches for the number online and sends a text',
					kind: 'evidence'
				}
			],
			findNote:
				'שלוש פעולות ברצף: מסתכל על הטלפון עד שהוא מפסיק לצלצל, מחפש את המספר ברשת, ושולח הודעה. הלב שדופק הוא הרגשה, לא פעולה.',
			answerNote:
				'השאלה שואלת מה הוא עושה, ולכן עונים בפעולות. שתיים שונות, וכל שתיים מהשלוש מתקבלות.',
			answer: [
				'(1) He watches the phone until it stops ringing. (2) He searches for the number online.'
			]
		},
		{
			screen: 2,
			hebrew: 'למה דניאל נלחץ כשמישהו מתקשר בלי אזהרה?',
			asks: 'סיבה',
			blockers: [
				['nervous', 'לחוץ'],
				['without warning', 'בלי אזהרה']
			],
			magnets: ['without warning'],
			magnetNote: 'הביטוי without warning מופיע בציטוט של דניאל בפסקה I, בדיוק כמו בשאלה.',
			para: 'p1',
			marks: [
				{ para: 'p1', text: 'If someone calls without warning', kind: 'magnet' },
				{ para: 'p1', text: 'I assume something terrible has happened', kind: 'evidence' }
			],
			findNote: 'דניאל עונה בעצמו, באותו ציטוט: הוא מניח שקרה משהו נורא. המילה assume אומרת מניח.',
			answerNote: 'עונים בגוף שלישי, he ולא I, גם כשהתשובה לקוחה מציטוט.'
		},
		{
			screen: 3,
			hebrew: 'למה הכותב מזכיר את הסקר הבריטי מ-2024?',
			asks: 'למה זה מוזכר',
			blockers: [['survey', 'סקר']],
			magnets: ['2024', 'British survey'],
			magnetNote: 'המספר 2024 כבר מסומן מהסקירה, בפסקה II.',
			para: 'p2',
			marks: [
				{
					para: 'p2',
					text: 'The numbers suggest that this fear is widespread among young people.',
					kind: 'evidence'
				},
				{ para: 'p2', text: 'In 2024, a British survey', kind: 'magnet' }
			],
			findNote:
				'המשפט שלפני הסקר אומר מה הוא בא להוכיח: הפחד נפוץ בקרב צעירים. המילה widespread אומרת נפוץ.',
			answerNote: 'שאלה על למה משהו מוזכר שואלת על התפקיד שלו. כאן הסקר הוא הוכחה למשפט שלפניו.'
		},
		{
			screen: 4,
			hebrew: 'השלימו: הרבה מבוגרים לא מבינים את ההתנהגות של הצעירים, כי בשבילם...',
			asks: 'סיבה',
			blockers: [['behavior', 'התנהגות']],
			magnets: ['older people', 'hard to understand'],
			magnetNote:
				'הביטוי older people find this hard to understand מופיע בסוף פסקה II, כמעט כמו בשאלה.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'Many older people find this hard to understand.', kind: 'magnet' },
				{
					para: 'p2',
					text: 'picking up the phone was once the most natural thing in the world',
					kind: 'evidence'
				}
			],
			findNote: 'המשפט הבא אומר את הסיבה: בשבילם, להרים טלפון היה פעם הדבר הכי טבעי בעולם.',
			answerNote: 'ממשיכים אחרי for them בלי לכתוב אותו שוב.',
			answer: ['picking up the phone was once the most natural thing in the world.']
		},
		{
			screen: 5,
			hebrew: 'אילו שני הסברים לטלפוביה מוזכרים בפסקה III? בוחרים בדיוק שתיים.',
			asks: 'שני הסברים',
			magnets: ['TWO', 'explanations', 'paragraph III'],
			magnetNote: 'פסקה III פותחת ב-Experts point to several explanations. כאן מתחילה הרשימה.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'several explanations', kind: 'magnet' },
				{ para: 'p3', text: 'The most obvious is experience.', kind: 'evidence' },
				{
					para: 'p3',
					text: 'you can think, write, delete and rewrite before you reply',
					kind: 'evidence'
				}
			],
			findNote:
				'ההסבר הראשון: ניסיון, הם כמעט לא התקשרו. השני: בהודעה יש שליטה, אפשר לחשוב ולמחוק לפני שעונים. יש גם שלישי, הקורונה, אבל הוא לא בין התשובות.',
			answerNote:
				'מסמנים V או X. ושימו לב לפרפרזה: experience = had little practice, ו-think, write, delete = plan what they want to say.'
		},
		{
			screen: 6,
			hebrew: 'למה מתייחסות המילים no such protection בפסקה III?',
			asks: 'הפניה',
			blockers: [['protection', 'הגנה']],
			magnets: ['no such protection'],
			magnetNote: 'מוצאים את הביטוי בפסקה III. המילה such מצביעה אחורה, על מה שתואר רגע לפני.',
			para: 'p3',
			marks: [
				{
					para: 'p3',
					text: 'you can think, write, delete and rewrite before you reply',
					kind: 'evidence'
				},
				{ para: 'p3', text: 'no such protection', kind: 'magnet' }
			],
			findNote:
				'המשפט שלפני: בהודעה אפשר לחשוב, לכתוב, למחוק ולכתוב מחדש. זו ההגנה, ובשיחת טלפון אין אותה.',
			answerNote:
				'עונים במה שהביטוי מחליף: האפשרות לחשוב ולתקן לפני שעונים. לא מספיק לכתוב texting.'
		},
		{
			screen: 7,
			hebrew: 'למה המכללה בנוטינגהאם החליטה להציע מפגשים לביטחון בשיחות טלפון?',
			asks: 'סיבה',
			blockers: [['confidence', 'ביטחון עצמי']],
			magnets: ['Nottingham College', 'phone confidence'],
			magnetNote: 'השם Nottingham College כבר מסומן מהסקירה, בפסקה IV.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'Nottingham College', kind: 'magnet' },
				{
					para: 'p4',
					text: 'many students were failing at an early stage of job applications, because employers often conduct the first interview by phone',
					kind: 'evidence'
				}
			],
			findNote:
				'יועצי הקריירה ראו שתלמידים נכשלים כבר בשלב הראשון של חיפוש עבודה, כי הראיון הראשון הוא לרוב בטלפון. ואז The college decided to take action.',
			answerNote:
				'בשאלת Why הסיבה כאן כוללת because בתוכה. כותבים את שני החלקים: נכשלים, כי הראיון בטלפון.'
		},
		{
			screen: 8,
			hebrew: 'השלימו: לפי מי שמגן על הודעות, הן טובות משיחות כי הן (i)... ו-(ii)...',
			asks: 'שני יתרונות',
			blockers: [
				['defend', 'מגנים על'],
				['efficient', 'יעיל']
			],
			magnets: ['defend texting', 'better than calling'],
			magnetNote: 'בפסקה V אין את המילה defend, אבל יש פרפרזה: Some argue that texting. זה המקום.',
			para: 'p5',
			marks: [
				{ para: 'p5', text: 'Some argue that texting', kind: 'magnet' },
				{
					para: 'p5',
					text: "more efficient and more respectful of other people's time",
					kind: 'evidence'
				}
			],
			findNote: 'שני יתרונות שמחוברים ב-and: יעיל יותר, ומכבד יותר את הזמן של אחרים.',
			answerNote: 'שני חלקים. אחרי it is כותבים רק את התיאור, בלי לחזור על it is.',
			answer: [
				"(i) more efficient (ii) more respectful of other people's time",
				'(i) more efficient (ii) the receiver can answer when it suits them'
			]
		},
		{
			screen: 9,
			hebrew: 'למה המשפט האחרון של דניאל מצחיק? ענו לפי פסקאות I ו-V.',
			asks: 'אירוניה',
			blockers: [['funny', 'מצחיק']],
			magnets: ['good news', 'paragraphs I and V'],
			magnetNote: 'הציטוט מופיע בסוף פסקה V. השאלה שולחת גם לפסקה I: מחפשים שם את ההפך.',
			para: 'p1,p5',
			marks: [
				{ para: 'p1', text: 'I assume something terrible has happened', kind: 'evidence' },
				{ para: 'p5', text: 'calling his grandmother every Friday', kind: 'evidence' },
				{ para: 'p5', text: 'But at least she always has good news.', kind: 'magnet' }
			],
			findNote:
				'בפסקה I שיחה לא צפויה = קרה משהו נורא. בפסקה V דניאל הוא זה שמתקשר, וסבתא שלו דווקא תמיד עם חדשות טובות. ההפך הגמור, וזה מצחיק.',
			answerNote: 'שאלה על שתי פסקאות צריכה פרט מכל אחת: איך הוא הרגיש קודם, ומה קורה עכשיו.'
		}
	]
};
