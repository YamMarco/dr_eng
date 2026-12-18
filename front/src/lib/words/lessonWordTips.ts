import { getContext } from 'svelte';
import { lessonWords } from './lessonWords.ts';

/** Context key: a lesson runner of module C or G provides it; the teaching text reads it. */
export const LESSON_TIPS = Symbol('lesson-tips');
export type TipHtml = (html: string) => string;

const translations = new Map<string, string>();
for (const [word, forms, he] of lessonWords)
	for (const form of [word, ...forms]) translations.set(form.toLowerCase(), he);

const escape = (text: string) =>
	text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/** Marks every listed English word in rendered text (never inside a tag) as tappable. */
export function withWordTips(html: string): string {
	return html
		.split(/(<[^>]*>)/)
		.map((part) =>
			part.startsWith('<')
				? part
				: part.replace(/[A-Za-z]+/g, (word) => {
						const he = translations.get(word.toLowerCase());
						return he
							? `<span role="button" tabindex="0" class="word-tip" data-he="${escape(he)}">${word}</span>`
							: word;
					})
		)
		.join('');
}

/** For a component's init: the marker for the current lesson, or none (exams, other modules). */
export function useWordTips(): TipHtml {
	return getContext<TipHtml | undefined>(LESSON_TIPS) ?? ((html) => html);
}
