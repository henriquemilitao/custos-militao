import { NextRequest, NextResponse } from "next/server";
import { barrar } from "@/lib/acesso";
import { badRequest, notFound, serverError } from "@/lib/http";
import { togglePagarGastoService } from "@/services/gasto/gasto.service";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;

  if (!id) {
    return badRequest();
  }

  try {
    const erro = await barrar(req, { gasto: id });
    if (erro) return erro;

    const gasto = await togglePagarGastoService(id);

    if (!gasto) {
      return notFound();
    }

    return NextResponse.json(gasto, { status: 200 });
  } catch (error) {
    console.error(error);
    return serverError();
  }
}
