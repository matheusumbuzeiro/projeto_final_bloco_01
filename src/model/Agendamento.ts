export abstract class Agendamento {
  constructor(
    protected id: number,
    protected clienteId: number,
    protected servico: string,
    protected valor: number
  ) {}

  public getId(): number {
    return this.id;
  }

  public getClienteId(): number {
    return this.clienteId;
  }

  public getServico(): string {
    return this.servico;
  }

  public getValor(): number {
    return this.valor;
  }

  public setValor(valor: number): void {
    this.valor = valor;
  }

  public abstract exibirDetalhes(): void;
}
