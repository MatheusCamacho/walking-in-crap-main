import { fakerPT_BR } from "@faker-js/faker";

export class Util {
  static gerarNumeroAleatoria(minimo: number, maximo: number): number {
    return minimo + Math.round(Math.random() * (maximo - minimo));
  }

  static gerarNome(): string {
    return fakerPT_BR.person.firstName();
  }

  static gerarVida(min: number, max: number): number {
    return this.gerarNumeroAleatoria(min, max);
  }
}
