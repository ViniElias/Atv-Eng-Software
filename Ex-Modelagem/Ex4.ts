enum StatusPedido {
    Pendente = "Pendente",
    Processando = "Processando",
    Enviado = "Enviado",
    Entregue = "Entregue",
    Cancelado = "Cancelado"
}

class Pedido {
    id: string;
    cliente: string;
    private _status: StatusPedido;

    constructor(id: string, cliente: string) {
        this.id = id;
        this.cliente = cliente;
        this._status = StatusPedido.Pendente;
    }

    get status(): StatusPedido {
        return this._status;
    }

    atualizarStatus(novoStatus: StatusPedido): void {
        if (this._status === StatusPedido.Entregue || this._status === StatusPedido.Cancelado) {
            throw new Error("Um pedido finalizado não pode ter seu status alterado.");
        }

        this._status = novoStatus;
    }
}
