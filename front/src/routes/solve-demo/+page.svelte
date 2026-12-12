<script lang="ts">
	// Prototype of the guided exam solution (URL only, not linked anywhere). ?exam=<id>, default g-exam-1.
	import { page } from '$app/state';
	import { cQuizzes } from '$lib/quiz/c';
	import { gQuizzes } from '$lib/quiz/g';
	import { walkthroughs } from '$lib/quiz/walkthrough/walkthroughs';
	import Walkthrough from '$lib/quiz/walkthrough/Walkthrough.svelte';

	let script = $derived(walkthroughs[page.url.searchParams.get('exam') ?? 'g-exam-1']);
	let quiz = $derived([...cQuizzes, ...gQuizzes].find((q) => q.id === script?.quizId));
</script>

{#if script && quiz}
	{#key script.quizId}
		<Walkthrough {quiz} {script} onBack={() => history.back()} />
	{/key}
{:else}
	<p class="p-8 text-center">אין פתרון מודרך למבחן הזה עדיין.</p>
{/if}
