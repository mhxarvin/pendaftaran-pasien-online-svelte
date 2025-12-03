<script lang="ts">
	import '../app.css';
	import Header from '$lib/components/header.svelte';
	import { page } from '$app/stores';
	$: isLoginPage = $page.url.pathname === '/login';
</script>

{#if !isLoginPage}
	<Header />
{/if}

<slot />
