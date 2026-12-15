import type { LitWalkthrough } from './literature.ts';

// Guided solution of f-exam-know-all (W. Somerset Maugham, Module F).
export const fExamKnowAllWalkthrough: LitWalkthrough = {
	quizId: 'f-exam-know-all',
	questions: [
		{
			hebrew:
				'הסבירו למה המספר לא אוהב את מר קלאדה עוד לפני שהוא מכיר אותו. הבחינו בין ההנחות של המספר לבין ההתנהגות של קלאדה בפועל.',
			parts: ['מה המספר מניח מראש (דעה קדומה)', 'מה קלאדה עושה בפועל שמרגיז אותו'],
			words: [
				['narrator', 'המספר'],
				['assumption', 'הנחה'],
				['prejudice', 'דעה קדומה']
			],
			recall: [
				{
					moment: 'עוד לפני שהם נפגשים, המספר שופט את קלאדה לפי השם שלו ולפי המזוודות והחפצים בתא.',
					shows: 'זו הנחה: דעה קדומה, בלי היכרות.'
				},
				{
					moment: 'באונייה קלאדה מדבר בלי הפסקה ומארגן את כל הפעילויות.',
					shows: 'זו התנהגות אמיתית שמרגיזה אותו.'
				}
			],
			starters: [
				'At first, the narrator assumes that …',
				'For example, …',
				'Later, Kelada …',
				'Unlike the first judgment, this reaction is based on …'
			],
			build: [
				{
					role: 'answer',
					text: 'The narrator forms a negative opinion before meeting Kelada, '
				},
				{
					role: 'detail',
					text: 'partly because his name does not fit the narrator’s idea of an Englishman. He also judges the luggage and toiletries in their cabin. '
				},
				{
					role: 'detail',
					text: 'Later, Kelada’s talkative manner and habit of organizing activities genuinely annoy him. '
				},
				{
					role: 'explain',
					text: 'These details show that the narrator’s dislike combines prejudice with irritation at Kelada’s behaviour.'
				}
			],
			trap: 'לא רק רשימת סיבות. מסבירים איזו סיבה היא הנחה, ואיזו מבוססת על התנהגות.'
		},
		{
			hebrew:
				'למה הכינוי מר יודע-כל מתאים לקלאדה ברוב ההפלגה? הסבירו איך האישיות שלו תורמת לעימות עם מר רמזי.',
			parts: ['למה הכינוי מתאים', 'איך האישיות שלו מובילה לעימות'],
			words: [
				['nickname', 'כינוי'],
				['trait', 'תכונה'],
				['conflict', 'עימות']
			],
			recall: [
				{
					moment: 'קלאדה משתלט על שיחות ומשתתף בכל פעילות.',
					shows: 'הוא בטוח שהוא יודע יותר מכולם: מכאן הכינוי.'
				},
				{
					moment:
						'בארוחת ערב רמזי מערער על מה שקלאדה אומר על הפנינים של אשתו, והם מתערבים על מאה דולר.',
					shows: 'שניהם רוצים לצדוק, וזה הופך ויכוח לעימות אישי.'
				}
			],
			starters: [
				'People call him Mr. Know-All because …',
				'One example is …',
				'When Ramsay …, Kelada …',
				'This leads to conflict because …'
			],
			build: [
				{
					role: 'answer',
					text: 'Kelada is sociable and confident, but he often insists that he knows more than others. '
				},
				{
					role: 'detail',
					text: 'He participates in many activities and dominates conversations. '
				},
				{
					role: 'detail',
					text: 'Ramsay is also argumentative and challenges Kelada’s claim about the value of Mrs. Ramsay’s pearls. '
				},
				{
					role: 'explain',
					text: 'Their competing desire to be right leads to a hundred-dollar bet, turning an ordinary discussion into a personal conflict.'
				}
			],
			trap: 'לא מספרים מחדש את הארוחה. מסבירים את הקשר בין האישיות לעימות.'
		},
		{
			hebrew:
				'הסבירו למה קלאדה משנה את התשובה שלו על הפנינים של גברת רמזי. מה ההחלטה שלו מגלה על הערכים שלו?',
			parts: ['למה הוא משנה את התשובה (מה הוא רואה)', 'מה זה מגלה על הערכים שלו'],
			words: [
				['genuine', 'אמיתי'],
				['imitation', 'חיקוי, זיוף'],
				['values', 'ערכים']
			],
			recall: [
				{
					moment:
						'קלאדה בודק את הפנינים, ורואה שהן אמיתיות. אז הוא רואה את הפחד בפנים של גברת רמזי.',
					shows: 'הוא מבין שהאמת תחשוף סוד שלה מול בעלה.'
				},
				{
					moment: 'הוא מודיע שהפנינים מזויפות ומשלם לרמזי מאה דולר מול כולם.',
					shows: 'הוא מוותר על הכבוד שלו כדי להגן עליה.'
				}
			],
			starters: [
				'When Kelada notices …, he realizes that …',
				'He chooses to … even though …',
				'This suggests that he values …'
			],
			build: [
				{
					role: 'detail',
					text: 'Kelada recognizes the pearls as genuine, but notices Mrs. Ramsay’s frightened expression as he examines them. '
				},
				{
					role: 'answer',
					text: 'He realizes that revealing their value could expose a private secret to her husband. '
				},
				{
					role: 'detail',
					text: 'He therefore claims that the pearls are imitation and pays Ramsay the hundred dollars. '
				},
				{
					role: 'explain',
					text: 'By accepting public embarrassment rather than exposing her, Kelada demonstrates compassion and discretion, even at the cost of his reputation.'
				}
			],
			trap: 'מבחינים בין עובדה למסקנה. הסיפור לא מוכיח מי קנה את הפנינים.'
		},
		{
			hebrew: 'איך היחס של המספר לקלאדה משתנה עד סוף הסיפור? הסבירו מה גורם לשינוי.',
			parts: ['היחס בהתחלה ובסוף', 'מה גרם לשינוי'],
			words: [
				['attitude', 'יחס'],
				['turning point', 'נקודת מפנה']
			],
			recall: [
				{
					moment: 'בהתחלה המספר שופט את קלאדה לפי השם וההתנהגות שלו.',
					shows: 'נקודת ההתחלה: לא אוהב אותו.'
				},
				{
					moment: 'מישהו מכניס מתחת לדלת התא מעטפה עם שטר של מאה דולר.',
					shows: 'נקודת המפנה: המספר מבין שקלאדה הפסיד בכוונה כדי להגן על גברת רמזי.'
				}
			],
			starters: [
				'At the beginning, the narrator …',
				'However, after …, he understands that …',
				'By the end, …'
			],
			build: [
				{
					role: 'detail',
					text: 'At first, the narrator dislikes Kelada and judges him by his name and manners. '
				},
				{
					role: 'detail',
					text: 'After the argument, an envelope containing a hundred-dollar note is slipped under their cabin door. '
				},
				{
					role: 'explain',
					text: 'Kelada’s response makes the narrator understand that he deliberately lost the bet to protect Mrs. Ramsay. '
				},
				{
					role: 'answer',
					text: 'The narrator admits that he does not entirely dislike Kelada. '
				},
				{
					role: 'explain',
					text: 'His change suggests that witnessing moral courage challenges his earlier prejudices, although it does not necessarily eliminate them.'
				}
			],
			trap: 'מדייקים בסוף: הוא "לא לגמרי לא אוהב" אותו. זה שינוי, לא הערצה.'
		},
		{
			hebrew:
				'מה המסר של הסיפור על שיפוט של אנשים? הסבירו איך הניגוד בין מה שנראה לבין המציאות מפתח את המסר.',
			parts: ['המסר על שיפוט אנשים', 'שני ניגודים בין מראה למציאות'],
			words: [
				['appearance', 'מראית עין'],
				['reality', 'מציאות'],
				['contrast', 'ניגוד']
			],
			recall: [
				{
					moment:
						'המספר רואה בקלאדה זר מרגיז ורברבן, אבל קלאדה מוותר על הגאווה שלו כדי להגן על גברת רמזי.',
					shows: 'ניגוד ראשון: האדם נראה רע, אבל מתנהג בהגינות.'
				},
				{
					moment: 'אחרי ההכרזה של קלאדה הפנינים נראות זולות, אבל הסוף רומז שהן אמיתיות.',
					shows: 'ניגוד שני: גם חפץ יכול להטעות.'
				}
			],
			starters: [
				'The story suggests that …',
				'At first, … seems to be …, but …',
				'Another example is …',
				'Together, these details show …'
			],
			build: [
				{
					role: 'answer',
					text: 'The story suggests that outward appearances and social impressions can hide a person’s true character. '
				},
				{
					role: 'detail',
					text: 'The narrator initially sees Kelada as an irritating, boastful outsider, yet Kelada proves considerate when he sacrifices his pride to protect Mrs. Ramsay. '
				},
				{
					role: 'detail',
					text: 'The pearls provide another contrast: they appear to be cheap imitations after Kelada’s announcement, although the ending strongly suggests that they are genuine. '
				},
				{
					role: 'explain',
					text: 'Both contrasts encourage readers to reconsider easy judgments.'
				}
			],
			trap: 'מסר הוא רעיון כללי, לא סיכום עלילה. מסבירים מה לומדים מהדוגמאות.'
		}
	]
};
