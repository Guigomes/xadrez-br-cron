/**
 * Quais rodadas lidas nesta execução viram aviso no app: só as 2 últimas do grupo.
 *
 * Torneio cadastrado no meio ou no fim (ex.: Sul-Americano 2026, importado no último dia)
 * entrava com todas as rodadas de uma vez e cada resultado antigo virava push: 2.142 avisos
 * em 6 minutos, e quem acompanha o enxadrista recebia rodadas de dias atrás. Rodada antiga
 * que mudou (correção de resultado pela arbitragem) continua sendo gravada, só não notifica.
 */
export function roundsWorthNotifying(
  candidates: ReadonlyMap<string, number>,
  latestRound: number,
): string[] {
  return [...candidates]
    .filter(([, roundNumber]) => roundNumber >= latestRound - 1)
    .sort((a, b) => a[1] - b[1])
    .map(([roundId]) => roundId);
}
