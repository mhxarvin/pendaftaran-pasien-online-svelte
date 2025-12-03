import { json } from "@sveltejs/kit";
import { dbSelect } from "../../../db/db";

export async function POST({ request }) {
	try {
		const { username, password } = await request.json();

		const rows = await dbSelect(
			"SELECT id, username, nama FROM ref_user WHERE username = ? AND password = ?",
			[username, password]
		);

		if (rows.length > 0) {
			// Kirim juga id user agar bisa disimpan di localStorage
			const user = rows[0];

			return json({
				success: true,
				message: "Login berhasil",
				data: {
					id: user.id,
					username: user.username,
					nama: user.nama
				}
			});
		} else {
			return json({ success: false, message: "Username atau password salah" });
		}
	} catch (error) {
		console.error("Login error:", error);
		return json({
			success: false,
			message: "Terjadi kesalahan server saat login"
		});
	}
}
