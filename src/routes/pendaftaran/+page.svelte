<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';

	let user: { id: number; nama: string } | null = null;

	let poliklinikList: { id: number; poliklinik: string }[] = [];
	let dokterList: { id: number; nama_dokter: string; id_poliklinik: number }[] = [];

	let selectedPoliklinik = '';
	let filteredDokterList: { id: number; nama_dokter: string }[] = [];
	let selectedDokter = '';
	let tanggal = '';
	let no_hp = '';

	onMount(async () => {
		const data = localStorage.getItem('__user');
		if (!data) {
			goto('/login');
			return;
		}

		try {
			user = JSON.parse(data);
			if (!user?.id) throw new Error('User tidak valid');
		} catch {
			goto('/login');
			return;
		}

		// Ambil data poliklinik dan dokter dari API
		const resPoli = await fetch('/api/poliklinik');
		poliklinikList = await resPoli.json();

		const resDokter = await fetch('/api/dokter');
		dokterList = await resDokter.json();
	});

	$: filteredDokterList = dokterList.filter(d => d.id_poliklinik == Number(selectedPoliklinik));

	async function daftar() {
		if (!selectedPoliklinik || !selectedDokter || !tanggal || !no_hp) {
			alert('Semua data harus diisi');
			return;
		}

		const payload = {
			id_user: user?.id,
			id_poliklinik: Number(selectedPoliklinik),
			id_dokter: Number(selectedDokter),
			tanggal_berobat: tanggal,
			no_hp
		};

		const res = await fetch('/api/pendaftaran', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(payload)
		});

		const result = await res.json();
		if (result.success) {
			alert('Pendaftaran berhasil');
			goto('/');
		} else {
			alert('Pendaftaran gagal: ' + result.message);
		}
	}
</script>

<div class="max-w-xl mx-auto p-6 space-y-6">
	<h1 class="text-2xl font-bold text-center"style="color: #497195">Pendaftaran</h1>

	<div class="space-y-4">
		<!-- Dropdown Poliklinik -->
		<div>
			<label class="block mb-1 font-semibold">Poliklinik</label>
			<select bind:value={selectedPoliklinik} class="w-full border p-2 rounded text-black">
				<option value="">-- Pilih Poliklinik --</option>
				{#each poliklinikList as poli}
					<option value={poli.id}>{poli.poliklinik}</option>
				{/each}
			</select>
		</div>

		<!-- Tanggal Berobat -->
		<div>
			<label class="block mb-1 font-semibold">Tanggal Berobat</label>
			<input type="date" bind:value={tanggal} class="w-full border p-2 rounded text-black" />
		</div>

		<!-- Dropdown Dokter -->
		<div>
			<label class="block mb-1 font-semibold">Dokter</label>
			<select bind:value={selectedDokter} class="w-full border p-2 rounded text-black">
				<option value="">-- Pilih Dokter --</option>
				{#each filteredDokterList as dokter}
					<option value={dokter.id}>{dokter.nama_dokter}</option>
				{/each}
			</select>
		</div>

		<!-- Nomor HP -->
		<div>
			<label class="block mb-1 font-semibold">Nomor Handphone</label>
			<input type="text" bind:value={no_hp} class="w-full border p-2 rounded text-black" placeholder="08xxxxxxxxxx" />
		</div>

		<!-- Tombol -->
		<div class="text-center">
			<button on:click={daftar} class="bg-blue-900 text-white px-6 py-2 rounded hover:bg-blue-800">
				Daftar
			</button>
		</div>
	</div>
</div>
