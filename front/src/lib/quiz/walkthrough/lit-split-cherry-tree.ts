import type { LitQuestionScript, LitWalkthrough } from './literature.ts';

// Guided solution of The Split Cherry Tree (Jesse Stuart). D and F ask the same questions.
const questions: LitQuestionScript[] = [
	{
		hebrew: 'למה דייב נשאר בבית הספר אחרי הלימודים, ולמה זה יוצר עימות בבית?',
		parts: ['למה הוא נשאר (סיבה)', 'למה זה יוצר עימות בבית (תוצאה)'],
		words: [
			['conflict', 'עימות, מחלוקת'],
			['responsibility', 'אחריות']
		],
		recall: [
			{
				moment: 'בטיול ביולוגיה דייב וחמישה בנים נוספים פוגעים בעץ דובדבן. כל אחד חייב דולר.',
				shows: 'דייב לא לבד: כולם אשמים, וכולם צריכים לשלם.'
			},
			{
				moment: 'לדייב אין דולר, אז פרופסור הרברט משאיר אותו לעבוד אחרי הלימודים.',
				shows: 'זו הסיבה שהוא נשאר.'
			},
			{
				moment: 'דייב חוזר מאוחר ומפספס את עבודות החווה שלו, ואבא כועס.',
				shows: 'זה העימות: בבית מצפים ממנו לעבוד בחווה.'
			}
		],
		starters: ['Dave stays because …', 'This causes a problem at home because …'],
		build: [
			{
				role: 'detail',
				text: 'Dave and five other boys damage a cherry tree during a school biology trip. '
			},
			{
				role: 'answer',
				text: 'Each owes a dollar, but Dave cannot pay immediately, so Professor Herbert requires him to work after school. '
			},
			{
				role: 'detail',
				text: 'Dave returns home late and is late for his usual farm duties, '
			},
			{ role: 'explain', text: 'which makes Pa angry.' }
		],
		trap: 'לא כותבים שדייב שבר את העץ לבד. שישה בנים היו שם.'
	},
	{
		hebrew: 'השוו בין מה שאבא חושב על חינוך בתחילת הסיפור לבין הדרך שבה פרופסור הרברט מלמד.',
		parts: ['מה אבא חושב שבית ספר צריך ללמד', 'איך פרופסור הרברט מלמד', 'מה ההבדל ביניהם'],
		words: [
			['approach', 'גישה, שיטה'],
			['generation', 'דור']
		],
		recall: [
			{
				moment:
					'אבא חושב שבית ספר צריך ללמד קריאה וחשבון, ולא מבין למה ילדים מטפסים על עצים בטיול.',
				shows: 'הוא מודד בית ספר לפי מה שהוא עצמו הכיר.'
			},
			{
				moment: 'פרופסור הרברט מלמד בטיולים, בהתבוננות בטבע ובמיקרוסקופ.',
				shows: 'אצלו לומדים מהתנסות, לא רק מספר.'
			}
		],
		starters: ['Pa believes …', 'In contrast, Professor Herbert …'],
		build: [
			{
				role: 'answer',
				text: 'Pa initially believes school should teach basic skills such as reading and arithmetic. '
			},
			{
				role: 'detail',
				text: 'He does not understand why students climb trees on a biology trip. '
			},
			{
				role: 'detail',
				text: 'Professor Herbert teaches through practical experiences, including observation of living things and the microscope. '
			},
			{
				role: 'explain',
				text: 'Their disagreement reflects different generations and ideas about useful knowledge.'
			}
		],
		trap: 'לא כותבים שאבא טיפש. מסבירים שהרקע שלו הוא מה שקובע את העמדה שלו.'
	},
	{
		hebrew: 'איך פרופסור הרברט עוזר לאבא לשנות את דעתו על בית הספר?',
		parts: ['מה הפרופסור עושה', 'איך זה משנה את הדעה של אבא'],
		words: [
			['reconsider', 'לחשוב מחדש'],
			['experience', 'התנסות']
		],
		recall: [
			{
				moment: 'אבא מגיע כועס, והפרופסור עונה לו בשקט ומזמין אותו להישאר ולראות את בית הספר.',
				shows: 'הוא לא מתווכח: הוא נותן לאבא לראות בעצמו.'
			},
			{
				moment: 'הפרופסור מראה לאבא חיידקים במיקרוסקופ, דבר שאבא לא ראה מעולם.',
				shows: 'ההתנסות היא מה שמשנה את דעתו.'
			}
		],
		starters: ['Instead of arguing, the professor …', 'This helps Pa realize …'],
		build: [
			{
				role: 'answer',
				text: 'Professor Herbert responds to Pa calmly and invites him to experience the school rather than arguing with him. '
			},
			{
				role: 'detail',
				text: 'He shows Pa bacteria through a microscope, introducing knowledge Pa has never encountered. '
			},
			{
				role: 'explain',
				text: 'These experiences help Pa understand the value of modern education and reconsider his earlier criticism.'
			}
		],
		trap: 'לא מספיק לכתוב שאבא שינה את דעתו. מסבירים איך מה שראה גרם לשינוי.'
	},
	{
		hebrew: 'מה ההתנהגות של אבא בסוף הסיפור מגלה על הערכים שלו?',
		parts: ['מה אבא עושה בסוף', 'איזה ערך כל מעשה מראה'],
		words: [
			['values', 'ערכים'],
			['debt', 'חוב']
		],
		recall: [
			{
				moment: 'אבא מתעקש שדייב ישלם את החוב בעבודה, ועוזר לו לסיים אותה.',
				shows: 'יושר ואחריות: חוב משלמים.'
			},
			{
				moment: 'אבא מעודד את דייב להמשיך ללמוד, כי העולם השתנה.',
				shows: 'הוא מוכן ללמוד ולשנות את דעתו.'
			}
		],
		starters: ['Pa values …', 'We see this when …', 'Another example is …'],
		build: [
			{
				role: 'detail',
				text: 'Pa insists that Dave pay his debt through work and helps him complete the task. '
			},
			{
				role: 'detail',
				text: 'He also encourages Dave to continue his education, recognizing that the world has changed. '
			},
			{
				role: 'answer',
				text: 'These actions show that Pa values honesty, responsibility and hard work, '
			},
			{ role: 'explain', text: 'while being willing to learn and revise his own opinions.' }
		],
		trap: 'לא כותבים שאבא ויתר על הערכים המסורתיים שלו. הוא שומר עליהם ופותח את עצמו לחדש.'
	},
	{
		hebrew: 'איזה מסר הסיפור מעביר על ללמוד מאנשים שונים מאיתנו?',
		parts: ['המסר, במילים שלכם', 'מה כל צד לומד מהשני'],
		words: [
			['mutual', 'הדדי'],
			['openness', 'פתיחות']
		],
		recall: [
			{
				moment: 'אבא רואה בבית הספר מדע מודרני ולומד ממנו.',
				shows: 'אבא לומד מהפרופסור.'
			},
			{
				moment: 'גם הפרופסור פוגש את הדרך של אבא ואת מה שחשוב לו.',
				shows: 'הלמידה הולכת לשני הכיוונים.'
			}
		],
		starters: ['The story shows that …', 'Pa learns …', 'The professor also …'],
		build: [
			{
				role: 'answer',
				text: 'The story suggests that education involves mutual respect and openness. '
			},
			{
				role: 'detail',
				text: 'Pa learns from Professor Herbert when he observes modern science at school. '
			},
			{
				role: 'detail',
				text: 'Professor Herbert also encounters Pa’s concern for living creatures when Pa objects to killing a snake. '
			},
			{
				role: 'explain',
				text: 'Their relationship shows that people with different backgrounds can learn from each other without abandoning their values.'
			}
		],
		trap: 'לא מציגים למידה רק מצד אחד. כל אחד מהשניים לומד משהו.'
	}
];

export const dExamSplitCherryTreeWalkthrough: LitWalkthrough = {
	quizId: 'd-exam-split-cherry-tree',
	questions
};
export const fExamSplitCherryTreeWalkthrough: LitWalkthrough = {
	quizId: 'f-exam-split-cherry-tree',
	questions
};
