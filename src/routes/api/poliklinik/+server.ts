import { json } from "@sveltejs/kit"
import { dbSelect } from "../../../db/db"

export async function GET() {
  const result = await dbSelect('SELECT * FROM ref_poliklinik');
    return json(result);
}
