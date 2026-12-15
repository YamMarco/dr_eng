import type { QuizNode } from '../types';

// One array literal of every Module F literature exam (same shape as quiz/e/index.ts).
// 5 open questions per work, 20 points each, graded by the module's literature rubric
// (content/rubrics/modules.ts). The texts are read in class, so no passage.
export const fQuizzes: QuizNode[] = [
	{
		id: 'f-exam-summers-reading',
		module: 'f',
		uuid: 'f-t-3071',
		kind: 'assorted',
		titleEn: "A Summer's Reading",
		section: 'f-1',
		options: {
			passThreshold: 0.6,
			durationMinutes: 90,
			warnAtMinutes: 10
		},
		parts: [
			{
				id: 'questions',
				instructionsHe:
					'ענו באנגלית על כל 5 השאלות, 50-80 מילים לכל תשובה. בכל תשובה ענו על כל חלקי השאלה, הביאו שני פרטים שונים מהיצירה והסבירו מה כל פרט מראה. אפשר לנסח במילים שלכם, אין צורך בציטוט.',
				points: 100,
				screens: [
					{
						type: 'writing-task',
						prompt:
							'George dreams of having a better life, but his behaviour often prevents him from achieving his dreams. Describe George’s personality at the beginning of the story and explain what prevents him from improving his life. Support your answer with at least two relevant details from the story.',
						modelAnswer:
							'George is ambitious but lacks motivation and self-discipline. He dreams of having a good job, a girlfriend and a comfortable home, yet he does little to achieve these goals. He drops out of school because he dislikes its rules and the teachers’ treatment of him. Instead of actively improving his education, he spends much of his summer doing very little. His behaviour reveals a contradiction between his ambitions and actions.',
						gradingNotes:
							'Personality and obstacles: ambitions contrasted with passivity; school departure, inactivity or other accurate details. Sample answer (one valid reading, not required wording): George is ambitious but lacks motivation and self-discipline. He dreams of having a good job, a girlfriend and a comfortable home, yet he does little to achieve these goals. He drops out of school because he dislikes its rules and the teachers’ treatment of him. Instead of actively improving his education, he spends much of his summer doing very little. His behaviour reveals a contradiction between his ambitions and actions.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'Explain what makes Mr. Cattanzara different from the other people in George’s neighbourhood and why George values his opinion. Support your answer with at least two relevant details from the story.',
						modelAnswer:
							'Mr. Cattanzara takes an interest in George’s life and values knowledge. He regularly reads the newspaper, demonstrating intellectual curiosity. He also asks George about his activities during the summer, showing interest in his future. George remembers that Mr. Cattanzara was kind to him when he was younger. George therefore respects him and wants to gain his approval.',
						gradingNotes:
							'Distinctiveness and value of opinion: newspaper reading, childhood kindness, interest in George, desire for approval. Sample answer (one valid reading, not required wording): Mr. Cattanzara takes an interest in George’s life and values knowledge. He regularly reads the newspaper, demonstrating intellectual curiosity. He also asks George about his activities during the summer, showing interest in his future. George remembers that Mr. Cattanzara was kind to him when he was younger. George therefore respects him and wants to gain his approval.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'After telling Mr. Cattanzara that he is reading a hundred books, George experiences different emotions throughout the summer. Describe two different emotions and explain what causes them. Support your answer with at least two relevant details from the story.',
						modelAnswer:
							'At first, George feels proud and confident because the neighbours believe he is reading a hundred books. Their increased respect makes him feel important. Later, he experiences fear and shame because his reputation is based on a lie. When Mr. Cattanzara asks him to name a book he has read, George cannot answer. He eventually avoids going outside and facing the neighbours.',
						gradingNotes:
							'Two emotions and their causes: pride/respect, shame/fear after questioning, relief when reputation survives. Sample answer (one valid reading, not required wording): At first, George feels proud and confident because the neighbours believe he is reading a hundred books. Their increased respect makes him feel important. Later, he experiences fear and shame because his reputation is based on a lie. When Mr. Cattanzara asks him to name a book he has read, George cannot answer. He eventually avoids going outside and facing the neighbours.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'In your opinion, is Mr. Cattanzara a good mentor to George? Explain your opinion. Support your answer with at least two relevant details from the story.',
						modelAnswer:
							'In my opinion, Mr. Cattanzara is a good mentor because he encourages George without permanently humiliating him. When he discovers George’s dishonesty, he warns him not to repeat his own mistakes. Later, George discovers that the neighbours still believe he has been reading. This suggests that Mr. Cattanzara has protected his reputation and given him another opportunity to improve his life.',
						gradingNotes:
							'Clear positive, negative or mixed judgment; two relevant actions and explanation of their impact. A negative or qualified evaluation is equally valid if supported by the story. Sample answer (one valid reading, not required wording): In my opinion, Mr. Cattanzara is a good mentor because he encourages George without permanently humiliating him. When he discovers George’s dishonesty, he warns him not to repeat his own mistakes. Later, George discovers that the neighbours still believe he has been reading. This suggests that Mr. Cattanzara has protected his reputation and given him another opportunity to improve his life.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'At the end of the story, George finally goes to the library and begins reading. What message about personal growth and responsibility does the author communicate through George’s experiences and the ending? Support your answer with at least two relevant details from the story.',
						modelAnswer:
							'Malamud communicates the message that personal growth requires responsibility and genuine effort. Initially, George wants success and respect without working towards his goals. His lie about reading a hundred books temporarily gives him the respect he desires, but it does not improve his situation. At the end, his decision to enter the library and begin reading represents an important change. He finally starts turning his ambitions into meaningful action.',
						gradingNotes:
							'Message about growth/responsibility; contrast between false reputation and actual reading, with explanation of ending. Sample answer (one valid reading, not required wording): Malamud communicates the message that personal growth requires responsibility and genuine effort. Initially, George wants success and respect without working towards his goals. His lie about reading a hundred books temporarily gives him the respect he desires, but it does not improve his situation. At the end, his decision to enter the library and begin reading represents an important change. He finally starts turning his ambitions into meaningful action.',
						points: 20,
						minWords: 50,
						maxWords: 80
					}
				]
			}
		]
	},
	{
		id: 'f-exam-know-all',
		module: 'f',
		uuid: 'f-t-5926',
		kind: 'assorted',
		titleEn: 'Mr. Know-All',
		section: 'f-2',
		options: {
			passThreshold: 0.6,
			durationMinutes: 90,
			warnAtMinutes: 10
		},
		parts: [
			{
				id: 'questions',
				instructionsHe:
					'ענו באנגלית על כל 5 השאלות, 50-80 מילים לכל תשובה. בכל תשובה ענו על כל חלקי השאלה, הביאו שני פרטים שונים מהיצירה והסבירו מה כל פרט מראה. אפשר לנסח במילים שלכם, אין צורך בציטוט.',
				points: 100,
				screens: [
					{
						type: 'writing-task',
						prompt:
							'Explain why the narrator dislikes Mr. Kelada before he knows him well. Distinguish between the narrator’s assumptions and Kelada’s actual behaviour. Support your answer with at least two relevant details from the story.',
						modelAnswer:
							'The narrator forms a negative opinion before meeting Kelada, partly because his name does not fit the narrator’s idea of an Englishman. He also judges the luggage and toiletries in their cabin. Later, Kelada’s talkative manner and habit of organizing activities genuinely annoy him. These details show that the narrator’s dislike combines prejudice with irritation at Kelada’s behaviour.',
						gradingNotes:
							'Evidence bank: Name and luggage judgments; passport or nationality assumptions; talkativeness; organizing shipboard activities. Sample answer (one valid reading, not required wording): The narrator forms a negative opinion before meeting Kelada, partly because his name does not fit the narrator’s idea of an Englishman. He also judges the luggage and toiletries in their cabin. Later, Kelada’s talkative manner and habit of organizing activities genuinely annoy him. These details show that the narrator’s dislike combines prejudice with irritation at Kelada’s behaviour.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'Why does the nickname Mr. Know-All suit Kelada during most of the voyage? Explain how his personality contributes to the conflict with Mr. Ramsay. Support your answer with at least two relevant details from the story.',
						modelAnswer:
							'Kelada is sociable and confident, but he often insists that he knows more than others. He participates in many activities and dominates conversations. Ramsay is also argumentative and challenges Kelada’s claim about the value of Mrs. Ramsay’s pearls. Their competing desire to be right leads to a hundred-dollar bet, turning an ordinary discussion into a personal conflict.',
						gradingNotes:
							'Evidence bank: Dominates discussions; organizes activities; Ramsay challenges expertise; bet over pearls. Sample answer (one valid reading, not required wording): Kelada is sociable and confident, but he often insists that he knows more than others. He participates in many activities and dominates conversations. Ramsay is also argumentative and challenges Kelada’s claim about the value of Mrs. Ramsay’s pearls. Their competing desire to be right leads to a hundred-dollar bet, turning an ordinary discussion into a personal conflict.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'Explain why Kelada changes his answer about Mrs. Ramsay’s pearls. What does his decision reveal about his values? Support your answer with at least two relevant details from the story.',
						modelAnswer:
							'Kelada recognizes the pearls as genuine, but notices Mrs. Ramsay’s frightened expression as he examines them. He realizes that revealing their value could expose a private secret to her husband. He therefore claims that the pearls are imitation and pays Ramsay the hundred dollars. By accepting public embarrassment rather than exposing her, Kelada demonstrates compassion and discretion, even at the cost of his reputation.',
						gradingNotes:
							'Evidence bank: His expertise; her frightened expression; declares imitation; pays bet; public embarrassment. Do not require an affair as a proven fact. Sample answer (one valid reading, not required wording): Kelada recognizes the pearls as genuine, but notices Mrs. Ramsay’s frightened expression as he examines them. He realizes that revealing their value could expose a private secret to her husband. He therefore claims that the pearls are imitation and pays Ramsay the hundred dollars. By accepting public embarrassment rather than exposing her, Kelada demonstrates compassion and discretion, even at the cost of his reputation.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'How does the narrator’s attitude towards Kelada change by the end of the story? Explain what leads to this change. Support your answer with at least two relevant details from the story.',
						modelAnswer:
							'At first, the narrator dislikes Kelada and judges him by his name and manners. After the argument, an envelope containing a hundred-dollar note is slipped under their cabin door. Kelada’s response makes the narrator understand that he deliberately lost the bet to protect Mrs. Ramsay. The narrator admits that he does not entirely dislike Kelada. His change suggests that witnessing moral courage challenges his earlier prejudices, although it does not necessarily eliminate them.',
						gradingNotes:
							'Evidence bank: Initial dislike; envelope and returned money; private conversation; qualified final change. Sample answer (one valid reading, not required wording): At first, the narrator dislikes Kelada and judges him by his name and manners. After the argument, an envelope containing a hundred-dollar note is slipped under their cabin door. Kelada’s response makes the narrator understand that he deliberately lost the bet to protect Mrs. Ramsay. The narrator admits that he does not entirely dislike Kelada. His change suggests that witnessing moral courage challenges his earlier prejudices, although it does not necessarily eliminate them.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'What message does the story communicate about judging people? Explain how the contrast between appearances and reality develops this message. Support your answer with at least two relevant details from the story.',
						modelAnswer:
							'The story suggests that outward appearances and social impressions can hide a person’s true character. The narrator initially sees Kelada as an irritating, boastful outsider, yet Kelada proves considerate when he sacrifices his pride to protect Mrs. Ramsay. The pearls provide another contrast: they appear to be cheap imitations after Kelada’s announcement, although the ending strongly suggests that they are genuine. Both contrasts encourage readers to reconsider easy judgments.',
						gradingNotes:
							'Evidence bank: Initial impressions versus moral action; pearl appearance versus inferred reality; narrator’s changed attitude. Sample answer (one valid reading, not required wording): The story suggests that outward appearances and social impressions can hide a person’s true character. The narrator initially sees Kelada as an irritating, boastful outsider, yet Kelada proves considerate when he sacrifices his pride to protect Mrs. Ramsay. The pearls provide another contrast: they appear to be cheap imitations after Kelada’s announcement, although the ending strongly suggests that they are genuine. Both contrasts encourage readers to reconsider easy judgments.',
						points: 20,
						minWords: 50,
						maxWords: 80
					}
				]
			}
		]
	},
	{
		id: 'f-exam-road-not-taken',
		module: 'f',
		uuid: 'f-t-1488',
		kind: 'assorted',
		titleEn: 'The Road Not Taken',
		options: {
			passThreshold: 0.6,
			durationMinutes: 90,
			warnAtMinutes: 10
		},
		parts: [
			{
				id: 'questions',
				instructionsHe:
					'ענו באנגלית על כל 5 השאלות, 50-80 מילים לכל תשובה. בכל תשובה ענו על כל חלקי השאלה, הביאו שני פרטים שונים מהיצירה והסבירו מה כל פרט מראה. אפשר לנסח במילים שלכם, אין צורך בציטוט.',
				points: 100,
				screens: [
					{
						type: 'writing-task',
						prompt:
							'Describe the speaker’s dilemma in the first stanza. Explain why making a decision is difficult for the speaker.',
						modelAnswer:
							'The speaker has to choose between two paths in a forest but cannot travel both. The speaker stands for a long time and looks down one path until it bends out of sight. These details show that the decision is difficult because the speaker cannot fully know what lies ahead and must give up one possibility.',
						gradingNotes:
							'Evidence bank: One traveler cannot take both; long hesitation; looking toward the bend; limited view. Marking note: Explain uncertainty or reluctance; do not require a particular emotion. Sample answer (one valid reading, not required wording): The speaker has to choose between two paths in a forest but cannot travel both. The speaker stands for a long time and looks down one path until it bends out of sight. These details show that the decision is difficult because the speaker cannot fully know what lies ahead and must give up one possibility.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'How does the speaker compare the two roads in stanzas two and three? Explain why the choice is not as simple as it first appears.',
						modelAnswer:
							'At first the second road seems to have more grass and appears less used. However, the speaker then admits that the roads have been worn almost equally. Both are covered with leaves that have not been darkened by footsteps that morning. The choice is difficult because neither road is clearly better or truly less traveled at that moment.',
						gradingNotes:
							'Evidence bank: Grass; initial impression of less wear; approximately equal wear; similar fresh leaves. Marking note: Do not accept an unqualified claim that the second road was objectively much less traveled. Sample answer (one valid reading, not required wording): At first the second road seems to have more grass and appears less used. However, the speaker then admits that the roads have been worn almost equally. Both are covered with leaves that have not been darkened by footsteps that morning. The choice is difficult because neither road is clearly better or truly less traveled at that moment.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'What do the roads represent beyond the literal walk in the woods? Explain how the speaker’s situation illustrates this symbolic meaning.',
						modelAnswer:
							'The roads symbolize different choices in life. Just as the speaker cannot follow both paths, people sometimes have to choose one opportunity and leave another behind. The speaker cannot see beyond the bend and doubts returning to the first road. These details suggest that people cannot always predict the results of decisions or undo them later.',
						gradingNotes:
							'Evidence bank: Two paths; limited visibility; inability to travel both; one path leading to another; doubt of return. Marking note: Accept choices about identity, future, opportunities or life direction if grounded in the poem. Sample answer (one valid reading, not required wording): The roads symbolize different choices in life. Just as the speaker cannot follow both paths, people sometimes have to choose one opportunity and leave another behind. The speaker cannot see beyond the bend and doubts returning to the first road. These details suggest that people cannot always predict the results of decisions or undo them later.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'What might the speaker’s sigh in the final stanza express? Present your interpretation and explain why it is reasonable.',
						modelAnswer:
							'The sigh may express regret or nostalgia about the opportunity the speaker did not take. Earlier, the speaker is sorry about being unable to travel both roads and doubts ever returning to the first. These details support a feeling of loss. However, the sigh could also express satisfaction or mixed feelings; the poem does not specify the emotion.',
						gradingNotes:
							'Evidence bank: Initial sorrow; doubt of return; imagined future recollection; claim that the choice made a difference. Marking note: Accept satisfaction, regret, nostalgia, relief or mixed feelings with evidence. Do not require regret. Sample answer (one valid reading, not required wording): The sigh may express regret or nostalgia about the opportunity the speaker did not take. Earlier, the speaker is sorry about being unable to travel both roads and doubts ever returning to the first. These details support a feeling of loss. However, the sigh could also express satisfaction or mixed feelings; the poem does not specify the emotion.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'What message about choices and their consequences does the poem communicate? Explain how the final stanza helps develop this message.',
						modelAnswer:
							'The poem suggests that choices shape our lives, even when we cannot predict their results. The speaker doubts returning because one path leads to another. In the final stanza, the speaker imagines describing the chosen road as less traveled and saying that the choice made a difference. This may also suggest that people give meaning to their decisions when they look back on them.',
						gradingNotes:
							'Evidence bank: Doubt of return; paths leading onward; imagined future account; difference; earlier similarity of roads. Marking note: Accept independence or consequences as themes when qualified and supported; the difference is not explicitly good or bad. Sample answer (one valid reading, not required wording): The poem suggests that choices shape our lives, even when we cannot predict their results. The speaker doubts returning because one path leads to another. In the final stanza, the speaker imagines describing the chosen road as less traveled and saying that the choice made a difference. This may also suggest that people give meaning to their decisions when they look back on them.',
						points: 20,
						minWords: 50,
						maxWords: 80
					}
				]
			}
		]
	},
	{
		id: 'f-exam-intro-poetry',
		module: 'f',
		uuid: 'f-t-7639',
		kind: 'assorted',
		titleEn: 'Introduction to Poetry',
		options: {
			passThreshold: 0.6,
			durationMinutes: 90,
			warnAtMinutes: 10
		},
		parts: [
			{
				id: 'questions',
				instructionsHe:
					'ענו באנגלית על כל 5 השאלות, 50-80 מילים לכל תשובה. בכל תשובה ענו על כל חלקי השאלה, הביאו שני פרטים שונים מהיצירה והסבירו מה כל פרט מראה. אפשר לנסח במילים שלכם, אין צורך בציטוט.',
				points: 100,
				screens: [
					{
						type: 'writing-task',
						prompt:
							'How does the speaker want students to approach a poem? Explain using two images from the poem.',
						modelAnswer:
							'The speaker wants students to explore poetry with curiosity and patience. The image of holding a poem up to light suggests looking closely at its different qualities. Listening to a hive suggests paying attention to sound. Both images encourage an active experience rather than an immediate search for a fixed answer.',
						gradingNotes:
							'Pitfall: Do not just list images; explain their meaning. Sample answer (one valid reading, not required wording): The speaker wants students to explore poetry with curiosity and patience. The image of holding a poem up to light suggests looking closely at its different qualities. Listening to a hive suggests paying attention to sound. Both images encourage an active experience rather than an immediate search for a fixed answer.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'Explain what the mouse and the dark room suggest about discovering meaning in poetry.',
						modelAnswer:
							'The mouse exploring a poem suggests experimentation and discovery. The reader searching for a light switch in a room suggests that understanding may take time and effort. Together, the images present reading as a process in which the reader explores an unfamiliar space.',
						gradingNotes:
							'Pitfall: Do not treat the images as literal events. Sample answer (one valid reading, not required wording): The mouse exploring a poem suggests experimentation and discovery. The reader searching for a light switch in a room suggests that understanding may take time and effort. Together, the images present reading as a process in which the reader explores an unfamiliar space.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'Compare the speaker’s attitude to poetry with the students’ attitude at the end.',
						modelAnswer:
							'The speaker sees poetry as something to enjoy and explore, as shown by the playful image of waterskiing. The students, however, want to extract a definite meaning, represented by tying the poem to a chair and beating it. The contrast shows that forcing an answer can destroy the pleasure of reading.',
						gradingNotes:
							'Pitfall: Discuss both attitudes, not just one. Sample answer (one valid reading, not required wording): The speaker sees poetry as something to enjoy and explore, as shown by the playful image of waterskiing. The students, however, want to extract a definite meaning, represented by tying the poem to a chair and beating it. The contrast shows that forcing an answer can destroy the pleasure of reading.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt: 'Why does the speaker use violent images near the end? Explain their effect.',
						modelAnswer:
							'The violent images make the students’ approach seem absurd and harmful. They imagine restraining a poem and attacking it to obtain an answer. This exaggeration contrasts with the earlier playful activities and emphasizes the danger of treating interpretation as an interrogation.',
						gradingNotes:
							'Pitfall: Do not claim that the students literally hurt a person. Sample answer (one valid reading, not required wording): The violent images make the students’ approach seem absurd and harmful. They imagine restraining a poem and attacking it to obtain an answer. This exaggeration contrasts with the earlier playful activities and emphasizes the danger of treating interpretation as an interrogation.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'What message about reading poetry do you find most important? Justify your interpretation.',
						modelAnswer:
							'The poem suggests that understanding poetry involves curiosity and enjoyment, not simply finding one answer. Listening to a poem and exploring it like a room encourage discovery. The aggressive ending warns against forcing meaning. Interpretation is valuable when readers remain open to the experience of the poem.',
						gradingNotes:
							'Pitfall: Do not say that poems have no meaning at all. Sample answer (one valid reading, not required wording): The poem suggests that understanding poetry involves curiosity and enjoyment, not simply finding one answer. Listening to a poem and exploring it like a room encourage discovery. The aggressive ending warns against forcing meaning. Interpretation is valuable when readers remain open to the experience of the poem.',
						points: 20,
						minWords: 50,
						maxWords: 80
					}
				]
			}
		]
	},
	{
		id: 'f-exam-as-i-grew-older',
		module: 'f',
		uuid: 'f-t-2250',
		kind: 'assorted',
		titleEn: 'As I Grew Older',
		options: {
			passThreshold: 0.6,
			durationMinutes: 90,
			warnAtMinutes: 10
		},
		parts: [
			{
				id: 'questions',
				instructionsHe:
					'ענו באנגלית על כל 5 השאלות, 50-80 מילים לכל תשובה. בכל תשובה ענו על כל חלקי השאלה, הביאו שני פרטים שונים מהיצירה והסבירו מה כל פרט מראה. אפשר לנסח במילים שלכם, אין צורך בציטוט.',
				points: 100,
				screens: [
					{
						type: 'writing-task',
						prompt:
							'Describe the speaker’s dream at the beginning and explain what happens to it as he grows older.',
						modelAnswer:
							'At first, the dream is bright and hopeful, compared to the sun. As the speaker grows older, a wall rises between him and the dream, leaving him in darkness. These images show how an originally clear hope becomes difficult to reach because of barriers in his life.',
						gradingNotes:
							'Pitfall: Do not invent a specific job or personal ambition. Sample answer (one valid reading, not required wording): At first, the dream is bright and hopeful, compared to the sun. As the speaker grows older, a wall rises between him and the dream, leaving him in darkness. These images show how an originally clear hope becomes difficult to reach because of barriers in his life.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'What does the wall symbolize? Explain how the poem connects it to racial discrimination.',
						modelAnswer:
							'The wall represents barriers that prevent the speaker from fulfilling his dream. His explicit reference to being Black connects these barriers with racism. The growing wall blocks the light and leaves him in shadow, illustrating how discrimination limits opportunities and hope.',
						gradingNotes:
							'Pitfall: Do not describe the wall only as a physical object. Sample answer (one valid reading, not required wording): The wall represents barriers that prevent the speaker from fulfilling his dream. His explicit reference to being Black connects these barriers with racism. The growing wall blocks the light and leaves him in shadow, illustrating how discrimination limits opportunities and hope.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt: 'Explain how the images of light and darkness develop the meaning of the poem.',
						modelAnswer:
							'Light represents hope and the possibility of fulfilling a dream, while darkness suggests the loss of opportunity. The rising wall blocks the original sunlight. Near the end, the speaker imagines breaking the darkness into many lights, expressing renewed hope and a desire to overcome oppression.',
						gradingNotes:
							'Pitfall: Explain the images rather than simply naming them. Sample answer (one valid reading, not required wording): Light represents hope and the possibility of fulfilling a dream, while darkness suggests the loss of opportunity. The rising wall blocks the original sunlight. Near the end, the speaker imagines breaking the darkness into many lights, expressing renewed hope and a desire to overcome oppression.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'How does the speaker’s attitude change by the end? Explain the importance of his hands.',
						modelAnswer:
							'The speaker moves from feeling trapped in shadow to expressing determination. At the end, he calls on his hands to break through the wall and shatter the darkness. The hands symbolize his ability to act. The ending expresses resistance and renewed hope, although it does not prove that he has already succeeded.',
						gradingNotes:
							'Pitfall: Do not claim the wall has already been broken. Sample answer (one valid reading, not required wording): The speaker moves from feeling trapped in shadow to expressing determination. At the end, he calls on his hands to break through the wall and shatter the darkness. The hands symbolize his ability to act. The ending expresses resistance and renewed hope, although it does not prove that he has already succeeded.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'What message does the poem communicate about dreams and injustice? Justify your interpretation.',
						modelAnswer:
							'The poem shows that injustice can prevent people from pursuing their dreams, but it also expresses the importance of resistance. The wall grows until it blocks the speaker’s bright dream, illustrating the power of racial barriers. His final call to break the wall expresses determination to reclaim hope and opportunity.',
						gradingNotes:
							'Pitfall: Do not reduce the poem to a general message about hard work; address injustice. Sample answer (one valid reading, not required wording): The poem shows that injustice can prevent people from pursuing their dreams, but it also expresses the importance of resistance. The wall grows until it blocks the speaker’s bright dream, illustrating the power of racial barriers. His final call to break the wall expresses determination to reclaim hope and opportunity.',
						points: 20,
						minWords: 50,
						maxWords: 80
					}
				]
			}
		]
	},
	{
		id: 'f-exam-split-cherry-tree',
		module: 'f',
		uuid: 'f-t-9413',
		kind: 'assorted',
		titleEn: 'The Split Cherry Tree',
		options: {
			passThreshold: 0.6,
			durationMinutes: 90,
			warnAtMinutes: 10
		},
		parts: [
			{
				id: 'questions',
				instructionsHe:
					'ענו באנגלית על כל 5 השאלות, 50-80 מילים לכל תשובה. בכל תשובה ענו על כל חלקי השאלה, הביאו שני פרטים שונים מהיצירה והסבירו מה כל פרט מראה. אפשר לנסח במילים שלכם, אין צורך בציטוט.',
				points: 100,
				screens: [
					{
						type: 'writing-task',
						prompt: 'Why does Dave stay after school, and why does this create a conflict at home?',
						modelAnswer:
							'Dave and five other boys damage a cherry tree during a school biology trip. Each owes a dollar, but Dave cannot pay immediately, so Professor Herbert requires him to work after school. Dave returns home late and is late for his usual farm duties, which makes Pa angry.',
						gradingNotes:
							'Pitfall: Do not suggest Dave broke the tree alone. Sample answer (one valid reading, not required wording): Dave and five other boys damage a cherry tree during a school biology trip. Each owes a dollar, but Dave cannot pay immediately, so Professor Herbert requires him to work after school. Dave returns home late and is late for his usual farm duties, which makes Pa angry.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'Compare Pa’s idea of education at the beginning with Professor Herbert’s approach.',
						modelAnswer:
							'Pa initially believes school should teach basic skills such as reading and arithmetic. He does not understand why students climb trees on a biology trip. Professor Herbert teaches through practical experiences, including observation of living things and the microscope. Their disagreement reflects different generations and ideas about useful knowledge.',
						gradingNotes:
							'Pitfall: Do not describe Pa as stupid; explain his background. Sample answer (one valid reading, not required wording): Pa initially believes school should teach basic skills such as reading and arithmetic. He does not understand why students climb trees on a biology trip. Professor Herbert teaches through practical experiences, including observation of living things and the microscope. Their disagreement reflects different generations and ideas about useful knowledge.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt: 'How does Professor Herbert help Pa change his opinion about the school?',
						modelAnswer:
							'Professor Herbert responds to Pa calmly and invites him to experience the school rather than arguing with him. He shows Pa bacteria through a microscope, introducing knowledge Pa has never encountered. These experiences help Pa understand the value of modern education and reconsider his earlier criticism.',
						gradingNotes:
							'Pitfall: Explain how the experience causes the change. Sample answer (one valid reading, not required wording): Professor Herbert responds to Pa calmly and invites him to experience the school rather than arguing with him. He shows Pa bacteria through a microscope, introducing knowledge Pa has never encountered. These experiences help Pa understand the value of modern education and reconsider his earlier criticism.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt: 'What does Pa’s behaviour at the end reveal about his values?',
						modelAnswer:
							'Pa insists that Dave pay his debt through work and helps him complete the task. He also encourages Dave to continue his education, recognizing that the world has changed. These actions show that Pa values honesty, responsibility and hard work, while being willing to learn and revise his own opinions.',
						gradingNotes:
							'Pitfall: Do not claim Pa rejects his traditional values completely. Sample answer (one valid reading, not required wording): Pa insists that Dave pay his debt through work and helps him complete the task. He also encourages Dave to continue his education, recognizing that the world has changed. These actions show that Pa values honesty, responsibility and hard work, while being willing to learn and revise his own opinions.',
						points: 20,
						minWords: 50,
						maxWords: 80
					},
					{
						type: 'writing-task',
						prompt:
							'What message does the story communicate about learning from people who are different from us?',
						modelAnswer:
							'The story suggests that education involves mutual respect and openness. Pa learns from Professor Herbert when he observes modern science at school. Professor Herbert also encounters Pa’s concern for living creatures when Pa objects to killing a snake. Their relationship shows that people with different backgrounds can learn from each other without abandoning their values.',
						gradingNotes:
							'Pitfall: Do not present learning as a one-way process. Sample answer (one valid reading, not required wording): The story suggests that education involves mutual respect and openness. Pa learns from Professor Herbert when he observes modern science at school. Professor Herbert also encounters Pa’s concern for living creatures when Pa objects to killing a snake. Their relationship shows that people with different backgrounds can learn from each other without abandoning their values.',
						points: 20,
						minWords: 50,
						maxWords: 80
					}
				]
			}
		]
	}
];
