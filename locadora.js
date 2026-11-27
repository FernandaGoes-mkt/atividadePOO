class Veiculo {
  #diaria;

  constructor(marca, modelo, diaria) {
    this.marca = marca;
    this.modelo = modelo;
    this.#diaria = diaria;
  }

  descricao() {
    return `${this.marca} ${this.modelo}`;
  }

  getDiaria() {
    return this.#diaria;
  }

  calcularAluguel(dias) {
    return this.#diaria * dias;
  }
}

class Carro extends Veiculo {
  constructor(marca, modelo, diaria, portas) {
    super(marca, modelo, diaria);
    this.portas = portas;
  }

  descricao() {
    return `${super.descricao()} - ${this.portas} portas`;
  }

  calcularAluguel(dias) {
    return this.getDiaria() * dias * 1.15;
  }
}

class Moto extends Veiculo {
  constructor(marca, modelo, diaria, cilindradas) {
    super(marca, modelo, diaria);
    this.cilindradas = cilindradas;
  }

  descricao() {
    return `${super.descricao()} - ${this.cilindradas}cc`;
  }

  calcularAluguel(dias) {
    return this.getDiaria() * dias * 0.9;
  }
}

class Locadora {
  constructor() {
    this.veiculos = [];
  }

  adicionarVeiculo(veiculo) {
    this.veiculos.push(veiculo);
  }

  listarVeiculos() {
    this.veiculos.forEach((v, i) => {
      console.log(`${i + 1}. ${v.descricao()} | Diária: R$ ${v.getDiaria().toFixed(2)}`);
    });
  }

  calcularTotal(dias) {
    return this.veiculos.reduce((total, v) => total + v.calcularAluguel(dias), 0);
  }

  removerVeiculo(modelo) {
    const tamanhoAntes = this.veiculos.length;
    this.veiculos = this.veiculos.filter((v) => v.modelo !== modelo);
    return this.veiculos.length < tamanhoAntes;
  }
}

const carro = new Carro("Fiat", "Argo", 150, 4);
const moto = new Moto("Honda", "CB 500", 100, 500);

const locadora = new Locadora();
locadora.adicionarVeiculo(carro);
locadora.adicionarVeiculo(moto);

console.log("=== Veículos da locadora ===");
locadora.listarVeiculos();

console.log("\n=== Aluguel por 3 dias ===");
for (const v of locadora.veiculos) {
  console.log(`${v.descricao()}: R$ ${v.calcularAluguel(3).toFixed(2)}`);
}

console.log(`\nTotal da locadora (3 dias): R$ ${locadora.calcularTotal(3).toFixed(2)}`);

console.log("\n=== Removendo o CB 500 ===");
console.log(locadora.removerVeiculo("CB 500") ? "Removido com sucesso." : "Modelo não encontrado.");
locadora.listarVeiculos();