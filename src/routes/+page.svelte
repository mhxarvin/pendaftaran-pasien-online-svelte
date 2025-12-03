<script lang="ts">
	import { goto } from '$app/navigation';
	import { onMount } from 'svelte';

	let isLoggedIn = false;

	onMount(() => {
		const data = localStorage.getItem('__user');
		if (data) {
			try {
				const user = JSON.parse(data);
				if (user?.username && user?.nama) {
					isLoggedIn = true;
				}
			} catch {
				isLoggedIn = false;
			}
		}
	});

	function openPage(path: string) {
		if (!isLoggedIn) {
			alert('Silakan login terlebih dahulu');
			goto('/login');
			return;
		}
		goto(path);
	}
</script>

<div class="bg-[#d3d9e3]">
	<!-- Menu Utama -->
	<main class="flex flex-col items-center py-16 space-y-12">
		<div class="flex space-x-20">
			<!-- Pendaftaran -->
			<div
				class="bg-[#497195] rounded-2xl w-56 h-56 flex flex-col items-center justify-center cursor-pointer"
				onclick={() => openPage('/pendaftaran')}
			>
				<img src="/appointment.png" alt="Pendaftaran" class="w-39 h-32 object-cover rounded" />
				<p class="text-white mt-4 text-lg font-medium">Pendaftaran</p>
			</div>

			<!-- Riwayat Pemeriksaan -->
			<div
				class="bg-[#49968e] rounded-2xl w-56 h-56 flex flex-col items-center justify-center cursor-pointer"
				onclick={() => openPage('/riwayat_pemeriksaan')}
			>
				<img src="/stetoskop.png" alt="Riwayat Pemeriksaan" class="w-36 h-32 object-cover rounded" />
				<p class="text-white mt-4 text-lg font-medium text-center">Riwayat Pemeriksaan</p>
			</div>
		</div>

		<div>
			<!-- Jadwal Kontrol -->
			<div
				class="bg-[#a69264] rounded-2xl w-56 h-56 flex flex-col items-center justify-center cursor-pointer"
				onclick={() => openPage('/jadwal_kontrol')}
			>
				<img src="/control.png" alt="Jadwal Kontrol" class="w-40 h-32 object-cover rounded" />
				<p class="text-white mt-4 text-lg font-medium">Jadwal Kontrol</p>
			</div>
		</div>
	</main>
</div>
