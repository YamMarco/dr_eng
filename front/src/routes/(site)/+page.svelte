<script lang="ts">
	import './landing.css';
	import { i18n } from '$lib/i18n/index.svelte';
	import Landing from '$lib/site/home/Landing.svelte';
</script>

<Landing t={i18n.dict.site.home} />
