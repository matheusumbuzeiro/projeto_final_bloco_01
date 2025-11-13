import readlinesync = require("readline-sync");
import { AgendamentoCabelo } from "./src/model/AgendamentoCabelo";
import { AgendamentoController } from "./src/controller/AgendamentoController";
import { AgendamentoBarba } from "./src/model/AgendamentoBarba";
import { AgendamentoCombo } from "./src/model/AgendamentoCombo";
import { AgendamentoSobrancelha } from "./src/model/AgendamentoSobrancelha";

interface Cliente {
  id: number;
  nome: string;
  telefone: string;
}

interface Agendamento {
  clienteId: number;
  servico: string;
  valor: number;
}

export function main() {
  let clientes: Cliente[] = [];
  let agendamentos: Agendamento[] = [];

  let opcao: number;
  let id = 1;
  let idCliente: number;
  let nome: string;
  let telefone: string;
  
  const servicos = [
    { nome: "Corte de Cabelo", valor: 50 },
    { nome: "Barba", valor: 40 },
    { nome: "Sobrancelha", valor: 20 },
    { nome: "Combo (Cabelo + Barba + Sobrancelha)", valor: 90 },
  ];

  while (true) {
    console.log("*****************************************************");
    console.log("               BARBEARIA DO MATHEUS               ");
    console.log("*****************************************************");
    console.log(" 1 - Criar Cadastro");
    console.log(" 2 - Agendar Corte de Cabelo (R$ 50)");
    console.log(" 3 - Agendar Barba (R$ 40)");
    console.log(" 4 - Agendar Sobrancelha (R$ 20)");
    console.log(" 5 - Agendar Combo (R$ 90)");
    console.log(" 6 - Listar Clientes");
    console.log(" 7 - Listar Agendamentos");
    console.log(" 8 - Sair");
    console.log("*****************************************************");

    opcao = readlinesync.questionInt("Escolha uma opcao: ");

    if (opcao === 8) {
      console.log("\nObrigado por usar a Barbearia do Matheus!");
      process.exit(0);
    }

    switch (opcao) {
      case 1:
        console.log("\n=== Criar Cadastro ===\n");
        nome = readlinesync.question("Digite seu nome: ");
        telefone = readlinesync.question("Digite seu telefone: ");

        clientes.push({ id, nome, telefone });
        console.log(`\nCliente cadastrado com sucesso! Seu ID é ${id}`);
        id++;
        keyPress();
        break;

      case 2:
      case 3:
      case 4:
      case 5:
        if (clientes.length === 0) {
          console.log("\nNenhum cliente cadastrado. Crie um cadastro primeiro!");
          keyPress();
          break;
        }

        console.log("\n=== Agendamento ===");
        idCliente = readlinesync.questionInt("Digite o ID do cliente: ");
        const cliente = clientes.find((c) => c.id === idCliente);

        if (!cliente) {
          console.log("\nCliente não encontrado!");
          keyPress();
          break;
        }

        const servico = servicos[opcao - 2];
        agendamentos.push({ clienteId: idCliente, servico: servico!.nome, valor: servico!.valor });

        console.log(`\nAgendamento realizado com sucesso para ${cliente.nome}!`);
        console.log(`Serviço: ${servico!.nome} - Valor: R$ ${servico!.valor}`);
        keyPress();
        break;

      case 6:
        console.log("\n=== Lista de Clientes ===\n");
        if (clientes.length === 0) {
          console.log("Nenhum cliente cadastrado.");
        } else {
          clientes.forEach((c) => {
            console.log(`ID: ${c.id} | Nome: ${c.nome} | Telefone: ${c.telefone}`);
          });
        }
        keyPress();
        break;

      case 7:
        console.log("\n=== Lista de Agendamentos ===\n");
        if (agendamentos.length === 0) {
          console.log("Nenhum agendamento realizado.");
        } else {
          agendamentos.forEach((a) => {
            const cliente = clientes.find((c) => c.id === a.clienteId);
            console.log(`Cliente: ${cliente?.nome} | Serviço: ${a.servico} | Valor: R$ ${a.valor}`);
          });
        }
        keyPress();
        break;

      default:
        console.log("\nOpção inválida!");
        keyPress();
        break;
    }
  }
}

function keyPress(): void {
  console.log("\nPressione ENTER para continuar...");
  readlinesync.prompt();
}

main();