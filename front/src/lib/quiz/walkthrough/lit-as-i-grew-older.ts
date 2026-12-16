import type { LitQuestionScript, LitWalkthrough } from './literature.ts';

// Guided solution of As I Grew Older (Langston Hughes). D and F ask the same questions.
const questions: LitQuestionScript[] = [
	{
		hebrew: 'תארו את החלום של הדובר בתחילת השיר, והסבירו מה קורה לו כשהדובר מתבגר.',
		parts: ['איך החלום נראה בהתחלה', 'מה קורה לו בהמשך'],
		words: [
			['dream', 'חלום, תקווה לעתיד'],
			['barrier', 'מחסום']
		],
		recall: [
			{
				moment: 'בהתחלה החלום עומד מולו, בהיר כמו שמש.',
				shows: 'החלום ברור ומלא תקווה.'
			},
			{
				moment: 'חומה עולה לאט בינו לבין החלום, עד שהיא מסתירה אותו.',
				shows: 'מחסומים בחיים מרחיקים את החלום.'
			}
		],
		starters: ['At first, the speaker …', 'Later …', 'This change suggests …'],
		build: [
			{
				role: 'detail',
				text: 'At first, the dream is bright and hopeful, compared to the sun. '
			},
			{
				role: 'detail',
				text: 'As the speaker grows older, a wall rises between him and the dream, leaving him in darkness. '
			},
			{
				role: 'answer',
				text: 'These images show how an originally clear hope becomes difficult to reach because of barriers in his life.'
			}
		],
		trap: 'לא ממציאים מקצוע או שאיפה מסוימת. השיר לא אומר מה החלום.'
	},
	{
		hebrew: 'מה החומה מסמלת? הסבירו איך השיר קושר אותה לאפליה גזעית.',
		parts: ['מה החומה מסמלת', 'איך השיר קושר אותה לאפליה'],
		words: [
			['symbolize', 'לסמל'],
			['discrimination', 'אפליה']
		],
		recall: [
			{
				moment: 'הדובר אומר במפורש שהוא שחור, ושוכב בצל של החומה.',
				shows: 'החומה קשורה לזהות שלו: זו גזענות.'
			},
			{
				moment: 'החומה חוסמת את האור של החלום ומשאירה אותו בצל.',
				shows: 'האפליה סוגרת בפניו הזדמנויות.'
			}
		],
		starters: ['The wall symbolizes …', 'The reference to … supports this because …'],
		build: [
			{
				role: 'answer',
				text: 'The wall represents barriers that prevent the speaker from fulfilling his dream. '
			},
			{
				role: 'detail',
				text: 'His explicit reference to being Black connects these barriers with racism. '
			},
			{ role: 'detail', text: 'The growing wall blocks the light and leaves him in shadow, ' },
			{ role: 'explain', text: 'illustrating how discrimination limits opportunities and hope.' }
		],
		trap: 'לא מתארים את החומה רק כקיר אמיתי. מסבירים מה היא מסמלת.'
	},
	{
		hebrew: 'הסבירו איך דימויי האור והחושך מפתחים את המשמעות של השיר.',
		parts: ['מה האור מבטא', 'מה החושך מבטא', 'מה קורה לאור בסוף'],
		words: [
			['image', 'דימוי'],
			['contrast', 'ניגוד'],
			['hope', 'תקווה']
		],
		recall: [
			{
				moment: 'בהתחלה החלום בהיר כמו שמש, ואז החומה מסתירה את האור.',
				shows: 'אור = תקווה, חושך = אובדן ההזדמנות.'
			},
			{
				moment: 'בסוף הדובר רוצה לשבור את החושך לאלף אורות של שמש.',
				shows: 'האור חוזר: תקווה ורצון להיאבק.'
			}
		],
		starters: ['Light suggests …', 'In contrast, darkness …', 'At the end …'],
		build: [
			{
				role: 'answer',
				text: 'Light represents hope and the possibility of fulfilling a dream, while darkness suggests the loss of opportunity. '
			},
			{ role: 'detail', text: 'The rising wall blocks the original sunlight. ' },
			{
				role: 'detail',
				text: 'Near the end, the speaker imagines breaking the darkness into many lights, '
			},
			{ role: 'explain', text: 'expressing renewed hope and a desire to overcome oppression.' }
		],
		trap: 'לא מסתפקים בשמות הדימויים. מסבירים מה כל אחד מבטא.'
	},
	{
		hebrew: 'איך היחס של הדובר משתנה עד הסוף? הסבירו למה הידיים שלו חשובות.',
		parts: ['איך היחס שלו משתנה', 'למה הידיים חשובות'],
		words: [
			['attitude', 'יחס, גישה'],
			['determination', 'נחישות']
		],
		recall: [
			{
				moment: 'באמצע השיר הוא שוכב בצל של החומה.',
				shows: 'נקודת ההתחלה: לכוד וחסר אונים.'
			},
			{
				moment: 'בסוף הוא קורא לידיים שלו לפרוץ את החומה ולנפץ את החושך.',
				shows: 'הידיים = היכולת שלו לפעול. מייאוש לנחישות.'
			}
		],
		starters: ['Earlier, the speaker …', 'By the end …', 'His hands suggest …'],
		build: [
			{
				role: 'answer',
				text: 'The speaker moves from feeling trapped in shadow to expressing determination. '
			},
			{
				role: 'detail',
				text: 'At the end, he calls on his hands to break through the wall and shatter the darkness. '
			},
			{ role: 'explain', text: 'The hands symbolize his ability to act. ' },
			{
				role: 'explain',
				text: 'The ending expresses resistance and renewed hope, although it does not prove that he has already succeeded.'
			}
		],
		trap: 'לא כותבים שהחומה כבר נשברה. הדובר רק קורא לפעול.'
	},
	{
		hebrew: 'איזה מסר השיר מעביר על חלומות ועל אי-צדק? נמקו את הפרשנות שלכם.',
		parts: ['המסר, במילים שלכם', 'נימוק מהחומה ומהסוף'],
		words: [
			['injustice', 'אי-צדק'],
			['reclaim', 'להחזיר לעצמו']
		],
		recall: [
			{
				moment: 'החומה גדלה עד שהיא חוסמת את החלום הבהיר.',
				shows: 'אי-צדק יכול לעצור חלומות.'
			},
			{
				moment: 'בסוף הוא קורא לשבור את החומה.',
				shows: 'המסר לא נגמר בייאוש: נאבקים.'
			}
		],
		starters: ['The poem suggests that …', 'The wall shows …', 'The ending emphasizes …'],
		build: [
			{
				role: 'answer',
				text: 'The poem shows that injustice can prevent people from pursuing their dreams, but it also expresses the importance of resistance. '
			},
			{ role: 'detail', text: 'The wall grows until it blocks the speaker’s bright dream, ' },
			{ role: 'explain', text: 'illustrating the power of racial barriers. ' },
			{ role: 'detail', text: 'His final call to break the wall ' },
			{ role: 'explain', text: 'expresses determination to reclaim hope and opportunity.' }
		],
		trap: 'לא מסתפקים במסר על עבודה קשה. מתייחסים גם לאי-הצדק.'
	}
];

export const dExamAsIGrewOlderWalkthrough: LitWalkthrough = {
	quizId: 'd-exam-as-i-grew-older',
	questions
};
export const fExamAsIGrewOlderWalkthrough: LitWalkthrough = {
	quizId: 'f-exam-as-i-grew-older',
	questions
};
