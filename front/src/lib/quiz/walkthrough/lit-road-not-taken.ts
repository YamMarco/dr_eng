import type { LitQuestionScript, LitWalkthrough } from './literature.ts';

// Guided solution of The Road Not Taken (Robert Frost). D and F ask the same questions.
const questions: LitQuestionScript[] = [
	{
		hebrew: 'תארו את ההתלבטות של הדובר בבית הראשון. הסבירו למה קשה לו להחליט.',
		parts: ['מה ההתלבטות (בין מה למה)', 'למה קשה להחליט'],
		words: [
			['dilemma', 'התלבטות, דילמה'],
			['stanza', 'בית בשיר']
		],
		recall: [
			{
				moment: 'שתי דרכים נפרדות ביער, והוא מצטער שלא יכול ללכת בשתיהן.',
				shows: 'כל בחירה פירושה לוותר על משהו.'
			},
			{
				moment: 'הוא עומד הרבה זמן ומסתכל על דרך אחת עד שהיא מתעקלת ונעלמת.',
				shows: 'הוא לא יכול לדעת לאן הדרך תוביל.'
			}
		],
		starters: ['The speaker must decide between …', 'This is difficult because …'],
		build: [
			{
				role: 'answer',
				text: 'The speaker has to choose between two paths in a forest but cannot travel both. '
			},
			{
				role: 'detail',
				text: 'The speaker stands for a long time and looks down one path until it bends out of sight. '
			},
			{
				role: 'explain',
				text: 'These details show that the decision is difficult because the speaker cannot fully know what lies ahead and must give up one possibility.'
			}
		],
		trap: 'לא מניחים שהדובר יודע מה יקרה. כל הקושי הוא שהוא לא יודע.'
	},
	{
		hebrew:
			'איך הדובר משווה בין שתי הדרכים בבתים השני והשלישי? הסבירו למה הבחירה לא פשוטה כמו שנראה בהתחלה.',
		parts: ['איך הדרכים נראות בהתחלה', 'מה מתברר אחר כך', 'למה הבחירה לא פשוטה'],
		words: [
			['worn', 'שחוק, משומש'],
			['equally', 'באותה מידה']
		],
		recall: [
			{
				moment: 'הדרך השנייה נראית עשבונית יותר, כאילו פחות הלכו בה.',
				shows: 'בהתחלה נראה שיש הבדל.'
			},
			{
				moment:
					'אחר כך הוא מודה ששתיהן שחוקות בערך באותה מידה, ושתיהן מכוסות עלים שאיש לא דרך עליהם באותו בוקר.',
				shows: 'בעצם אין דרך טובה יותר. לכן קשה לבחור.'
			}
		],
		starters: ['At first, one road seems …', 'However, …'],
		build: [
			{
				role: 'detail',
				text: 'At first the second road seems to have more grass and appears less used. '
			},
			{
				role: 'detail',
				text: 'However, the speaker then admits that the roads have been worn almost equally. Both are covered with leaves that have not been darkened by footsteps that morning. '
			},
			{
				role: 'answer',
				text: 'The choice is difficult because neither road is clearly better or truly less traveled at that moment.'
			}
		],
		trap: 'בודקים את שני הבתים לפני שקובעים שדרך אחת באמת פחות משומשת.'
	},
	{
		hebrew: 'מה הדרכים מסמלות מעבר להליכה ביער? הסבירו איך המצב של הדובר ממחיש את המשמעות הזאת.',
		parts: ['מה הדרכים מסמלות', 'איך המצב שלו ממחיש את זה'],
		words: [
			['represent', 'לייצג, לסמל'],
			['literal', 'מילולי, כפשוטו']
		],
		recall: [
			{
				moment: 'הוא לא יכול ללכת בשתי הדרכים.',
				shows: 'בחיים בוחרים הזדמנות אחת ומוותרים על אחרת.'
			},
			{
				moment: 'הוא לא רואה מעבר לעיקול, ומפקפק אם יחזור אי פעם לדרך הראשונה.',
				shows: 'אי אפשר לדעת תוצאות של החלטה, וקשה לחזור בה.'
			}
		],
		starters: ['The roads symbolize …', 'The detail about … suggests …'],
		build: [
			{ role: 'answer', text: 'The roads symbolize different choices in life. ' },
			{
				role: 'explain',
				text: 'Just as the speaker cannot follow both paths, people sometimes have to choose one opportunity and leave another behind. '
			},
			{
				role: 'detail',
				text: 'The speaker cannot see beyond the bend and doubts returning to the first road. '
			},
			{
				role: 'explain',
				text: 'These details suggest that people cannot always predict the results of decisions or undo them later.'
			}
		],
		trap: 'לא מתארים רק את היער. קושרים את הדרכים לבחירות בחיים.'
	},
	{
		hebrew: 'מה האנחה של הדובר בבית האחרון יכולה לבטא? הציגו פרשנות והסבירו למה היא הגיונית.',
		parts: ['איזה רגש האנחה מבטאת (הפרשנות שלכם)', 'למה זה הגיוני (רמזים מהשיר)'],
		words: [
			['sigh', 'אנחה'],
			['regret', 'חרטה'],
			['interpretation', 'פרשנות']
		],
		recall: [
			{
				moment: 'בבית הראשון הוא מצטער שלא יכול ללכת בשתי הדרכים.',
				shows: 'רמז לתחושת אובדן.'
			},
			{
				moment: 'הוא מפקפק אם יחזור אי פעם לדרך הראשונה.',
				shows: 'ההזדמנות שלא נבחרה לא תחזור: מתאים לחרטה או לגעגוע.'
			}
		],
		starters: ['The sigh may express …', 'I think this because …'],
		build: [
			{
				role: 'answer',
				text: 'The sigh may express regret or nostalgia about the opportunity the speaker did not take. '
			},
			{
				role: 'detail',
				text: 'Earlier, the speaker is sorry about being unable to travel both roads and doubts ever returning to the first. '
			},
			{ role: 'explain', text: 'These details support a feeling of loss. ' },
			{
				role: 'answer',
				text: 'However, the sigh could also express satisfaction or mixed feelings; the poem does not specify the emotion.'
			}
		],
		trap: 'אנחה יכולה לבטא כמה רגשות, גם סיפוק. בוחרים פרשנות אחת ומנמקים אותה.'
	},
	{
		hebrew: 'איזה מסר על בחירות ועל התוצאות שלהן עולה מהשיר? הסבירו איך הבית האחרון מפתח אותו.',
		parts: ['המסר על בחירות', 'מה הבית האחרון מוסיף'],
		words: [
			['consequences', 'תוצאות, השלכות'],
			['difference', 'הבדל']
		],
		recall: [
			{
				moment: 'הוא מפקפק אם יחזור, כי דרך מובילה לדרך.',
				shows: 'בחירה אחת מעצבת את כל ההמשך.'
			},
			{
				moment: 'בבית האחרון הוא מדמיין שיספר שבחר בדרך הפחות שחוקה, ושזה עשה את כל ההבדל.',
				shows: 'אנשים נותנים משמעות לבחירות כשהם מסתכלים אחורה.'
			}
		],
		starters: ['One message of the poem is …', 'The ending develops this idea by …'],
		build: [
			{
				role: 'answer',
				text: 'The poem suggests that choices shape our lives, even when we cannot predict their results. '
			},
			{ role: 'detail', text: 'The speaker doubts returning because one path leads to another. ' },
			{
				role: 'detail',
				text: 'In the final stanza, the speaker imagines describing the chosen road as less traveled and saying that the choice made a difference. '
			},
			{
				role: 'explain',
				text: 'This may also suggest that people give meaning to their decisions when they look back on them.'
			}
		],
		trap: 'לא מניחים שההבדל בסוף בהכרח טוב או רע. השיר לא אומר.'
	}
];

export const dExamRoadNotTakenWalkthrough: LitWalkthrough = {
	quizId: 'd-exam-road-not-taken',
	questions
};
export const fExamRoadNotTakenWalkthrough: LitWalkthrough = {
	quizId: 'f-exam-road-not-taken',
	questions
};
