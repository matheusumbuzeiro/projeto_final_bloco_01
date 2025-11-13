import { Agendamento } from "./Agendamento";
export class AgendamentoSobrancelha extends Agendamento {
  constructor(id: number, clienteId: number) {
    super(id, clienteId, "Sobrancelha", 20);
  }
  exibirDetalhes(): void {
    console.log(`ID ${this.getId()} |
     Serviço: ${this.getServico()} |
      Valor: R$${this.getValor()}`);
  }
}