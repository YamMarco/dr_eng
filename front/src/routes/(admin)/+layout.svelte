<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { auth } from '$lib/auth.svelte';
	import UnlockDialog from '$lib/content-edit/UnlockDialog.svelte';

	// Authoring tools are staff-only; the lesson schedule is open to teachers too (lesson
	// hosts). Everyone else (and signed-out visitors, who meet the login screen there) is sent
	// to the app.

	let { children } = $props();

	let allowed = $derived(
		auth.isAdmin || (page.route.id === '/(admin)/lessons' && auth.isHost)
	);

	$effect(() => {
		if (auth.ready && !allowed) goto(resolve('/app'), { replaceState: true });
	});
</script>

{#if auth.ready && allowed}
	{@render children()}
	<UnlockDialog />
{/if}
