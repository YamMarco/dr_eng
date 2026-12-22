<script lang="ts">
	import '../../landing.css';
	import { homeAr } from '$lib/i18n/locales/landing.ar';
	import Landing from '$lib/site/home/Landing.svelte';
</script>

<!-- Lab: the landing page in Arabic, by direct link only. -->
<svelte:head>
	<meta name="robots" content="noindex" />
</svelte:head>

<div lang="ar" class="contents">
	<Landing t={homeAr} />
</div>
