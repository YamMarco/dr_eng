import type { QuizNode } from '../types';

// One array literal of every Module D literature exam (same shape as quiz/e/index.ts).
// 5 open questions per work, 20 points each, graded by the module's literature rubric
// (content/rubrics/modules.ts). The texts are read in class, so no passage.
export const dQuizzes: QuizNode[] = [
	{
		id: 'd-exam-thank-you-maam',
		module: 'd',
		uuid: 'd-t-4183',
		kind: 'assorted',
		titleEn: "Thank You, Ma'am",
		section: 'd-4',
		options: {
			passThreshold: 0.6,
			durationMinutes: 60,
			warnAtMinutes: 10
		},
		parts: [
			{
				id: 'questions',
				instructionsHe:
					'ענו באנגלית על כל 5 השאלות, 40-60 מילים לכל תשובה. בכל תשובה ענו על כל חלקי השאלה, הביאו שני פרטים שונים מהיצירה והסבירו מה כל פרט מראה. אפשר לנסח במילים שלכם, אין צורך בציטוט.',
				points: 100,
				screens: [
					{
						type: 'writing-task',
						prompt:
							'Why does Roger try to steal Mrs. Jones’s purse? What does his behaviour at the beginning tell us about him? Support your answer with at least two details from the story.',
						modelAnswer:
							'Roger tries to steal Mrs. Jones’s purse because he wants a pair of blue suede shoes. Instead of finding an honest way to get them, he tries to take her money. He runs up behind her and pulls at her purse, but he falls when the strap breaks. His actions suggest that he is impulsive and makes poor choices.',
						gradingNotes:
							'Reason: blue suede shoes; inference: impulsive, irresponsible or desperate for something he wants. Evidence: attempts to snatch purse; later admits his desire for shoes; falls when strap breaks. Do not assume he is homeless or a habitual thief. Sample answer (one valid reading, not required wording): Roger tries to steal Mrs. Jones’s purse because he wants a pair of blue suede shoes. Instead of finding an honest way to get them, he tries to take her money. He runs up behind her and pulls at her purse, but he falls when the strap breaks. His actions suggest that he is impulsive and makes poor choices.',
						points: 20,
						minWords: 40,
						maxWords: 60
					},
					{
						type: 'writing-task',
						prompt:
							'Mrs. Jones is both strict and kind. Explain how she shows these two sides of her personality. Support your answer with at least two details from the story.',
						modelAnswer:
							'Mrs. Jones is strict because she stops Roger after he tries to steal her purse and takes him home. She tells him to wash his face and makes it clear that stealing is wrong. However, she is also kind. She gives him a meal and later gives him money for the shoes he wants. She helps him instead of simply punishing him.',
						gradingNotes:
							'Explain both traits. Firmness: restrains him, takes him home, tells him to wash his face or warns him not to steal. Kindness: feeds him, shares her past, gives ten dollars. At least one distinct detail for each side. Sample answer (one valid reading, not required wording): Mrs. Jones is strict because she stops Roger after he tries to steal her purse and takes him home. She tells him to wash his face and makes it clear that stealing is wrong. However, she is also kind. She gives him a meal and later gives him money for the shoes he wants. She helps him instead of simply punishing him.',
						points: 20,
						minWords: 40,
						maxWords: 60
					},
					{
						type: 'writing-task',
						prompt:
							'How does Roger’s behaviour change during his visit to Mrs. Jones’s home? Explain what may cause this change. Support your answer with at least two details from the story.',
						modelAnswer:
							'At first, Roger wants to escape from Mrs. Jones. Later, when he has a chance to leave through the open door, he stays. He also sits where she can see him because he does not want her to distrust him. Her kindness and trust seem to encourage him to behave differently. He begins to care about what she thinks of him.',
						gradingNotes:
							'Contrast initial wish to escape with later voluntary choices; connect change to kindness, trust or desire to earn respect. Evidence: open door, staying, sitting in view, offering to go to the store. No claim that his entire future is known. Sample answer (one valid reading, not required wording): At first, Roger wants to escape from Mrs. Jones. Later, when he has a chance to leave through the open door, he stays. He also sits where she can see him because he does not want her to distrust him. Her kindness and trust seem to encourage him to behave differently. He begins to care about what she thinks of him.',
						points: 20,
						minWords: 40,
						maxWords: 60
					},
					{
						type: 'writing-task',
						prompt:
							'Do you think Mrs. Jones makes the right decision by helping Roger instead of reporting him to the police? Explain your opinion. Support your answer with at least two details from the story.',
						modelAnswer:
							'In my opinion, Mrs. Jones makes the right decision because she gives Roger a chance to learn from his mistake. She treats him with respect by giving him food and speaking to him about her own past. She also trusts him when he could run away. Roger stays and tries to show that he deserves her trust. Her actions seem to have a positive effect on him.',
						gradingNotes:
							'Accept yes, no or qualified positions. Require clear opinion and two relevant story details linked to reasoning. A critical response might cite the theft attempt and the risks of taking a stranger home; avoid invented consequences or assuming police were called. Sample answer (one valid reading, not required wording): In my opinion, Mrs. Jones makes the right decision because she gives Roger a chance to learn from his mistake. She treats him with respect by giving him food and speaking to him about her own past. She also trusts him when he could run away. Roger stays and tries to show that he deserves her trust. Her actions seem to have a positive effect on him.',
						points: 20,
						minWords: 40,
						maxWords: 60
					},
					{
						type: 'writing-task',
						prompt:
							'What does the story teach us about the power of kindness and trust? Explain how the ending helps communicate this message. Support your answer with at least two details from the story.',
						modelAnswer:
							'The story teaches us that kindness and trust can help someone make better choices. Mrs. Jones gives Roger food and treats him as a person who can change. At the end, she gives him ten dollars for his shoes, and he is so moved that he struggles to express his thanks. His reaction suggests that her kindness has made a strong impression on him.',
						gradingNotes:
							'Theme: kindness and trust can encourage change, dignity or responsibility. Evidence: meal, trust around purse, money, warning, final difficulty expressing gratitude. Explain ending; do not state that Roger definitely never steals again. Sample answer (one valid reading, not required wording): The story teaches us that kindness and trust can help someone make better choices. Mrs. Jones gives Roger food and treats him as a person who can change. At the end, she gives him ten dollars for his shoes, and he is so moved that he struggles to express his thanks. His reaction suggests that her kindness has made a strong impression on him.',
						points: 20,
						minWords: 40,
						maxWords: 60
					}
				]
			}
		]
	},
	{
		id: 'd-exam-split-cherry-tree',
		module: 'd',
		uuid: 'd-t-7520',
		kind: 'assorted',
		titleEn: 'The Split Cherry Tree',
		options: {
			passThreshold: 0.6,
			durationMinutes: 60,
			warnAtMinutes: 10
		},
		parts: [
			{
				id: 'questions',
				instructionsHe:
					'ענו באנגלית על כל 5 השאלות, 40-60 מילים לכל תשובה. בכל תשובה ענו על כל חלקי השאלה, הביאו שני פרטים שונים מהיצירה והסבירו מה כל פרט מראה. אפשר לנסח במילים שלכם, אין צורך בציטוט.',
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
						minWords: 40,
						maxWords: 60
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
						minWords: 40,
						maxWords: 60
					},
					{
						type: 'writing-task',
						prompt: 'How does Professor Herbert help Pa change his opinion about the school?',
						modelAnswer:
							'Professor Herbert responds to Pa calmly and invites him to experience the school rather than arguing with him. He shows Pa bacteria through a microscope, introducing knowledge Pa has never encountered. These experiences help Pa understand the value of modern education and reconsider his earlier criticism.',
						gradingNotes:
							'Pitfall: Explain how the experience causes the change. Sample answer (one valid reading, not required wording): Professor Herbert responds to Pa calmly and invites him to experience the school rather than arguing with him. He shows Pa bacteria through a microscope, introducing knowledge Pa has never encountered. These experiences help Pa understand the value of modern education and reconsider his earlier criticism.',
						points: 20,
						minWords: 40,
						maxWords: 60
					},
					{
						type: 'writing-task',
						prompt: 'What does Pa’s behaviour at the end reveal about his values?',
						modelAnswer:
							'Pa insists that Dave pay his debt through work and helps him complete the task. He also encourages Dave to continue his education, recognizing that the world has changed. These actions show that Pa values honesty, responsibility and hard work, while being willing to learn and revise his own opinions.',
						gradingNotes:
							'Pitfall: Do not claim Pa rejects his traditional values completely. Sample answer (one valid reading, not required wording): Pa insists that Dave pay his debt through work and helps him complete the task. He also encourages Dave to continue his education, recognizing that the world has changed. These actions show that Pa values honesty, responsibility and hard work, while being willing to learn and revise his own opinions.',
						points: 20,
						minWords: 40,
						maxWords: 60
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
						minWords: 40,
						maxWords: 60
					}
				]
			}
		]
	},
	{
		id: 'd-exam-as-i-grew-older',
		module: 'd',
		uuid: 'd-t-2964',
		kind: 'assorted',
		titleEn: 'As I Grew Older',
		section: 'd-5',
		options: {
			passThreshold: 0.6,
			durationMinutes: 60,
			warnAtMinutes: 10
		},
		parts: [
			{
				id: 'questions',
				instructionsHe:
					'ענו באנגלית על כל 5 השאלות, 40-60 מילים לכל תשובה. בכל תשובה ענו על כל חלקי השאלה, הביאו שני פרטים שונים מהיצירה והסבירו מה כל פרט מראה. אפשר לנסח במילים שלכם, אין צורך בציטוט.',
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
						minWords: 40,
						maxWords: 60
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
						minWords: 40,
						maxWords: 60
					},
					{
						type: 'writing-task',
						prompt: 'Explain how the images of light and darkness develop the meaning of the poem.',
						modelAnswer:
							'Light represents hope and the possibility of fulfilling a dream, while darkness suggests the loss of opportunity. The rising wall blocks the original sunlight. Near the end, the speaker imagines breaking the darkness into many lights, expressing renewed hope and a desire to overcome oppression.',
						gradingNotes:
							'Pitfall: Explain the images rather than simply naming them. Sample answer (one valid reading, not required wording): Light represents hope and the possibility of fulfilling a dream, while darkness suggests the loss of opportunity. The rising wall blocks the original sunlight. Near the end, the speaker imagines breaking the darkness into many lights, expressing renewed hope and a desire to overcome oppression.',
						points: 20,
						minWords: 40,
						maxWords: 60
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
						minWords: 40,
						maxWords: 60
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
						minWords: 40,
						maxWords: 60
					}
				]
			}
		]
	},
	{
		id: 'd-exam-road-not-taken',
		module: 'd',
		uuid: 'd-t-6315',
		kind: 'assorted',
		titleEn: 'The Road Not Taken',
		section: 'd-1',
		options: {
			passThreshold: 0.6,
			durationMinutes: 60,
			warnAtMinutes: 10
		},
		parts: [
			{
				id: 'questions',
				instructionsHe:
					'ענו באנגלית על כל 5 השאלות, 40-60 מילים לכל תשובה. בכל תשובה ענו על כל חלקי השאלה, הביאו שני פרטים שונים מהיצירה והסבירו מה כל פרט מראה. אפשר לנסח במילים שלכם, אין צורך בציטוט.',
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
						minWords: 40,
						maxWords: 60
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
						minWords: 40,
						maxWords: 60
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
						minWords: 40,
						maxWords: 60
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
						minWords: 40,
						maxWords: 60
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
						minWords: 40,
						maxWords: 60
					}
				]
			}
		]
	},
	{
		id: 'd-exam-intro-poetry',
		module: 'd',
		uuid: 'd-t-8847',
		kind: 'assorted',
		titleEn: 'Introduction to Poetry',
		section: 'd-3',
		options: {
			passThreshold: 0.6,
			durationMinutes: 60,
			warnAtMinutes: 10
		},
		parts: [
			{
				id: 'questions',
				instructionsHe:
					'ענו באנגלית על כל 5 השאלות, 40-60 מילים לכל תשובה. בכל תשובה ענו על כל חלקי השאלה, הביאו שני פרטים שונים מהיצירה והסבירו מה כל פרט מראה. אפשר לנסח במילים שלכם, אין צורך בציטוט.',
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
						minWords: 40,
						maxWords: 60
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
						minWords: 40,
						maxWords: 60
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
						minWords: 40,
						maxWords: 60
					},
					{
						type: 'writing-task',
						prompt: 'Why does the speaker use violent images near the end? Explain their effect.',
						modelAnswer:
							'The violent images make the students’ approach seem absurd and harmful. They imagine restraining a poem and attacking it to obtain an answer. This exaggeration contrasts with the earlier playful activities and emphasizes the danger of treating interpretation as an interrogation.',
						gradingNotes:
							'Pitfall: Do not claim that the students literally hurt a person. Sample answer (one valid reading, not required wording): The violent images make the students’ approach seem absurd and harmful. They imagine restraining a poem and attacking it to obtain an answer. This exaggeration contrasts with the earlier playful activities and emphasizes the danger of treating interpretation as an interrogation.',
						points: 20,
						minWords: 40,
						maxWords: 60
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
						minWords: 40,
						maxWords: 60
					}
				]
			}
		]
	}
];
