import { usuarioLogado } from "@/lib/acesso";
import { notFound, unauthorized } from "@/lib/http";
import { getCicloAtual } from "@/services/ciclo/ciclo.service";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    const { searchParams } = new URL(req.url || "", "http://localhost");

    const inicio = searchParams.get("dataInicio");
    const fim = searchParams.get("dataFim");


    // O dono vem do login, nunca do endereço.
    const userId = await usuarioLogado(req);
    if (!userId) return unauthorized();

    const cicloAtual = await getCicloAtual(
        userId, 
        inicio ?? '', 
        fim ?? ''
    )

    if (!cicloAtual) {
        return notFound()
    }

    return NextResponse.json(cicloAtual, { status: 200 });
}