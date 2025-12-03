<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';

	let user: { nama: string } | null = null;
	let loaded = false; // status pengecekan localStorage

	onMount(() => {
		const data = localStorage.getItem('__user');
		if (data) {
			try {
				user = JSON.parse(data);
			} catch {
				user = null;
			}
		}
		loaded = true;
	});

	function logout() {
		localStorage.removeItem('__user');
		alert('Berhasil Logout');
		goto('/login');
	}
</script>

<header class="bg-[#a7a6a6] flex justify-end items-center px-8 py-2.5 space-x-4">
	<h1 class="text-xl text-white font-medium">
	{#if loaded}
		{#if user?.nama}
			{user.nama}
		{:else}
			<span aria-label="icon user" role="img">👤</span>
		{/if}
	{/if}
    </h1>

	{#if loaded}
		<button
			onclick={user ? logout : () => goto('/login')}
			class="bg-[#ff6d54] text-white text-lg font-semibold px-5 py-1.5 rounded-full hover:opacity-90"
		>
			{user ? 'Logout' : 'Login'}
		</button>
	{/if}
</header>
