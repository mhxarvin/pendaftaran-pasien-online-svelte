import { json } from '@sveltejs/kit';
import { dbInsert } from '../../../db/db';

export async function POST({ request }) {
	try {
		const body = await request.json();
		const { id_user, id_poliklinik, id_dokter, tanggal_berobat, no_hp } = body;

		if (!id_user || !id_poliklinik || !id_dokter || !tanggal_berobat || !no_hp) {
			return json({ success: false, message: 'Data tidak lengkap' });
		}

		await dbInsert(
			"INSERT INTO trx_pendaftaran (id_user, id_poliklinik, id_dokter, tanggal_berobat, no_hp) VALUES (?, ?, ?, ?, ?)",
			[id_user, id_poliklinik, id_dokter, tanggal_berobat, no_hp]
		);

		return json({ success: true });
	} catch (error) {
		console.error("Gagal insert pendaftaran:", error);
		return json({ success: false, message: "Gagal menyimpan ke database" });
	}
}
