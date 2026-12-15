import type { LitQuestionScript, LitWalkthrough } from './literature.ts';

// Guided solution of Introduction to Poetry (Billy Collins). D and F ask the same questions.
const questions: LitQuestionScript[] = [
	{
		hebrew: 'איך הדובר רוצה שהתלמידים ייגשו לשיר? הסבירו בעזרת שני דימויים מהשיר.',
		parts: ['איך הוא רוצה שיקראו', 'שני דימויים, ומה כל אחד מלמד'],
		words: [
			['approach', 'לגשת, גישה'],
			['image', 'דימוי']
		],
		recall: [
			{
				moment: 'להרים את השיר אל האור, כמו שקופית צבעונית.',
				shows: 'להתבונן מקרוב בצדדים השונים שלו.'
			},
			{
				moment: 'להצמיד אוזן לכוורת של השיר.',
				shows: 'להקשיב לצלילים שלו.'
			}
		],
		starters: ['The speaker wants readers to …', 'One image suggests …', 'Another image shows …'],
		build: [
			{
				role: 'answer',
				text: 'The speaker wants students to explore poetry with curiosity and patience. '
			},
			{ role: 'detail', text: 'The image of holding a poem up to light ' },
			{ role: 'explain', text: 'suggests looking closely at its different qualities. ' },
			{ role: 'detail', text: 'Listening to a hive ' },
			{ role: 'explain', text: 'suggests paying attention to sound. ' },
			{
				role: 'explain',
				text: 'Both images encourage an active experience rather than an immediate search for a fixed answer.'
			}
		],
		trap: 'לא מסתפקים ברשימת דימויים. לכל דימוי מסבירים מה הוא מלמד.'
	},
	{
		hebrew: 'הסבירו מה העכבר והחדר החשוך מלמדים על גילוי משמעות בשירה.',
		parts: ['מה העכבר מלמד', 'מה החדר החשוך מלמד'],
		words: [
			['discover', 'לגלות'],
			['suggest', 'לרמוז']
		],
		recall: [
			{
				moment: 'להכניס עכבר לשיר ולראות איך הוא מגשש את דרכו החוצה.',
				shows: 'קריאה = ניסוי וגילוי, צעד אחרי צעד.'
			},
			{
				moment: 'להיכנס לחדר של השיר ולמשש את הקירות בחיפוש אחרי מתג אור.',
				shows: 'ההבנה לוקחת זמן ומאמץ, והיא מגיעה בסוף.'
			}
		],
		starters: ['The mouse represents …', 'The dark room suggests …', 'Both images …'],
		build: [
			{ role: 'detail', text: 'The mouse exploring a poem ' },
			{ role: 'explain', text: 'suggests experimentation and discovery. ' },
			{ role: 'detail', text: 'The reader searching for a light switch in a room ' },
			{ role: 'explain', text: 'suggests that understanding may take time and effort. ' },
			{
				role: 'answer',
				text: 'Together, the images present reading as a process in which the reader explores an unfamiliar space.'
			}
		],
		trap: 'לא מתייחסים לדימויים כאילו קרו באמת. אלה תמונות על קריאה.'
	},
	{
		hebrew: 'השוו בין היחס של הדובר לשירה לבין היחס של התלמידים בסוף השיר.',
		parts: ['היחס של הדובר', 'היחס של התלמידים', 'מה הניגוד מראה'],
		words: [
			['compare', 'להשוות'],
			['attitude', 'יחס, גישה']
		],
		recall: [
			{
				moment: 'הדובר רוצה שיעשו סקי מים על פני השיר.',
				shows: 'שירה = הנאה ומשחק.'
			},
			{
				moment: 'התלמידים רוצים לקשור את השיר לכיסא ולהכות אותו כדי לגלות מה הוא באמת אומר.',
				shows: 'הם רוצים רק תשובה אחת, בכוח.'
			}
		],
		starters: ['While the speaker …, the students …', 'This contrast shows …'],
		build: [
			{ role: 'answer', text: 'The speaker sees poetry as something to enjoy and explore, ' },
			{ role: 'detail', text: 'as shown by the playful image of waterskiing. ' },
			{ role: 'answer', text: 'The students, however, want to extract a definite meaning, ' },
			{ role: 'detail', text: 'represented by tying the poem to a chair and beating it. ' },
			{
				role: 'explain',
				text: 'The contrast shows that forcing an answer can destroy the pleasure of reading.'
			}
		],
		trap: 'מתייחסים לשני הצדדים, לא רק לאחד.'
	},
	{
		hebrew: 'למה הדובר משתמש בדימויים אלימים לקראת הסוף? הסבירו מה ההשפעה שלהם.',
		parts: ['למה הוא בוחר בדימויים אלימים', 'מה ההשפעה על הקורא'],
		words: [
			['violent', 'אלים'],
			['effect', 'השפעה'],
			['exaggeration', 'הגזמה']
		],
		recall: [
			{
				moment: 'התלמידים קושרים את השיר לכיסא כדי להוציא ממנו הודאה.',
				shows: 'קריאה הופכת לחקירה.'
			},
			{
				moment: 'בתחילת השיר הפעולות משחקיות: אור, כוורת, סקי מים.',
				shows: 'הניגוד מבליט כמה הגישה של התלמידים מזיקה.'
			}
		],
		starters: ['The violent images make …', 'For example …', 'This emphasizes …'],
		build: [
			{
				role: 'answer',
				text: 'The violent images make the students’ approach seem absurd and harmful. '
			},
			{
				role: 'detail',
				text: 'They imagine restraining a poem and attacking it to obtain an answer. '
			},
			{
				role: 'explain',
				text: 'This exaggeration contrasts with the earlier playful activities and emphasizes the danger of treating interpretation as an interrogation.'
			}
		],
		trap: 'לא כותבים שהתלמידים פוגעים באדם אמיתי. זה דימוי.'
	},
	{
		hebrew: 'איזה מסר על קריאת שירה חשוב בעיניכם במיוחד? נמקו את הפרשנות שלכם.',
		parts: ['המסר שבחרתם', 'דימוי מההתחלה ודימוי מהסוף שתומכים בו'],
		words: [
			['message', 'מסר'],
			['justify', 'לנמק']
		],
		recall: [
			{
				moment: 'להקשיב לשיר ולחקור אותו כמו חדר.',
				shows: 'ההתחלה: סקרנות וגילוי.'
			},
			{
				moment: 'הסוף האלים: לקשור ולהכות את השיר.',
				shows: 'הסוף מזהיר מפני הוצאת משמעות בכוח.'
			}
		],
		starters: ['In my opinion, the poem suggests …', 'This is shown by …'],
		build: [
			{
				role: 'answer',
				text: 'The poem suggests that understanding poetry involves curiosity and enjoyment, not simply finding one answer. '
			},
			{ role: 'detail', text: 'Listening to a poem and exploring it like a room ' },
			{ role: 'explain', text: 'encourage discovery. ' },
			{ role: 'detail', text: 'The aggressive ending ' },
			{ role: 'explain', text: 'warns against forcing meaning. ' },
			{
				role: 'explain',
				text: 'Interpretation is valuable when readers remain open to the experience of the poem.'
			}
		],
		trap: 'לא כותבים שלשירים אין משמעות בכלל. המשמעות מתגלה, לא נסחטת.'
	}
];

export const dExamIntroPoetryWalkthrough: LitWalkthrough = {
	quizId: 'd-exam-intro-poetry',
	questions
};
export const fExamIntroPoetryWalkthrough: LitWalkthrough = {
	quizId: 'f-exam-intro-poetry',
	questions
};
