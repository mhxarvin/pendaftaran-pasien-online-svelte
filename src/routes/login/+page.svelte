<script lang="ts">
	import { goto } from "$app/navigation";
	import { onMount } from "svelte";

	let username = "";
	let password = "";
	let success = false;
	let message = "";
	let data = {};

	async function login() {
    const response = await fetch('/api/login', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({ username, password })
    });

    const result = await response.json();

    success = result.success;
    message = result.message;
    data = result.data;

    if (success) {
		const user = {
        id: result.data.id,               // ✅ simpan ID user
        username: result.data.username,   // ✅ simpan username
        nama: result.data.nama            // ✅ simpan nama
    };
      localStorage.setItem('__user', JSON.stringify(user)); // simpan semua ke localStorage
    goto('/');
    } else {
		alert("Username atau password salah");
    }
	}

	onMount(() => {
    const data = localStorage.getItem("__user");
    if (data) {
		const user = JSON.parse(data);
		username = user.username;
    }
	});
</script>

<div class="min-h-screen flex justify-center bg-[#d3d9e3]">
	<div class="p-8 max-w-md mx-auto">
    <h1 class="font-bold text-4xl text-center mb-6" style="color: #5d734a">Login</h1>
		<div class="border border-gray-500 flex flex-col p-4 gap-4 rounded">
			<div>
				<label class="block mb-1">Username</label>
				<input bind:value={username} class="border border-gray-600 w-full p-2 rounded" type="text" placeholder="Masukkan username" />
			</div>
			<div>
				<label class="block mb-1">Password</label>
				<input bind:value={password} class="border border-gray-600 w-full p-2 rounded" type="password" placeholder="Masukkan password" />
		</div>
			<button class="text-white py-2 px-4 rounded" style="background-color: #5d734a" on:mouseover={(e) => e.currentTarget.style.backgroundColor = '#4c613d'} on:mouseout={(e) => e.currentTarget.style.backgroundColor = '#5d734a'} on:click={login}>
			Masuk
			</button>
		</div>
	</div>
</div>
