<script lang="ts">
	import NavBar from '$lib/components/NavBar.svelte';
	import LoginScreen from '$lib/components/LoginScreen.svelte';
	import Loader from '$lib/components/Loader.svelte';
	import FeedbackButton from '$lib/components/FeedbackButton.svelte';
	import StreakModal from '$lib/dashboard/StreakModal.svelte';
	import { auth } from '$lib/auth.svelte';
	import { access } from '$lib/access.svelte';
	import { profile } from '$lib/profile.svelte';
	import { progressSync } from '$lib/progressSync.svelte';
	import { page } from '$app/state';
	import { isFreeUser } from '$lib/free';

	let { children } = $props();

	// The exam-run screen has its own fixed bottom action bar, and the lesson call fills the
	// screen - no global nav.
	const noNavPatterns = [/\/exam\/run$/, /\/app\/lesson$/];

	let signedIn = $derived(auth.loggedIn && !auth.recovering);
	$effect(() => access.sync(auth.session?.user.id));
	$effect(() => progressSync.start(auth.session?.user.id));

	// A lesson or exam run: its fixed action bar holds the next/submit buttons.
	let inRun = $derived(noNavPatterns.some((re) => re.test(page.url.pathname)));

	// Onboarding (no profile yet) is a focused two-step flow - no nav either.
	let showNav = $derived(
		signedIn &&
			access.active !== null &&
			progressSync.ready &&
			!!profile.value &&
			!noNavPatterns.some((re) => re.test(page.url.pathname))
	);
</script>

<div
	class="flex flex-1 flex-col {showNav
		? `${isFreeUser() ? 'pb-26' : 'pb-16'} lg:pt-14 lg:pb-0 lg:[--nav-top:3.5rem]`
		: ''}"
>
	{#if !auth.ready}
		<!-- Reading the stored session: the loader waits a beat, so a fast read shows nothing. -->
		<Loader screen />
	{:else if !signedIn}
		<LoginScreen homeLink startWith={page.url.searchParams.has('signup') ? 'signup' : 'signin'} />
	{:else if access.active === null || access.cobe === null || !progressSync.ready}
		<!-- Checking the plan, or bringing the account's progress to a new device: same beat. -->
		<Loader screen />
	{:else}
		<!-- No plan opens the free version (lib/free.ts): what it lacks shows a lock. -->
		{@render children()}
		<StreakModal />
	{/if}
</div>

{#if showNav}
	<NavBar />
{/if}

{#if auth.ready}
	<FeedbackButton lift={showNav ? (isFreeUser() ? '7rem' : '4.5rem') : inRun ? '11rem' : '1rem'} />
{/if}
