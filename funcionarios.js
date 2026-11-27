class Funcionario {
  #salario; 

  constructor(nome, cargo, salario) {
    this.nome = nome;
    this.cargo = cargo;
    this.#salario = salario;
  }

  apresentar() {
    return `Olá, meu nome é ${this.nome} e eu sou ${this.cargo}.`;
  }

  calcularBonus() {
    return this.#salario * 0.1;
  }

  verSalario() {
    return this.#salario;
  }

  aumentarSalario(valor) {
    if (valor <= 0) {
      console.log("O valor do aumento deve ser maior que zero.");
      return;
    }
    this.#salario += valor;
  }
}

class Desenvolvedor extends Funcionario {
  constructor(nome, cargo, salario, linguagem) {
    super(nome, cargo, salario);
    this.linguagem = linguagem;
  }

  apresentar() {
    return `${super.apresentar()} Programo em ${this.linguagem}.`;
  }

  calcularBonus() {
    return this.verSalario() * 0.2;
  }
}

class Designer extends Funcionario {
  constructor(nome, cargo, salario, ferramenta) {
    super(nome, cargo, salario);
    this.ferramenta = ferramenta;
  }

  apresentar() {
    return `${super.apresentar()} Eu uso o ${this.ferramenta}.`;
  }

  calcularBonus() {
    return this.verSalario() * 0.15;
  }
}

const dev = new Desenvolvedor("Miguel", "Desenvolvedor Back-end", 6000, "JavaScript");
const designer = new Designer("Fernanda", "Designer UI/UX", 5000, "Figma");

for (const f of [dev, designer]) {
  console.log(f.apresentar());
  console.log(`Salário atual: R$ ${f.verSalario().toFixed(2)}`);
  console.log(`Bônus: R$ ${f.calcularBonus().toFixed(2)}`);
  console.log("-----------------------------");
}

dev.aumentarSalario(500);
console.log(`Salário do dev após aumento: R$ ${dev.verSalario().toFixed(2)}`);
console.log(`Novo bônus do dev: R$ ${dev.calcularBonus().toFixed(2)}`);