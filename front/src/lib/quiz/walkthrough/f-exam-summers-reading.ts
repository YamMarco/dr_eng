import type { LitWalkthrough } from './literature.ts';

// Guided solution of f-exam-summers-reading (Bernard Malamud, Module F).
export const fExamSummersReadingWalkthrough: LitWalkthrough = {
	quizId: 'f-exam-summers-reading',
	questions: [
		{
			hebrew:
				'ג׳ורג׳ חולם על חיים טובים יותר, אבל ההתנהגות שלו מונעת ממנו להגשים אותם. תארו את האישיות שלו בתחילת הסיפור והסבירו מה מונע ממנו לשפר את חייו.',
			parts: ['תכונת אופי של ג׳ורג׳', 'מה מונע ממנו להתקדם'],
			words: [
				['ambitious', 'שאפתן'],
				['self-discipline', 'משמעת עצמית'],
				['prevent', 'למנוע']
			],
			recall: [
				{
					moment: 'הוא חולם על עבודה טובה, חברה ובית נוח, אבל כמעט לא עושה דבר כדי להשיג אותם.',
					shows: 'פער בין חלומות למעשים.'
				},
				{
					moment: 'הוא עזב את התיכון, ואת רוב הקיץ הוא מעביר בלי לעשות כלום.',
					shows: 'חסרים לו מוטיבציה ומשמעת עצמית.'
				}
			],
			starters: [
				'At the beginning, George is …',
				'Although he wants …, he …',
				'For example, …',
				'This shows that …'
			],
			build: [
				{ role: 'answer', text: 'George is ambitious but lacks motivation and self-discipline. ' },
				{
					role: 'detail',
					text: 'He dreams of having a good job, a girlfriend and a comfortable home, yet he does little to achieve these goals. '
				},
				{
					role: 'detail',
					text: 'He drops out of school because he dislikes its rules and the teachers’ treatment of him. Instead of actively improving his education, he spends much of his summer doing very little. '
				},
				{
					role: 'explain',
					text: 'His behaviour reveals a contradiction between his ambitions and actions.'
				}
			],
			trap: 'מתארים תכונת אופי, לא רק חלום. מסבירים מה ג׳ורג׳ עושה, או לא עושה.'
		},
		{
			hebrew:
				'הסבירו במה מר קטנזרה שונה מהאנשים האחרים בשכונה של ג׳ורג׳, ולמה הדעה שלו חשובה לג׳ורג׳.',
			parts: ['במה מר קטנזרה שונה', 'למה הדעה שלו חשובה לג׳ורג׳'],
			words: [
				['value (v.)', 'להעריך'],
				['approval', 'הערכה, אישור']
			],
			recall: [
				{
					moment: 'מר קטנזרה קורא עיתון באופן קבוע.',
					shows: 'הוא סקרן ומעריך ידע.'
				},
				{
					moment: 'הוא שואל את ג׳ורג׳ מה הוא עושה בקיץ.',
					shows: 'אכפת לו מהעתיד של ג׳ורג׳.'
				},
				{
					moment: 'ג׳ורג׳ זוכר שמר קטנזרה היה טוב אליו כשהיה ילד.',
					shows: 'לכן ג׳ורג׳ מכבד אותו ורוצה שיעריך אותו.'
				}
			],
			starters: [
				'Unlike others, Mr. Cattanzara …',
				'One example is …',
				'George values his opinion because …'
			],
			build: [
				{
					role: 'answer',
					text: 'Mr. Cattanzara takes an interest in George’s life and values knowledge. '
				},
				{ role: 'detail', text: 'He regularly reads the newspaper, ' },
				{ role: 'explain', text: 'demonstrating intellectual curiosity. ' },
				{ role: 'detail', text: 'He also asks George about his activities during the summer, ' },
				{ role: 'explain', text: 'showing interest in his future. ' },
				{
					role: 'detail',
					text: 'George remembers that Mr. Cattanzara was kind to him when he was younger. '
				},
				{ role: 'answer', text: 'George therefore respects him and wants to gain his approval.' }
			],
			trap: 'עונים על שני החלקים: גם במה הוא שונה, וגם למה זה חשוב לג׳ורג׳.'
		},
		{
			hebrew:
				'אחרי שג׳ורג׳ אומר למר קטנזרה שהוא קורא מאה ספרים, הוא מרגיש רגשות שונים במהלך הקיץ. תארו שני רגשות והסבירו מה גורם לכל אחד.',
			parts: ['רגש ראשון ומה גרם לו', 'רגש שני ומה גרם לו'],
			words: [
				['proud', 'גאה'],
				['shame', 'בושה'],
				['reputation', 'שם טוב, מוניטין']
			],
			recall: [
				{
					moment: 'השכנים חושבים שהוא קורא מאה ספרים ומתחילים לכבד אותו.',
					shows: 'רגש ראשון: גאווה וביטחון.'
				},
				{
					moment: 'מר קטנזרה מבקש ממנו לנקוב בשם של ספר אחד שקרא, וג׳ורג׳ לא מצליח.',
					shows: 'רגש שני: בושה ופחד, כי הכבוד בנוי על שקר.'
				}
			],
			starters: ['At first, George feels … because …', 'Later, he feels … when …'],
			build: [
				{ role: 'answer', text: 'At first, George feels proud and confident ' },
				{
					role: 'detail',
					text: 'because the neighbours believe he is reading a hundred books. '
				},
				{ role: 'explain', text: 'Their increased respect makes him feel important. ' },
				{
					role: 'answer',
					text: 'Later, he experiences fear and shame because his reputation is based on a lie. '
				},
				{
					role: 'detail',
					text: 'When Mr. Cattanzara asks him to name a book he has read, George cannot answer. '
				},
				{ role: 'explain', text: 'He eventually avoids going outside and facing the neighbours.' }
			],
			trap: 'שני רגשות שונים, ולכל אחד אירוע משלו. רגש אחד בשתי מילים נחשב רגש אחד.'
		},
		{
			hebrew: 'לדעתכם, האם מר קטנזרה הוא מנטור טוב לג׳ורג׳? הסבירו את דעתכם.',
			parts: ['עמדה ברורה: כן, לא, או גם וגם', 'שני מעשים שלו, ואיך הם משפיעים על ג׳ורג׳'],
			words: [
				['mentor', 'מנטור, מדריך'],
				['humiliate', 'להשפיל']
			],
			recall: [
				{
					moment: 'כשהוא מגלה שג׳ורג׳ משקר, הוא מזהיר אותו לא לחזור על הטעויות שלו עצמו.',
					shows: 'הוא מנסה לכוון אותו, לא להעניש.'
				},
				{
					moment: 'בהמשך ג׳ורג׳ מגלה שהשכנים עדיין חושבים שהוא קורא.',
					shows: 'מר קטנזרה שמר על הסוד ונתן לו הזדמנות נוספת.'
				}
			],
			starters: ['In my opinion, …', 'First, …', 'This helps George because …', 'Therefore, …'],
			build: [
				{
					role: 'answer',
					text: 'In my opinion, Mr. Cattanzara is a good mentor because he encourages George without permanently humiliating him. '
				},
				{
					role: 'detail',
					text: 'When he discovers George’s dishonesty, he warns him not to repeat his own mistakes. '
				},
				{
					role: 'detail',
					text: 'Later, George discovers that the neighbours still believe he has been reading. '
				},
				{
					role: 'explain',
					text: 'This suggests that Mr. Cattanzara has protected his reputation and given him another opportunity to improve his life.'
				}
			],
			trap: 'גם עמדה שלילית או מעורבת מתקבלת. מבססים אותה על מעשים, לא רק על תארים.'
		},
		{
			hebrew:
				'בסוף הסיפור ג׳ורג׳ הולך לספרייה ומתחיל לקרוא. איזה מסר על התפתחות אישית ואחריות הסופר מעביר דרך מה שעובר על ג׳ורג׳ ודרך הסוף?',
			parts: ['המסר על התפתחות ואחריות', 'בחירה מוקדמת של ג׳ורג׳ מול מה שהוא עושה בסוף'],
			words: [
				['personal growth', 'התפתחות אישית'],
				['genuine', 'אמיתי'],
				['effort', 'מאמץ']
			],
			recall: [
				{
					moment: 'השקר על מאה הספרים נותן לו כבוד לזמן קצר, אבל לא משנה את חייו.',
					shows: 'כבוד בלי מאמץ לא מחזיק.'
				},
				{
					moment: 'בסוף הוא נכנס לספרייה ומתחיל לקרוא.',
					shows: 'השינוי: מחלום למעשה.'
				}
			],
			starters: [
				'The author suggests that …',
				'Earlier, George …',
				'At the end, he …',
				'The contrast shows that …'
			],
			build: [
				{
					role: 'answer',
					text: 'Malamud communicates the message that personal growth requires responsibility and genuine effort. '
				},
				{
					role: 'detail',
					text: 'Initially, George wants success and respect without working towards his goals. His lie about reading a hundred books temporarily gives him the respect he desires, '
				},
				{ role: 'explain', text: 'but it does not improve his situation. ' },
				{
					role: 'detail',
					text: 'At the end, his decision to enter the library and begin reading '
				},
				{
					role: 'explain',
					text: 'represents an important change. He finally starts turning his ambitions into meaningful action.'
				}
			],
			trap: 'מסבירים את השינוי שבסוף. לא ממציאים מה יקרה לג׳ורג׳ אחר כך.'
		}
	]
};
