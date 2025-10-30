import { Util } from "./Util";

export class Personagem {
  nome: string;
  forca: number;
  habilidadeMental: number;
  poderAtaque: number;
  esquiva: number;
  resistencia: number;
  vidaAtual: number;
  vidaMaxima: number;

  constructor(nome: string) {
    this.nome = nome;
    this.forca = 0;
    this.habilidadeMental = 0;
    this.poderAtaque = 0;
    this.esquiva = 0;
    this.resistencia = 0;
    this.vidaMaxima = 1;
    this.vidaAtual = 1;
  }

  atacar(alvo: Personagem): void {
    if (!this.estaVivo() || !alvo.estaVivo()) return;

    console.log(`${this.nome} atacou ${alvo.nome}!`);

    // Cálculo de esquiva e resistência
    const esquivou = Util.gerarNumeroAleatoria(0, 100) < alvo.esquiva;
    if (esquivou) {
      console.log(`${alvo.nome} esquivou do ataque!`);
      return;
    }

    const dano = Math.floor(this.poderAtaque * (1 - alvo.resistencia / 100));
    alvo.receberDano(dano);
    console.log(`${alvo.nome} recebeu ${dano} de dano!`);
  }

  contraAtacar(alvo: Personagem): void {
    if (!this.estaVivo()) return;
    console.log(`${this.nome} realizou um contra-ataque em ${alvo.nome}!`);
    this.atacar(alvo);
  }

  receberDano(dano: number): void {
    this.vidaAtual -= dano;
    if (this.vidaAtual < 0) this.vidaAtual = 0;
  }

  aprimorarHabilidadePrincipal(): void {
    console.log(`${this.nome} não possui habilidade especial.`);
  }

  regenerarVida(): void {
    console.log(`${this.nome} não possui habilidade de regeneração.`);
  }

  estaVivo(): boolean {
    return this.vidaAtual > 0;
  }
}
