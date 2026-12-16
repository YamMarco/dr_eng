import type { Walkthrough } from './types';
import { eOpening } from './method.ts';

// Guided solution of e-exam-1 "Can AI Make Students Smarter?". Module E method: content/e/e-1.ts.
export const eExam1Walkthrough: Walkthrough = {
	quizId: 'e-exam-1',
	method: 'e',
	scan: eOpening(
		'האם בינה מלאכותית יכולה להפוך תלמידים לחכמים יותר? הכתבה תדבר על צ׳אטבוטים ולמידה, וכנראה על היתרונות והבעיות שלהם.'
	),
	questions: [
		{
			screen: 1,
			hebrew: 'מה מספרים לנו בפסקה I? מחפשים את הנושא של כל הפסקה, לא פרט אחד ממנה.',
			asks: 'שאלת נושא',
			magnets: ['paragraph I'],
			magnetNote:
				'בשאלת נושא אין מילת מפתח: המילים של כמה אפשרויות מופיעות באותה פסקה. קוראים את כל פסקה I. היא קצרה, כאן כן קוראים.',
			para: 'p1',
			marks: [
				{
					para: 'p1',
					text: 'For many teenagers, asking a chatbot for help with homework is becoming as normal as opening a textbook.',
					kind: 'evidence'
				},
				{ para: 'p1', text: 'teachers are asking an important question', kind: 'evidence' }
			],
			findNote:
				'נותנים לפסקה שם ב-3-4 מילים: "צ׳אטבוט לשיעורי בית, ושאלה". בהתחלה איך תלמידים משתמשים בצ׳אטבוט, ובסוף השאלה של המורים: האם תשובה מהירה היא למידה?',
			answerNote:
				'בודקים כל אפשרות מול השם ומול 3 המלכודות: פרט נכון, נושא של פסקה אחרת, מילת שאלה לא נכונה.'
		},
		{
			screen: 2,
			hebrew: 'לפי פסקה II, איך כלי AI עוזרים לתלמידים ללמוד? תשובה אחת, והיא ממשיכה את By.',
			asks: 'דרך · Give ONE',
			magnets: ['paragraph II', 'help students learn', 'Give ONE answer'],
			magnetNote:
				'השאלה נותנת את המקום: פסקה II. How = מחפשים דרך, פעולה. Give ONE = יש כמה דרכים, וכותבים אחת.',
			para: 'p2',
			marks: [
				{ para: 'p2', text: 'One advantage of AI tools', kind: 'magnet' },
				{
					para: 'p2',
					text: 'students can receive explanations whenever they need them',
					kind: 'evidence'
				},
				{ para: 'p2', text: 'they can ask the chatbot to try a different one', kind: 'evidence' },
				{
					para: 'p2',
					text: 'use AI to create practice questions and then check what they have learned',
					kind: 'evidence'
				}
			],
			findNote:
				'One advantage פותח את הרשימה. שלוש דרכים: הסבר בכל זמן, הסבר אחר כשהראשון מבלבל, ושאלות תרגול.',
			answerNote:
				'בוחרים אחת. אחרי By בא פועל + ing: ask ← asking, get ← getting, create ← creating. ההתחלה וההמשך = משפט אחד.',
			answer: [
				'asking the chatbot for a different explanation',
				'getting explanations whenever they need them',
				'creating practice questions and checking what they have learned'
			]
		},
		{
			screen: 3,
			hebrew: 'מה אפשר להבין על חלק מהתלמידים משורות 13-16?',
			asks: 'מסקנה משורות',
			magnets: ['lines 13-16'],
			magnetNote:
				'שאלת שורות: מחפשים רק בשורות 13-16. בבחינה סופרים מהמספרים בשוליים (5, 10, 15): אלה אמצע פסקה II.',
			para: 'p2',
			marks: [
				{
					para: 'p2',
					text: 'This may be especially useful for students who feel uncomfortable asking questions in front of their classmates.',
					kind: 'evidence'
				}
			],
			findNote: 'uncomfortable = לא נוח להם. כלומר: הם לא אוהבים לשאול שאלות מול הכיתה.',
			answerNote:
				'What can we understand: התשובה לא מצוטטת, מחפשים את אותו רעיון במילים אחרות. פוסלים מילים מוחלטות כמו never.'
		},
		{
			screen: 4,
			hebrew: 'מה עלול לקרות אם תלמידים נותנים ל-AI לעשות את כל העבודה? ממשיכים את They might.',
			asks: 'תוצאה',
			magnets: ['do all their work'],
			magnetNote:
				'What might happen = מחפשים תוצאה. מילות התוכן do all their work מופיעות בטקסט במילים אחרות: complete all their work, בפסקה III.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'complete all their work', kind: 'magnet' },
				{
					para: 'p3',
					text: 'They may hand in a well-written answer without understanding it.',
					kind: 'evidence'
				}
			],
			findNote:
				'קוראים את המשפט שאחרי מילת המפתח: מגישים תשובה כתובה היטב בלי להבין אותה. may בטקסט = might בשאלה.',
			answerNote: 'אחרי might בא פועל בסיס: hand in, לא handing. לא כותבים שוב They.'
		},
		{
			screen: 5,
			hebrew:
				'לפי שורות 22-26, למה המורים ממליצים להשוות מידע למקורות מהימנים? ממשיכים את Because chatbots.',
			asks: 'סיבה',
			blockers: [
				['advise', 'ממליצים'],
				['reliable', 'מהימן (ב-Glossary)']
			],
			magnets: ['lines 22-26', 'compare information with reliable sources'],
			magnetNote:
				'שאלת שורות + Why: מחפשים סיבה, רק בשורות 22-26, סוף פסקה III. מילת התוכן compare מופיעה שם.',
			para: 'p3',
			marks: [
				{ para: 'p3', text: 'teachers advise students to compare', kind: 'magnet' },
				{
					para: 'p3',
					text: 'chatbots sometimes provide information that sounds correct but is actually wrong',
					kind: 'evidence'
				}
			],
			findNote:
				'For this reason = "בגלל זה". הסיבה כתובה לפני הביטוי: צ׳אטבוטים נותנים לפעמים מידע שנשמע נכון אבל שגוי.',
			answerNote:
				'ההתחלה כבר אומרת chatbots, אז ממשיכים בפועל: sometimes give wrong information. הפרט על תלמידים שלא מבינים את התשובה (שורות 19-21) נמצא מחוץ לשורות, ולכן הוא מלכודת.'
		},
		{
			screen: 6,
			hebrew: 'בפעילות בכיתה, מה התלמידים עושים לפני שהם שואלים את הצ׳אטבוט? ממשיכים את They.',
			asks: 'פעולה וסדר',
			magnets: ['classroom activity', 'before they ask the chatbot'],
			magnetNote: 'מילות התוכן classroom activity מובילות לפסקה IV. before = מחפשים מה קורה קודם.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'In one classroom activity', kind: 'magnet' },
				{ para: 'p4', text: 'students first solve a problem by themselves', kind: 'evidence' }
			],
			findNote: 'first ו-then מראים את הסדר: קודם פותרים לבד, ואז שואלים את הצ׳אטבוט.',
			answerNote: 'אחרי They בא פועל: solve. לא כותבים שוב They.'
		},
		{
			screen: 7,
			hebrew: 'בשורה 30 כתוב "the same problem". לאיזו בעיה הכוונה?',
			asks: 'הפניה',
			magnets: ['line 30', 'the same problem'],
			magnetNote:
				'שאלת הפניה: the same מפנה אחורה, למשהו שכבר נאמר. מוצאים את שורה 30 בפסקה IV, וקוראים את המשפט שלפניה.',
			para: 'p4',
			marks: [
				{ para: 'p4', text: 'the same problem', kind: 'magnet' },
				{ para: 'p4', text: 'students first solve a problem by themselves', kind: 'evidence' }
			],
			findNote: 'the same problem = אותה בעיה שהתלמידים פתרו לבד במשפט הקודם.',
			answerNote:
				'פוסלים בעיות מפסקה III ודברים שבאים אחרי ההפניה. ההפניה מחליפה משהו שכבר נאמר לפניה.'
		},
		{
			screen: 8,
			hebrew: 'מה משותף לעצה של המורים בפסקה III ולפעילות בכיתה בפסקה IV?',
			asks: 'משותף',
			magnets: ['paragraph III', 'paragraph IV', 'have in common'],
			magnetNote: 'שאלת משותף: הולכים לשני המקומות. בפסקה III העצה (advise), בפסקה IV הפעילות.',
			para: 'p3,p4',
			marks: [
				{ para: 'p3', text: 'teachers advise students', kind: 'magnet' },
				{
					para: 'p3',
					text: 'compare important information with reliable sources',
					kind: 'evidence'
				},
				{ para: 'p4', text: 'In one classroom activity', kind: 'magnet' },
				{
					para: 'p4',
					text: 'examine the chatbot’s suggestions instead of accepting them immediately',
					kind: 'evidence'
				}
			],
			findNote:
				'משפט אחד לכל צד. III: בודקים מידע מול מקור מהימן. IV: בוחנים את התשובה של הצ׳אטבוט. המשותף: בודקים את מה שהצ׳אטבוט אומר.',
			answerNote: 'פוסלים אפשרות שנכונה רק לצד אחד (בכיתה) ואפשרות שלא כתובה בכלל.'
		},
		{
			screen: 9,
			hebrew: 'לפי פסקה V, מה המיומנות החשובה ביותר? ממשיכים את They should learn how to.',
			asks: 'העיקר',
			blockers: [['skill', 'מיומנות']],
			magnets: ['paragraph V', 'most important skill'],
			magnetNote: 'הפסקה נתונה: V. מילות התוכן most important skill מופיעות בה כמעט כמו בשאלה.',
			para: 'p5',
			marks: [
				{ para: 'p5', text: 'most important skill is not', kind: 'magnet' },
				{
					para: 'p5',
					text: 'It is learning how to decide whether that answer is useful and correct.',
					kind: 'evidence'
				}
			],
			findNote:
				'not ... It is: קודם מה שלא העיקר (לקבל תשובה ממכונה), ואז העיקר. התשובה באה אחרי It is.',
			answerNote:
				'ההתחלה נגמרת ב-how to, אז ממשיכים בפועל בסיס: decide. לא get an answer: זה מה שהכותב אומר שאינו העיקר.'
		}
	],
	vocab: [
		{
			screen: 0,
			note: 'כל המילים פעלים (to...), אז הצורה לא עוזרת. מחליטים לפי המשמעות.',
			defs: [
				{ clue: 'take part', he: 'לקחת חלק בפעילות = להשתתף.' },
				{ clue: 'stop something from happening', he: 'לעצור משהו לפני שהוא קורה = למנוע.' },
				{ clue: 'the difference', he: 'לראות או להבין את ההבדל בין דברים = להבחין.' }
			]
		},
		{
			screen: 1,
			note: 'כל המילים שמות עצם (a...), וגם ההגדרות מתחילות ב-a או something.',
			defs: [
				{ clue: 'disagreement', he: 'אי הסכמה בין אנשים = סכסוך.' },
				{
					clue: 'more important',
					he: 'דבר שחשוב יותר מדברים אחרים = עדיפות.',
					trap: 'an objective (מטרה) היא גם דבר חשוב, אבל ההגדרה משווה: חשוב יותר מדברים אחרים. זו עדיפות, a priority.'
				},
				{
					clue: 'found or learned for the first time',
					he: 'משהו שמוצאים או לומדים בפעם הראשונה = תגלית.'
				}
			]
		},
		{
			screen: 2,
			note: 'כל המילים תארים. אחת כבר פגשתם היום: reliable מופיעה ב-Glossary של הכתבה.',
			defs: [
				{ clue: 'suitable', he: 'מתאים למצב מסוים.' },
				{ clue: 'not easily seen', he: 'לא קל לראות או למצוא = נסתר.' },
				{ clue: 'trusted', he: 'שאפשר לסמוך עליו = מהימן.' }
			]
		},
		{
			screen: 3,
			note: 'כל המילים תוארי פועל. ההגדרות קצרות: מתרגמים אותן מילה במילה.',
			defs: [
				{ clue: 'not often', he: 'לא הרבה פעמים = לעיתים רחוקות.' },
				{ clue: 'on purpose', he: 'בכוונה, לא במקרה.' },
				{ clue: 'below', he: 'מתחת לדבר אחר.' }
			]
		},
		{
			screen: 4,
			note: 'כל המילים צירופי פועל. המשמעות היא של הצירוף כולו, לא של כל מילה לחוד.',
			defs: [
				{ clue: 'continue', he: 'להמשיך לעשות משהו.' },
				{ clue: 'smaller', he: 'להקטין את הכמות של משהו = לצמצם.' },
				{ clue: 'special attention', he: 'לתת תשומת לב מיוחדת = להתמקד ב-.' }
			]
		}
	]
};
