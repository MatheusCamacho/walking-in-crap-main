import { Personagem } from "./Personagem";
import { Util } from "./Util";

export class Priest extends Personagem {
  constructor(nome: string) {
    super(nome + " Priest");

    this.forca = 0;
    this.habilidadeMental = 0;
    this.esquiva = 0;
    this.resistencia = 0;
    this.vidaMaxima = Util.gerarVida(1000, 8000);
    this.vidaAtual = this.vidaMaxima;
    this.poderAtaque = 0;
  }

  atacar(alvo: Personagem): void {
    console.log(`${this.nome} tenta converter ${alvo.nome}...`);

    const chanceConversao = Util.gerarNumeroAleatoria(1, 100);
    if (chanceConversao <= 40) {
      alvo.vidaAtual = 0;
      console.log(`${alvo.nome} foi convertido! O padre venceu!`);
    } else {
      console.log(`A conversão falhou!`);
    }
  }

  aprimorarHabilidadePrincipal(): void {
    throw new Error("Este personagem não pode executar esta ação.");
  }

  regenerarVida(): void {
    const cura = Math.floor(this.vidaMaxima * 0.1);
    this.vidaAtual += cura;
    if (this.vidaAtual > this.vidaMaxima) this.vidaAtual = this.vidaMaxima;
    console.log(`${this.nome} regenerou ${cura} de vida.`);
  }
}
