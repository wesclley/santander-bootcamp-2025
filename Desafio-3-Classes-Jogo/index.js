// Definição da Classe
class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        let ataque = "";

        // Estrutura de decisão para definir o tipo de ataque
        switch (this.tipo.toLowerCase()) {
            case "mago":
                ataque = "magia";
                break;
            case "guerreiro":
                ataque = "espada";
                break;
            case "monge":
                ataque = "artes marciais";
                break;
            case "ninja":
                ataque = "shuriken";
                break;
            default:
                ataque = "um ataque genérico";
        }

        console.log(`O ${this.tipo} atacou usando ${ataque}`);
    }
}

// Criando instâncias (objetos) da classe Heroi
const meuMago = new Heroi("Gandalf", 1000, "mago");
const meuGuerreiro = new Heroi("Aragorn", 87, "guerreiro");
const meuNinja = new Heroi("Hanzo", 30, "ninja");

// Chamando o método atacar para cada um
meuMago.atacar();      // Saída: O mago atacou usando magia
meuGuerreiro.atacar(); // Saída: O guerreiro atacou usando espada
meuNinja.atacar();     // Saída: O ninja atacou usando shuriken 
