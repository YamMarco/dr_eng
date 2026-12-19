<script lang="ts">
	import { enhance } from '$app/forms';
	import { emilOwesYam, money, toIls, totalIls } from '$lib/money';
	import {
		partnerName,
		type LedgerEntry,
		type Line,
		type Origin,
		type Report,
		type Status
	} from '$lib/types';

	let { data, form } = $props();

	const originLabel: Record<Origin, string> = {
		billed: 'מחויב',
		computed: 'מחושב',
		manual: 'ידני'
	};
	const originClass: Record<Origin, string> = {
		billed: 'bg-brand-soft text-brand',
		computed: 'bg-accent-soft text-ink',
		manual: 'bg-line text-muted'
	};
	const stateLabel: Record<Status['state'], string> = {
		ok: 'מחובר',
		empty: 'אין חיובים',
		'no-key': 'לא מחובר',
		error: 'שגיאה'
	};

	const monthName = (key: string) => {
		const [y, m] = key.split('-').map(Number);
		return new Intl.DateTimeFormat('he-IL', { month: 'long', year: 'numeric' }).format(
			new Date(Date.UTC(y, m - 1, 15))
		);
	};
	const ils = (n: number | null) => (n === null ? '—' : money(n, 'ILS'));

	/** Lines grouped by service, in order of first appearance. */
	function byService(lines: Line[]) {
		const groups = new Map<string, Line[]>();
		for (const l of lines) groups.set(l.service, [...(groups.get(l.service) ?? []), l]);
		return [...groups];
	}

	let report = $derived(data.report);
	let total = $derived(totalIls(report.lines, report.rates));
	let balance = $derived(data.ledger ? emilOwesYam(data.ledger, report.rates) : null);
	let editing = $state<string | null>(null);
	const today = new Date().toISOString().slice(0, 10);

	function serviceTotal(r: Report, service: string) {
		return totalIls(
			r.lines.filter((l) => l.service === service),
			r.rates
		);
	}
	let pastServices = $derived([
		...new Set((data.past ?? []).flatMap((r) => r.lines.map((l) => l.service)))
	]);
</script>

<div class="mx-auto max-w-4xl space-y-6 px-4 py-6 sm:py-10">
	<h1 class="text-2xl font-bold">עלויות EngUp</h1>

	<!-- This month -->
	<section class="rounded-2xl border border-line bg-surface p-4 sm:p-6">
		<div class="flex flex-wrap items-end justify-between gap-2">
			<h2 class="text-lg font-bold">{monthName(report.month)} (עד עכשיו)</h2>
			<p class="text-sm text-muted">
				{#if report.rates}דולר: ₪{report.rates.USD.toFixed(3)} (בנק ישראל){:else}אין שער מטבע כרגע{/if}
			</p>
		</div>
		<p class="mt-3 text-3xl font-bold tabular-nums">{ils(total)}</p>
		<p class="text-sm text-muted">לכל שותף: {ils(total === null ? null : total / 2)}</p>

		<div class="mt-5 divide-y divide-line">
			{#each byService(report.lines) as [service, lines] (service)}
				<div class="py-3">
					<div class="flex items-baseline justify-between gap-3">
						<h3 class="font-semibold">{service}</h3>
						<span class="font-semibold tabular-nums">{ils(totalIls(lines, report.rates))}</span>
					</div>
					<ul class="mt-1 space-y-1">
						{#each lines as line, i (i)}
							<li class="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 text-sm">
								<span
									class="rounded-md px-1.5 py-0.5 text-xs font-medium {originClass[line.origin]}"
								>
									{originLabel[line.origin]}
								</span>
								<span>{line.label}</span>
								{#if line.note}<span class="text-muted">· {line.note}</span>{/if}
								<span class="ms-auto flex gap-2 text-muted tabular-nums">
									<span>{ils(toIls(line.amount, line.currency, report.rates))}</span>
									{#if line.currency !== 'ILS'}
										<span dir="ltr">({money(line.amount, line.currency)})</span>
									{/if}
								</span>
							</li>
						{/each}
					</ul>
				</div>
			{/each}
		</div>
	</section>

	<!-- Connections -->
	<section class="rounded-2xl border border-line bg-surface p-4 sm:p-6">
		<h2 class="text-lg font-bold">חיבורים</h2>
		<ul class="mt-3 grid gap-2 sm:grid-cols-2">
			{#each report.statuses as s (s.service)}
				<li class="flex items-baseline gap-2 text-sm">
					<span
						class="size-2 shrink-0 rounded-full {s.state === 'ok'
							? 'bg-brand'
							: s.state === 'error'
								? 'bg-clay'
								: 'bg-muted'}"
						aria-hidden="true"
					></span>
					<span class="font-medium">{s.service}</span>
					<span class="text-muted">{stateLabel[s.state]}{s.message ? ` · ${s.message}` : ''}</span>
				</li>
			{/each}
		</ul>
	</section>

	<!-- History -->
	<section class="rounded-2xl border border-line bg-surface p-4 sm:p-6">
		<h2 class="text-lg font-bold">חודשים קודמים</h2>
		{#if data.past === null}
			<p class="mt-2 text-sm text-clay">ההיסטוריה לא זמינה (חיבור למסד הנתונים).</p>
		{:else if data.past.length === 0}
			<p class="mt-2 text-sm text-muted">עוד אין. צילום נשמר כל יום, וכל חודש נסגר בתחילת הבא.</p>
		{:else}
			<div class="mt-3 overflow-x-auto">
				<table class="w-full min-w-max text-sm">
					<thead class="text-muted">
						<tr>
							<th class="py-2 text-start font-medium">חודש</th>
							{#each pastServices as s (s)}<th class="px-3 py-2 text-end font-medium">
									{s}
								</th>{/each}
							<th class="py-2 text-end font-medium">סה״כ</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-line tabular-nums">
						{#each data.past as r (r.month)}
							<tr>
								<td class="py-2">{monthName(r.month)}</td>
								{#each pastServices as s (s)}<td class="px-3 py-2 text-end">
										{ils(serviceTotal(r, s))}
									</td>{/each}
								<td class="py-2 text-end font-semibold">{ils(totalIls(r.lines, r.rates))}</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/if}
	</section>

	<!-- Split -->
	<section class="rounded-2xl border border-line bg-surface p-4 sm:p-6">
		<h2 class="text-lg font-bold">חלוקה 50/50</h2>
		{#if data.ledger === null}
			<p class="mt-2 text-sm text-clay">התשלומים לא זמינים (חיבור למסד הנתונים).</p>
		{:else}
			<p class="mt-2 text-lg font-semibold">
				{#if balance === null}
					אין שער מטבע לחישוב
				{:else if Math.abs(balance) < 0.5}
					מאוזן
				{:else if balance > 0}
					{partnerName.emil} חייב ל{partnerName.yam} {ils(balance)}
				{:else}
					{partnerName.yam} חייב ל{partnerName.emil} {ils(-balance)}
				{/if}
			</p>
			<p class="text-sm text-muted">לפי התשלומים שנרשמו כאן, בשער של היום.</p>

			<form
				method="POST"
				action="?/add"
				use:enhance
				class="mt-4 grid gap-3 rounded-xl bg-canvas p-3 sm:grid-cols-6"
			>
				{@render fields()}
				<button class="min-h-11 rounded-lg bg-brand font-semibold text-canvas sm:col-span-2">
					הוספה
				</button>
				{#if form?.addError}<p role="alert" class="text-sm text-clay sm:col-span-6">
						יש שדה לא תקין.
					</p>{/if}
			</form>

			<ul class="mt-4 divide-y divide-line text-sm">
				{#each data.ledger as e (e.id)}
					<li class="py-2">
						{#if editing === e.id}
							<form
								method="POST"
								action="?/edit"
								use:enhance={() =>
									async ({ result, update }) => {
										await update();
										if (result.type === 'success') editing = null;
									}}
								class="grid gap-3 rounded-xl bg-canvas p-3 sm:grid-cols-6"
							>
								<input type="hidden" name="id" value={e.id} />
								{@render fields(e)}
								<div class="flex gap-2 sm:col-span-2">
									<button class="min-h-11 flex-1 rounded-lg bg-brand font-semibold text-canvas">
										שמירה
									</button>
									<button
										type="button"
										onclick={() => (editing = null)}
										class="min-h-11 flex-1 rounded-lg border border-line"
									>
										ביטול
									</button>
								</div>
								{#if form?.editError === e.id}<p
										role="alert"
										class="text-sm text-clay sm:col-span-6"
									>
										יש שדה לא תקין.
									</p>{/if}
							</form>
						{:else}
							<div class="flex flex-wrap items-baseline gap-x-3">
								<span class="text-muted tabular-nums">{e.paidOn}</span>
								<span>{e.what}</span>
								<span class="text-muted">
									{e.transfer ? 'העברה של' : 'שילם/ה'}
									{partnerName[e.paidBy]}
								</span>
								<span class="ms-auto tabular-nums">{money(e.amount, e.currency)}</span>
								<button
									type="button"
									onclick={() => (editing = e.id)}
									class="min-h-11 px-2 text-brand"
								>
									עריכה
								</button>
								<form
									method="POST"
									action="?/remove"
									use:enhance={({ cancel }) => {
										if (!confirm(`למחוק את "${e.what}"?`)) cancel();
									}}
								>
									<input type="hidden" name="id" value={e.id} />
									<button class="min-h-11 px-2 text-clay">מחיקה</button>
								</form>
							</div>
						{/if}
					</li>
				{/each}
			</ul>
		{/if}
	</section>
</div>

{#snippet fields(e?: LedgerEntry)}
	<label class="space-y-1 sm:col-span-2">
		<span class="text-xs font-medium">מה</span>
		<input
			name="what"
			required
			maxlength="200"
			value={e?.what ?? ''}
			class="w-full rounded-lg border border-line bg-surface px-2.5 py-2"
		/>
	</label>
	<label class="space-y-1">
		<span class="text-xs font-medium">סכום</span>
		<input
			name="amount"
			required
			type="number"
			min="0.01"
			step="0.01"
			inputmode="decimal"
			value={e?.amount ?? ''}
			class="w-full rounded-lg border border-line bg-surface px-2.5 py-2"
		/>
	</label>
	<label class="space-y-1">
		<span class="text-xs font-medium">מטבע</span>
		<select
			name="currency"
			value={e?.currency ?? 'ILS'}
			class="w-full rounded-lg border border-line bg-surface px-2.5 py-2"
		>
			<option value="ILS">₪</option>
			<option value="USD">$</option>
			<option value="EUR">€</option>
		</select>
	</label>
	<label class="space-y-1">
		<span class="text-xs font-medium">מי שילם</span>
		<select
			name="paidBy"
			value={e?.paidBy ?? 'yam'}
			class="w-full rounded-lg border border-line bg-surface px-2.5 py-2"
		>
			<option value="yam">{partnerName.yam}</option>
			<option value="emil">{partnerName.emil}</option>
		</select>
	</label>
	<label class="space-y-1">
		<span class="text-xs font-medium">תאריך</span>
		<input
			name="paidOn"
			required
			type="date"
			value={e?.paidOn ?? today}
			class="w-full rounded-lg border border-line bg-surface px-2.5 py-2"
		/>
	</label>
	<label class="flex items-center gap-2 text-sm sm:col-span-4">
		<input name="transfer" type="checkbox" checked={e?.transfer ?? false} class="size-4" />
		העברה לשותף (לא הוצאה משותפת)
	</label>
{/snippet}
