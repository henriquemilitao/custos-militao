import { auth } from "@/lib/auth";
import { notFound, unauthorized } from "@/lib/http";
import { prisma } from "@/lib/prisma";

// Cada consulta sobe até o ciclo, que é quem guarda o dono.
const contarDoUsuario = {
  ciclo: (id: string, userId: string) => prisma.ciclo.count({ where: { id, userId } }),
  semana: (id: string, userId: string) => prisma.semana.count({ where: { id, ciclo: { userId } } }),
  economia: (id: string, userId: string) => prisma.economia.count({ where: { id, ciclo: { userId } } }),
  gasto: (id: string, userId: string) => prisma.gasto.count({ where: { id, ciclo: { userId } } }),
  registro: (id: string, userId: string) => prisma.registroGasto.count({ where: { id, gasto: { ciclo: { userId } } } }),
};

type Itens = Partial<Record<keyof typeof contarDoUsuario, string>>;

export async function usuarioLogado(req: Request): Promise<string | null> {
  const session = await auth.api.getSession({ headers: req.headers });
  return session?.user.id ?? null;
}

/**
 * Resposta de erro para quem não pode seguir, ou null para quem pode.
 * Sem login é 401. Item de outra pessoa é 404, para não contar que ele existe.
 */
export async function barrar(req: Request, itens: Itens = {}) {
  const userId = await usuarioLogado(req);
  if (!userId) return unauthorized();

  for (const [tipo, id] of Object.entries(itens) as [keyof Itens, string | undefined][]) {
    if (id !== undefined && (await contarDoUsuario[tipo](id, userId)) === 0) return notFound();
  }
  return null;
}
