import { ambilRuang } from "@/data/ambil";


export async function GET() {
    return Response.json(await ambilRuang());
}