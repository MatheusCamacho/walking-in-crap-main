import { Personagem } from "./Personagem";
import { Util } from "./Util";

export class Guerreiro extends Personagem {
  constructor(nome: string) {
    super(nome + " Warrior");

    this.forca = Util.gerarNumeroAleatoria(100, 1000);
    this.habilidadeMental = 0;
    this.esquiva = Util.gerarNumeroAleatoria(0, 50);
    this.resistencia = Util.gerarNumeroAleatoria(10, 90);
    this.vidaMaxima = Util.gerarVida(10000, 40000);
    this.vidaAtual = this.vidaMaxima;
    this.poderAtaque = this.forca * 10;
  }

  aprimorarHabilidadePrincipal(): void {
    this.forca = Math.floor(this.forca * 1.1);
    this.poderAtaque = this.forca * 10;
    console.log(`${this.nome} treinou e aumentou sua força!`);
  }

  regenerarVida(): void {
    const cura = Math.floor(this.vidaMaxima * 0.05);
    this.vidaAtual += cura;
    if (this.vidaAtual > this.vidaMaxima) this.vidaAtual = this.vidaMaxima;
    console.log(`${this.nome} regenerou ${cura} de vida.`);
  }
}
