import { Agendamento } from "./Agendamento";
export class AgendamentoBarba extends Agendamento {
  constructor(id: number, clienteId: number) {
    super(id, clienteId, "Barba", 40);
  }
  exibirDetalhes(): void {
    console.log(`ID ${this.getId()} | 
    Serviço: ${this.getServico()} | 
    Valor: R$${this.getValor()}`);
  }
}