<script lang="ts">
	let { data } = $props();

	const format = new Intl.NumberFormat('he-IL');
</script>

<main class="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:py-10">
	<h1 class="text-2xl font-bold">לוח בקרה</h1>
	<section class="grid gap-3 sm:grid-cols-2">
		<div class="rounded-2xl border border-line bg-surface p-4 sm:p-6">
			<h2 class="text-sm font-medium text-muted">משתמשים (ללא צוות)</h2>
			{#if data.users === null}
				<p class="mt-1 text-sm text-clay">לא זמין (חיבור למסד הנתונים).</p>
			{:else}
				<p class="mt-1 text-3xl font-bold tabular-nums">{format.format(data.users)}</p>
			{/if}
		</div>
	</section>
</main>
