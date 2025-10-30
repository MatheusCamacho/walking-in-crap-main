import { Guerreiro } from "./Guerreiro";
import { Priest } from "./Priest";
import PromptSync from "prompt-sync";

const prompt = PromptSync();

const g1 = new Guerreiro("Ragnar");
const p1 = new Priest("Fábio de Melo");

const personagens = [g1, p1];

while (true) {
  console.log("\n+------------MENU--------------+");
  console.log("|1. Listar status              |");
  console.log("|2. Atacar                     |");
  console.log("|3. Treinar habilidade         |");
  console.log("|4. Regenerar vida             |");
  console.log("|9. Sair                       |");
  console.log("+------------------------------+");

  const escolha = Number(prompt("Escolha uma opção: "));
  
  if (escolha === 9) {
    console.log("👋 Encerrando...");
    break;
  }

  switch (escolha) {
    case 1:
      console.table(
        personagens.map((p) => ({
          Nome: p.nome,
          Vida: `${p.vidaAtual}/${p.vidaMaxima}`,
          Força: p.forca,
          Ataque: p.poderAtaque,
        }))
      );
      break;

    case 2:
      console.log("\nQuem vai atacar?");
      personagens.forEach((p, i) => console.log(`${i + 1} - ${p.nome}`));

      const atacante = Number(prompt("Escolha o atacante: ")) - 1;
      const alvo = Number(prompt("Escolha o alvo: ")) - 1;

      if (atacante === alvo) {
        console.log("❌ Um personagem não pode atacar a si mesmo!");
        break;
      }

      const atacantePersonagem = personagens[atacante];
      const alvoPersonagem = personagens[alvo];

      if (atacantePersonagem && alvoPersonagem) {
        atacantePersonagem.atacar(alvoPersonagem);
      } else {
        console.log("❌ Escolha inválida!");
      }
      break;

    case 3:
      console.log("\nQuem vai treinar?");
      personagens.forEach((p, i) => console.log(`${i + 1} - ${p.nome}`));

      const idxTreino = Number(prompt("Escolha: ")) - 1;
      const personagemTreino = personagens[idxTreino];

      if (personagemTreino) {
        try {
          personagemTreino.aprimorarHabilidadePrincipal();
        } catch (e) {
          console.log("❌ " + (e as Error).message);
        }
      } else {
        console.log("❌ Escolha inválida!");
      }
      break;

    case 4:
      console.log("\nQuem vai regenerar?");
      personagens.forEach((p, i) => console.log(`${i + 1} - ${p.nome}`));

      const idxRegen = Number(prompt("Escolha: ")) - 1;
      const personagemRegen = personagens[idxRegen];

      if (personagemRegen) {
        personagemRegen.regenerarVida();
      } else {
        console.log("❌ Escolha inválida!");
      }
      break;

    default:
      console.log("❌ Opção inválida!");
      break;
  }
}
