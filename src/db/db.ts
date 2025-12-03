import mysql from 'mysql2/promise';

// Buat koneksi pool ke database
const pool = mysql.createPool({
	host: 'localhost',
	user: 'root',
	password: '',
	database: 'ependaftaransveltekit'
});

// Fungsi SELECT
export async function dbSelect(query: string, params: any[] = []) {
	const [rows] = await pool.query(query, params);
	return rows as any[];
}

// Fungsi INSERT (untuk operasi INSERT)
export async function dbInsert(query: string, params: any[] = []) {
	const [result] = await pool.execute(query, params);
	return result;
}
