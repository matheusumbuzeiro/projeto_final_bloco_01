import { Agendamento } from "../model/Agendamento";

export interface AgendamentoRepository {
  listarTodos(): void;
  cadastrar(agendamento: Agendamento): void;
  deletar(id: number): void;
  buscarPorId(id: number): Agendamento | undefined;
}
