import { Agendamento } from "./Agendamento";
export class AgendamentoCombo extends Agendamento {
  constructor(id: number, clienteId: number) {
    super(id, clienteId, "Combo", 90);
  }
  exibirDetalhes(): void {
    console.log(`ID ${this.getId()} |
    Serviço: ${this.getServico()} |
    Valor: R$${this.getValor()}`);
  }
}