import type { ScanStep } from './types';

// The reading method in five lines (the walkthrough's closing card). Source: c-1 lessons + skim decision.
export const METHOD = [
	'סוקרים: כותרת, פסקה ראשונה, ומסמנים מספרים, שמות, שלילה, הגבלה וניגוד.',
	'מבינים: אפשר להסביר את השאלה בעברית? אם לא, מפרקים אותה.',
	'מילת מפתח: שם, מספר או ביטוי מהשאלה. מילת השאלה רק אומרת מה לענות.',
	'מוכיחים: קוראים סביב מילת המפתח ומוצאים את המשפט שעונה.',
	'עונים: רק על מה שנשאל, מהטקסט, לפי סוג השאלה.'
];

// Module E's method (content/e/e-1.ts): the question first, its type says where to look.
export const E_METHOD = [
	'קודם השאלה, לא הכתבה: מזהים את סוג השאלה.',
	'שאלת נושא: קוראים את כל הפסקה ונותנים לה שם ב-3-4 מילים. בשאר: מילת תוכן מהשאלה, או השורות שהשאלה נותנת.',
	'קוראים את המשפט שמצאתם ואת זה שאחריו, ומוכיחים מהם.',
	'משלימים כך שההתחלה וההמשך הם משפט אחד: By + ing, אחרי to / must / can פועל בסיס.',
	'אוצר מילים: אומרים כל הגדרה בעברית, מתחילים ממה שבטוח, ולא משאירים ריק.'
];

/** Module E's opening: the title, the glossary, the time plan. No marking: E starts from the question. */
export function eOpening(titleBody: string): ScanStep[] {
	return [
		{ title: 'קודם הכותרת', body: titleBody, focus: 'title', marks: [] },
		{
			title: 'מציצים ב-Glossary',
			body: 'המילים האלה מתורגמות מתחת לכתבה. פגשתם אחת מהן? מציצים למטה וממשיכים. מילה קשה אחרת? אם לא צריך אותה כדי לענות, מדלגים.',
			focus: 'all',
			marks: [],
			glossary: true
		},
		{
			title: 'מחלקים את הזמן',
			body: 'כ-50 דקות ל-9 שאלות הקריאה (כ-5 דקות לשאלה), כ-15 דקות ל-5 סטי המילים, וכ-10 דקות לבדיקה. שאלה תוקעת? מסמנים, ממשיכים וחוזרים בסוף. את הכתבה לא קוראים עכשיו: כל שאלה תשלח אותנו למקום שלה.',
			focus: 'all',
			marks: []
		}
	];
}

/** The four step labels of a question, per method. */
export const STEP_LABELS = {
	cg: ['מבינים', 'מילת מפתח', 'מוכיחים', 'עונים'],
	e: ['סוג השאלה', 'איפה מחפשים', 'מוכיחים', 'עונים']
};
