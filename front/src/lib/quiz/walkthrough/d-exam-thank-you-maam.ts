import type { LitWalkthrough } from './literature.ts';

// Guided solution of d-exam-thank-you-maam (Langston Hughes, Module D).
export const dExamThankYouMaamWalkthrough: LitWalkthrough = {
	quizId: 'd-exam-thank-you-maam',
	questions: [
		{
			hebrew:
				'מדוע רוג׳ר מנסה לגנוב את התיק של גברת ג׳ונס? ומה ההתנהגות שלו בתחילת הסיפור מלמדת עליו?',
			parts: ['למה הוא ניסה לגנוב (סיבה)', 'מה זה מלמד עליו (תכונה)'],
			words: [
				['purse', 'תיק יד, ארנק'],
				['behaviour', 'התנהגות']
			],
			recall: [
				{
					moment: 'רוג׳ר רץ מאחורי גברת ג׳ונס ומושך את התיק. הרצועה נקרעת והוא נופל על הגב.',
					shows: 'הוא פועל מהר ובלי לחשוב: אימפולסיבי.'
				},
				{
					moment: 'בבית שלה הוא מודה שרצה זוג נעלי זמש כחולות.',
					shows: 'זו הסיבה: הוא רצה משהו מאוד, ובחר בדרך הלא נכונה להשיג אותו.'
				}
			],
			starters: [
				'Roger tries to steal the purse because …',
				'His behaviour suggests that …',
				'We learn this when …'
			],
			build: [
				{
					role: 'answer',
					text: 'Roger tries to steal Mrs. Jones’s purse because he wants a pair of blue suede shoes. '
				},
				{
					role: 'explain',
					text: 'Instead of finding an honest way to get them, he tries to take her money. '
				},
				{
					role: 'detail',
					text: 'He runs up behind her and pulls at her purse, but he falls when the strap breaks. '
				},
				{
					role: 'explain',
					text: 'His actions suggest that he is impulsive and makes poor choices.'
				}
			],
			trap: 'לא כותבים שהוא חסר בית או גנב מקצועי. הסיפור לא אומר את זה.'
		},
		{
			hebrew:
				'גברת ג׳ונס גם קשוחה וגם טובת לב. הסבירו איך היא מראה כל אחד משני הצדדים האלה באישיות שלה.',
			parts: ['קשוחה: מעשה שמראה את זה', 'טובת לב: מעשה שמראה את זה'],
			words: [
				['strict', 'קשוחה, קפדנית'],
				['kind', 'טובת לב'],
				['personality', 'אישיות']
			],
			recall: [
				{
					moment: 'היא תופסת את רוג׳ר, גוררת אותו הביתה ואומרת לו לשטוף את הפנים.',
					shows: 'קשוחה: היא לא נותנת לו לברוח ממה שעשה.'
				},
				{
					moment: 'היא מגישה לו ארוחה, ובסוף נותנת לו עשרה דולרים לנעליים.',
					shows: 'טובת לב: היא עוזרת לו במקום להעניש אותו.'
				},
				{
					moment: 'היא מספרת לו שגם היא עשתה דברים שהיא לא מספרת עליהם.',
					shows: 'היא מבינה אותו ולא שופטת אותו.'
				}
			],
			starters: ['Mrs. Jones is strict when …', 'However, she is also kind because …'],
			build: [
				{ role: 'answer', text: 'Mrs. Jones is strict ' },
				{
					role: 'detail',
					text: 'because she stops Roger after he tries to steal her purse and takes him home. She tells him to wash his face '
				},
				{ role: 'explain', text: 'and makes it clear that stealing is wrong. ' },
				{ role: 'answer', text: 'However, she is also kind. ' },
				{
					role: 'detail',
					text: 'She gives him a meal and later gives him money for the shoes he wants. '
				},
				{ role: 'explain', text: 'She helps him instead of simply punishing him.' }
			],
			trap: 'לכל צד פרט משלו. שני פרטים על טוב הלב בלבד עונים רק על חצי מהשאלה.'
		},
		{
			hebrew:
				'איך ההתנהגות של רוג׳ר משתנה בזמן שהוא בבית של גברת ג׳ונס? הסבירו מה יכול לגרום לשינוי הזה.',
			parts: ['איך הוא בהתחלה ואיך בהמשך (השינוי)', 'מה גרם לשינוי (סיבה)'],
			words: [
				['change', 'להשתנות, שינוי'],
				['cause', 'לגרום']
			],
			recall: [
				{
					moment: 'בהתחלה הוא מנסה להשתחרר ממנה ולברוח.',
					shows: 'נקודת ההתחלה: הוא רוצה רק להיעלם.'
				},
				{
					moment: 'הדלת פתוחה והתיק שלה קרוב, אבל הוא נשאר ויושב במקום שבו היא יכולה לראות אותו.',
					shows: 'עכשיו חשוב לו שהיא תסמוך עליו.'
				},
				{
					moment: 'היא משאירה את התיק לידו ונותנת לו לשטוף פנים לבד.',
					shows: 'הסיבה: היא נותנת בו אמון לפני שהוא הרוויח אותו.'
				}
			],
			starters: ['At first, Roger …', 'Later, he …', 'This change may happen because …'],
			build: [
				{ role: 'detail', text: 'At first, Roger wants to escape from Mrs. Jones. ' },
				{
					role: 'detail',
					text: 'Later, when he has a chance to leave through the open door, he stays. He also sits where she can see him '
				},
				{ role: 'explain', text: 'because he does not want her to distrust him. ' },
				{
					role: 'answer',
					text: 'Her kindness and trust seem to encourage him to behave differently. '
				},
				{ role: 'explain', text: 'He begins to care about what she thinks of him.' }
			],
			trap: 'לא כותבים מה יקרה לרוג׳ר בעתיד. הסיפור לא מספר את זה.'
		},
		{
			hebrew:
				'האם לדעתכם גברת ג׳ונס צודקת כשהיא עוזרת לרוג׳ר במקום לדווח עליו למשטרה? נמקו את הדעה שלכם.',
			parts: ['עמדה ברורה: כן, לא, או גם וגם', 'שני נימוקים מהסיפור'],
			words: [
				['decision', 'החלטה'],
				['instead of', 'במקום'],
				['report', 'לדווח']
			],
			recall: [
				{
					moment: 'היא מאכילה אותו ומספרת לו על העבר שלה.',
					shows: 'היא מתייחסת אליו בכבוד ונותנת לו הזדמנות.'
				},
				{
					moment: 'הוא יכול לברוח עם הכסף, אבל נשאר.',
					shows: 'האמון שלה עובד עליו.'
				},
				{
					moment: 'מצד שני: הוא ניסה לגנוב ממנה, והיא לוקחת זר לבית שלה.',
					shows: 'גם עמדה ביקורתית מתקבלת, כשהיא מנומקת.'
				}
			],
			starters: [
				'In my opinion, …',
				'One reason is that …',
				'Another example is …',
				'This shows that …'
			],
			build: [
				{
					role: 'answer',
					text: 'In my opinion, Mrs. Jones makes the right decision because she gives Roger a chance to learn from his mistake. '
				},
				{
					role: 'detail',
					text: 'She treats him with respect by giving him food and speaking to him about her own past. '
				},
				{ role: 'detail', text: 'She also trusts him when he could run away. ' },
				{
					role: 'explain',
					text: 'Roger stays and tries to show that he deserves her trust. Her actions seem to have a positive effect on him.'
				}
			],
			trap: 'אין תשובה נכונה אחת. מה שקובע: עמדה ברורה ושני פרטים מהסיפור. לא ממציאים מה קרה אחר כך.'
		},
		{
			hebrew:
				'מה הסיפור מלמד על הכוח של טוב לב ואמון? הסבירו איך הסוף של הסיפור עוזר להעביר את המסר.',
			parts: ['המסר, במילים שלכם', 'איך הסוף מראה אותו'],
			words: [
				['trust', 'אמון'],
				['message', 'מסר'],
				['ending', 'הסוף']
			],
			recall: [
				{
					moment: 'היא מאכילה אותו ומתייחסת אליו כמו אל מישהו שיכול להשתנות.',
					shows: 'טוב הלב מתחיל עוד לפני הסוף.'
				},
				{
					moment: 'בסוף היא נותנת לו עשרה דולרים לנעליים, והוא בקושי מצליח להגיד תודה.',
					shows: 'הסוף: טוב הלב שלה נגע בו עמוק.'
				}
			],
			starters: [
				'The story teaches us that …',
				'We see this when …',
				'At the end, …',
				'This suggests that …'
			],
			build: [
				{
					role: 'answer',
					text: 'The story teaches us that kindness and trust can help someone make better choices. '
				},
				{
					role: 'detail',
					text: 'Mrs. Jones gives Roger food and treats him as a person who can change. '
				},
				{
					role: 'detail',
					text: 'At the end, she gives him ten dollars for his shoes, and he is so moved that he struggles to express his thanks. '
				},
				{
					role: 'explain',
					text: 'His reaction suggests that her kindness has made a strong impression on him.'
				}
			],
			trap: 'לא כותבים שרוג׳ר לעולם לא יגנוב שוב. הסיפור נגמר בדלת, לא בעתיד שלו.'
		}
	]
};
