import { NextResponse } from "next/server";
import { barrar } from "@/lib/acesso";
import { createCicloByValorTotalService } from "@/services/ciclo/ciclo.service";

export async function POST(req: Request) {
  const erro = await barrar(req);
  if (erro) return erro;

  const body = await req.json();
  const ciclo = await createCicloByValorTotalService({
    valorCents: body.valorCents,
    dataInicio: body.dataInicio,
    dataFim: body.dataFim,
    req,
  });

  return NextResponse.json(ciclo);
}