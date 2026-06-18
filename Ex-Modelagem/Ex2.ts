class Produto {
    id: string;
    nome: string;
    private _preco: number;

    constructor(id: string, nome: string, preco: number) {
        this.id = id;
        this.nome = nome;
        this._preco = preco;
    }

    get preco(): number {
        return this._preco;
    }

    atualizarPreco(novoPreco: number): void {
        if (novoPreco <= 0) {
            throw new Error("Preço deve ser maior que 0");
        }
        this._preco = novoPreco;
    }
}

class ItemPedido {
    produtoId: string;
    produtoNome: string;
    precoUnitario: number;
    quantidade: number;

    constructor(produtoId: string, produtoNome: string, precoUnitario: number, quantidade: number) {
        this.produtoId = produtoId;
        this.produtoNome = produtoNome;
        this.precoUnitario = precoUnitario;
        this.quantidade = quantidade;
    }

    calcularSubtotal(): number {
        return this.precoUnitario * this.quantidade;
    }
}