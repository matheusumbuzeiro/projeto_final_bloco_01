import { Agendamento } from "./Agendamento";

export class AgendamentoCabelo extends Agendamento {
  constructor(id: number, clienteId: number) {
    super(id, clienteId, "Corte de Cabelo", 50);
  }

  public exibirDetalhes(): void {
    console.log(`Agendamento ${this.getId()} | 
    Serviço: ${this.getServico()} | 
    Valor: R$${this.getValor()}`);
  }
}