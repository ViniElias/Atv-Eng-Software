export class Aluno {
    nome: string;
    private _notas: number[];

    constructor(nome: string) {
        this.nome = nome;
        this._notas = [];
    }

    adicionarNota(nota: number): void {
        if (nota < 0 || nota > 10) {
            throw new Error("A nota deve estar entre 0 e 10.");
        }
        this._notas.push(nota);
    }

    get notas(): number[] {
        return [...this._notas];
    }

    calcularMedia(): number {
        if (this._notas.length === 0) {
            return 0; 
        }
        
        const soma = this._notas.reduce((acc, nota) => acc + nota, 0);
        return soma / this._notas.length;
    }
}
