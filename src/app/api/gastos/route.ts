// app/api/economias/route.ts
import { NextRequest, NextResponse } from "next/server";
import { ZodError, ZodIssue } from "zod";
import { barrar } from "@/lib/acesso";
import { createGastoSchema } from "@/dtos/gasto.schema";
import { createGastoService } from "@/services/gasto/gasto.service";

function zodErrorToMessage(err: ZodError) {
  return err.issues
    .map((issue: ZodIssue) => {
      const path = issue.path.length ? issue.path.join(".") : "body";
      return `${path}: ${issue.message}`;
    })
    .join(" | ");
}

export async function POST(req: NextRequest) {
    try {
    const body = await req.json();
    const parsed = createGastoSchema.parse(body);

    const erro = await barrar(req, { ciclo: parsed.cicloId });
    if (erro) return erro;

    const valorCents = Math.round(parsed.valorCents ?? 0);

    const gasto = await createGastoService({
      ...parsed,
      valorCents,
    });

    return NextResponse.json(gasto, { status: 201 });
  } catch (err) {
    if (err instanceof ZodError) {
      return NextResponse.json({ error: zodErrorToMessage(err) }, { status: 422 });
    }
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 });
  }
}