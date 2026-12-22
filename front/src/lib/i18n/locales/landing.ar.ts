import type { Dictionary } from './he';

// Arabic copy of the landing page, shown only at the lab address /lab/home-ar.
// A line-by-line translation of `site.home` in he.ts, in light Modern Standard
// Arabic, students addressed in the plural (like the Hebrew). Typed as the whole
// section, so a key added to the Hebrew breaks the build until it is translated here.
// English stays English (exam text, module names, COBE); digits stay Western.

/** Arabic number agreement: 1 يوم, 2 يومان, 3-10 أيام, 11+ يومًا. */
const daysAgo = (n: number) =>
	n === 1
		? 'قبل يوم'
		: n === 2
			? 'قبل يومين'
			: n % 100 >= 3 && n % 100 <= 10
				? `قبل ${n} أيام`
				: `قبل ${n} يومًا`;

export const homeAr: Dictionary['site']['home'] = {
	metaTitle: 'EngUp - معلّم إنجليزي خصوصي خاص بكم',
	metaDescription:
		'تحضير لبجروت الإنجليزية بمستوى 4 أو 5 وحدات: دروس مدتها بضع دقائق، تقنيات معلّمي البجروت، امتحانات بشروط حقيقية وملاحظات دقيقة على كل إجابة.',
	titleLead: 'تقدّموا للبجروت',
	titleMark: 'بعد أن خضتموه من قبل',
	intro: 'تحضير مهني لبجروت الإنجليزية بمستوى 4 و5 وحدات.',
	introMore: '20 عامًا من الخبرة في بضع دقائق، ملاحظات مركّزة وشخصية وفورية، متى وأينما تريدون.',
	ctaPlans: 'تدرّبوا الآن',
	ctaHow: 'كيف يعمل ذلك',
	guarantee: 'لم يناسبكم؟ استرداد كامل خلال الأيام السبعة الأولى، بلا أسئلة*',
	guaranteeFine: '* في الشراء الأول',
	heroAlt: 'طالب وطالبة يبتسمان في مقهى في تل أبيب. هي تُريه على الهاتف تمرينًا حلّته بشكل صحيح.',
	phone: {
		title: 'كلمات المحتوى: التطوّر والتعلّم',
		explain: 'شرح',
		round: 'جولة 3 من 5',
		chip: 'تمرين: سؤال متعدد الخيارات',
		question: 'Schools and universities are part of the ______ system.',
		options: ['education', 'skills', 'educate', 'improve'],
		verdict: 'ممتاز!',
		next: 'التالي'
	},
	pace: {
		lesson: 'درس 4 · قراءة'
	},
	scan: {
		title: 'تكتبون على ورقة، تمامًا كما في الامتحان',
		body: 'في البجروت تكتبون بخط اليد، وهكذا عندنا أيضًا. تصوّرون الورقة، فيصعد النص إلى التطبيق وتحصلون على ملاحظات عليه حسب معايير تقييم البجروت.',
		demo: {
			title: 'مسح خط اليد',
			page: 'صفحة 1',
			aim: 'الصفحة كلها داخل الإطار',
			reading: 'نقرأ خط اليد',
			ready: 'إرسال للملاحظات',
			heading: 'Summer Jobs',
			lines: [
				'I believe that teens',
				'should work in the',
				'summer, because it',
				'teaches them about',
				'money. For example,',
				'my brother saved',
				'enough to buy a bike.'
			]
		}
	},
	fits: {
		title: 'تتعلّمون من أي مكان، بالوتيرة التي تناسبكم',
		body: 'دروس مدتها بضع دقائق، موضوع واحد في كل مرة. في الاستراحة، في الحافلة أو مساءً أمام الحاسوب. تتابعون تمامًا من حيث توقّفتم.',
		cta: 'ابدأوا من هنا'
	},
	methods: {
		title: 'ليس فقط ماذا تجيبون، بل كيف تفكّرون',
		body: 'أساليب فكّ رموز البجروت، الآن في دروس قصيرة جدًا، بالوتيرة التي تناسبكم',
		soon: 'قريبًا',
		items: [
			{
				kind: 'writing',
				tag: 'كتابة · Module C, G',
				title: 'لا أحد يولد وهو يعرف كتابة التعبير.',
				body: 'حتى الطلاب المتفوّقون يتجمّدون أمام ورقة فارغة. هنا تتعلّمون ماذا تكتبون قبل أن تبدأوا كتابة التعبير.',
				soon: false
			},
			{
				kind: 'reading',
				tag: 'قراءة · Module C, E, G',
				title: 'لا حاجة لفهم كل كلمة.',
				body: 'معظم الطلاب يقرأون النص كله قبل أن يجيبوا، فيضيّعون وقتًا ثمينًا. عندنا نبدأ من السؤال.',
				soon: false
			},
			{
				kind: 'words',
				tag: 'مفردات · كل الموديولات',
				title: 'كلمات تبقى.',
				body: 'محرّك مراجعة ذكي يعيد كل كلمة تمامًا حين تبدأون بنسيانها. هكذا تتذكّرون كلمات أكثر، لمدة أطول.',
				soon: false
			},
			{
				kind: 'feedback',
				tag: 'ملاحظات · كل الموديولات',
				title: 'ليس فقط صح أو خطأ.',
				body: 'على كل إجابة تحصلون على شرح: ما الذي نجح، ما الذي ينقص وكيف تصحّحون.',
				soon: false
			}
		],
		art: {
			essay: ['I believe that...', 'because...', 'For example, ...', 'In conclusion, ...'],
			outline: ['رأي', 'سبب', 'مثال', 'خلاصة'],
			metrics: ['ثقة', 'طلاقة', 'مفردات', 'بنية'],
			fbQuestion: 'The school closed, so the family ___.',
			fbWrong: 'moved in',
			fbRight: 'moved out',
			fbAlmost: 'تقريبًا. so تدلّ على نتيجة: ماذا يحدث عندما تُغلق المدرسة؟',
			fbGood: 'صحيح! المدرسة أُغلقت، فغادرت العائلة.'
		}
	},
	exam: {
		title: 'صعب في التدريب. سهل في البجروت.',
		body: 'امتحانات بمستوى البجروت وبشروطها، مع ساعة وكل شيء، أينما تريدون. تتدرّبون على الضغط من الآن، وفي اليوم نفسه لا توجد مفاجآت.',
		familiar: 'أول امتحان، اليوم',
		trend: {
			exam: 'موديول E',
			score: 'علامة',
			time: 'وقت',
			now: 'الآن',
			daysAgo,
			attempts: [
				{ days: 30, score: 62, time: '74:30' },
				{ days: 23, score: 70, time: '71:10' },
				{ days: 15, score: 67, time: '72:40' },
				{ days: 9, score: 78, time: '66:15' },
				{ days: 3, score: 83, time: '61:50' }
			]
		}
	},
	words: {
		word: 'to get rid of',
		meaning: 'التخلّص من',
		example: 'It is hard to get rid of old habits.',
		memory: 'الذاكرة',
		forget: 'هنا ننسى',
		reviews: ['اليوم 1', 'اليوم 3', 'اليوم 7', 'اليوم 14']
	},
	progress: {
		title: 'ترون التحسّن، أسبوعًا بعد أسبوع',
		body: 'لوحة التقدّم تُظهر أين تقفون وما الخطوة التالية. الاستمرارية والتحسّن القابل للقياس هما مفتاح النجاح.',
		scoreLabel: 'المعدّل في الامتحانات',
		score: 86,
		weeks: ['أسبوع 1', 'أسبوع 2', 'أسبوع 3', 'أسبوع 4', 'أسبوع 5', 'أسبوع 6'],
		bars: [58, 64, 68, 72, 79, 86],
		rounds: [6, 9, 13, 18, 24, 31],
		roundsNote: 'جولات تدريب مكتملة',
		streak: 'أيام متتالية'
	},
	cobe: {
		title: 'تتحدّثون الإنجليزية بثقة',
		body: 'موديول خاص بالامتحان الشفهي: تتدرّبون على محادثة حقيقية أمام AI موجَّه تمامًا للامتحان، وتقدّمون امتحانات COBE كاملة. الهدف هو الثقة والطلاقة.',
		soon: 'قريبًا',
		voiceLabel: 'تحليل كلامكم - لتعرفوا في ماذا وكيف تحسّنتم',
		chat: {
			label: 'تدريب COBE أو محادثة في موضوع تختارونه',
			turns: [
				{ me: false, text: 'What do you usually do after school?' },
				{ me: true, text: '0:06' },
				{ me: false, text: 'Nice! Why do you like it?' }
			]
		}
	},
	founder: {
		title: 'كل أسبوع، وجهًا لوجه',
		body: 'لقاء فيديو أسبوعي في مجموعة صغيرة. تسألون عن كل ما ليس واضحًا، ونعمل بالضبط على ما يحتاجه كل واحد. عندنا، نرى كل طالب.',
		name: 'د. إميل هالون',
		role: 'مؤسس شريك ورئيس الطاقم التربوي',
		credentials: [
			'دكتوراه في الأدب الإنجليزي، جامعة بار إيلان',
			'زميل ما بعد الدكتوراه، جامعة بن غوريون',
			'محاضر ومُعِدّ معلّمين للغة الإنجليزية',
			'20 عامًا من التدريس والتحضير للبجروت'
		],
		call: {
			teacher: 'إميل',
			students: ['نوعا', 'إيتاي', 'مايا', 'دانيال'],
			alt: 'طالبة في البيت ترفع يدها في درس الفيديو الأسبوعي. على الشاشة يشارك المعلّم لوحًا عليه أدوات ربط.',
			sharing: 'إميل يشارك الشاشة',
			board: {
				title: 'Linking words',
				rows: [
					{ en: 'because', gloss: 'reason' },
					{ en: 'so', gloss: 'result' },
					{ en: 'although', gloss: 'contrast' }
				],
				key: 'so'
			}
		},
		facts: ['مجموعة صغيرة', '4 لقاءات في الشهر', 'أقل من ثلث سعر المعلّم الخصوصي'],
		writtenBy: 'كل درس وكل تمرين كتبه معلّمون حقيقيون، بقيادة د. هالون.',
		aboutLink: 'تعرّفوا على إميل'
	},
	price: {
		title: 'جودة معلّم خصوصي، بجزء صغير من السعر',
		body: 'معلّم حقيقي كل أسبوع وتدريب يومي في التطبيق، بأقل من ثلث سعر الدرس الخصوصي.',
		tutor: 'معلّم خصوصي، درس في الأسبوع',
		us: 'EngUp جماعي، 4 لقاءات وتطبيق',
		perMonth: '₪ في الشهر',
		cta: 'إلى المسارات والأسعار'
	},
	parents: {
		title: 'للأهل: بلا مفاجآت',
		body: 'شفافية وأمان كاملان: كم تدفعون، متى يتم الخصم، وكيف توقفونه من الإعدادات في أي لحظة. كل ذلك في بيئة آمنة تحافظ على خصوصية أبنائكم.',
		soon: 'قريبًا',
		feed: [
			{
				kind: 'billing',
				title: 'نذكّركم قبل كل خصم',
				body: 'بريد إلكتروني قبل 7 أيام من تجديد الاشتراك، ويمكن الإلغاء من الإعدادات في أي لحظة.',
				soon: false
			},
			{
				kind: 'privacy',
				title: 'بيئة مغلقة، بلا إعلانات',
				body: 'خصوصية الطلاب محفوظة.',
				soon: false
			},
			{
				kind: 'report',
				title: 'تقرير تقدّم شهري، مباشرة إلى البريد',
				body: 'كل شهر يصل ملخّص: ماذا تدرّبوا، أين تحسّنوا وما الخطوة التالية.',
				soon: true
			}
		]
	},
	final: {
		title: 'لستم جاهزين بعد؟',
		body: 'اختاروا المسار الذي سيوصلكم إلى النجاح في البجروت.',
		cta: 'أسبوع بلا التزام',
		guaranteeTitle: 'لستم متأكّدين؟',
		guaranteeBody: 'جرّبونا 7 أيام، وإذا لم يكن هذا مناسبًا لكم، تستعيدون أموالكم.'
	}
};

/** The site header and footer around the Arabic landing page. */
export const siteAr: Pick<
	Dictionary['site'],
	| 'privacy'
	| 'terms'
	| 'accessibility'
	| 'siteNav'
	| 'navAbout'
	| 'navPlans'
	| 'navEnter'
	| 'navApp'
	| 'navSignOut'
	| 'themeToggle'
> = {
	privacy: 'سياسة الخصوصية',
	terms: 'شروط الاستخدام',
	accessibility: 'بيان الإتاحة',
	siteNav: 'التنقّل في الموقع',
	navAbout: 'من نحن',
	navPlans: 'المسارات',
	navEnter: 'دخول',
	navApp: 'إلى التطبيق',
	navSignOut: 'خروج',
	themeToggle: 'التبديل بين الوضع الفاتح والداكن'
};
