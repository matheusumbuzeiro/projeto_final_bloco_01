import { Agendamento } from "../model/Agendamento";

export interface AgendamentoRepository {
  listarTodos(): void;
  cadastrar(agendamento: Agendamento): void;
  deletar(id: number): void;
  atualizar(id: number, novoAgendamento: Agendamento): void;
  buscarPorId(id: number): Agendamento | undefined;
}
