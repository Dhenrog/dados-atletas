class Atleta {
    constructor(nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas;
    }

    obtemNomeAtleta() {
        return this.nome;
    }

    obtemIdadeAtleta() {
        return this.idade;
    }

    obtemPesoAtleta() {
        return this.peso;
    }

    obtemAlturaAtleta() {
        return this.altura;
    }

    obtemNotasAtleta() {
        return this.notas;
    }

    calculaCategoria() {
        if (this.idade >= 9 && this.idade <= 11) {
            return "Infantil";
        } else if (this.idade === 12 || this.idade === 13) {
            return "Juvenil";
        } else if (this.idade === 14 || this.idade === 15) {
            return "Intermediário";
        } else if (this.idade >= 16 && this.idade <= 30) {
            return "Adulto";
        } else {
            return "Sem categoria";
        }
    }

    calculaIMC() {
        const imc = this.peso / (this.altura * this.altura);
        return imc;
    }

    calculaMediaValida() {
        const notasOrdenadas = this.notas
            .map(nota => Number(nota))
            .sort((a, b) => a - b);

        const notasValidas = notasOrdenadas.slice(1, 4);

        const somaNotas = notasValidas.reduce((acumulador, nota) => acumulador + nota, 0);

        const mediaValida = somaNotas / notasValidas.length;

        return mediaValida;
    }

    obtemCategoria() {
        return this.calculaCategoria();
    }

    obtemIMC() {
        return this.calculaIMC();
    }

    obtemMediaValida() {
        return this.calculaMediaValida();
    }

    exibeInformacoes() {
        const notasFormatadas = this.notas.join(',');

        console.log(`Nome: ${this.obtemNomeAtleta()}`);
        console.log(`Idade: ${this.obtemIdadeAtleta()}`);
        console.log(`Peso: ${this.obtemPesoAtleta()}`);
        console.log(`Altura: ${this.obtemAlturaAtleta()}`);
        console.log(`Notas: ${notasFormatadas}`);
        console.log(`Categoria: ${this.obtemCategoria()}`);
        const imcFormatado = this.obtemIMC().toString().replace('.', ',');
        console.log(`IMC: ${imcFormatado}`);
        const mediaFormatada = this.obtemMediaValida().toFixed(10).replace('.', ',').replace(/,0+$/, '');
        console.log(`Média válida: ${mediaFormatada}`);
    }
}

const atleta = new Atleta("Cesar Abascal",
    30, 80, 1.70,
    [10, 9.34, 8.42, 10, 7.88]);

atleta.exibeInformacoes();