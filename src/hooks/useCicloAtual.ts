import useSWR, { KeyedMutator } from "swr";
import { CicloAtualDTO } from "@/dtos/ciclo.dto";

export type CicloResponse = {
  ciclo: CicloAtualDTO | null;
  dataInicio: string;
  dataFim: string;
};

// O id da conta entra só na chave do cache: assim, trocar de conta não mostra os dados da anterior.
const fetcher = async ([url]: [url: string, userId: string]) => {
  const res = await fetch(url);
  if (res.status === 401) window.location.href = "/authentication";
  if (!res.ok) throw new Error("Não foi possível carregar o mês");
  return res.json();
};

export function useCicloAtual(
  userId: string,
  dataInicio?: string,
  dataFim?: string
) {
  const shouldFetch = Boolean(userId);

  const { data, error, isLoading, mutate } = useSWR<CicloResponse>(
    shouldFetch
      ? [`/api/ciclos/atual${dataInicio && dataFim ? `?dataInicio=${dataInicio}&dataFim=${dataFim}` : ""}`, userId]
      : null,
    fetcher,
    { keepPreviousData: true }
  );

  return {
    cicloAtual: data?.ciclo ?? null,
    dataInicio: data?.dataInicio,
    dataFim: data?.dataFim,
    isLoading,
    isError: error,
    mutateCiclo: mutate as KeyedMutator<CicloResponse>,
  };
}