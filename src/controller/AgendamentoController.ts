import { AgendamentoRepository } from "../repository/AgendamentoRepository";
import { Agendamento } from "../model/Agendamento";

export class AgendamentoController implements AgendamentoRepository {
  atualizar(id: number, novoAgendamento: Agendamento): void {
      throw new Error("Method not implemented.");
  }
  private lista: Agendamento[] = [];
  listarTodos(): void {
    if (this.lista.length === 0) console.log("Nenhum agendamento.");
    else this.lista.forEach(a => a.exibirDetalhes());
  }
  cadastrar(ag: Agendamento): void { this.lista.push(ag); }
  deletar(id: number): void { this.lista = this.lista.filter(a => a.getId() !== id); }
  buscarPorId(id: number): Agendamento | undefined {
     return this.lista.find(a => a.getId() === id); }
}