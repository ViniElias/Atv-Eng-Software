class Livro {
    id: string;
    titulo: string;
    autor: string;
    disponivel: boolean;

    constructor(id: string, titulo: string, autor: string) {
        this.id = id;
        this.titulo = titulo;
        this.autor = autor;
        this.disponivel = true;
    }
}

class Usuario {
    id: string;
    nome: string;
    emprestimosAtivos: Emprestimo[];

    constructor(id: string, nome: string) {
        this.id = id;
        this.nome = nome;
        this.emprestimosAtivos = [];
    }
}

class Emprestimo {
    id: string;
    livro: Livro;
    usuario: Usuario;
    dataEmprestimo: Date;
    dataDevolucaoPrevista: Date;
    devolvido: boolean;

    constructor(id: string, livro: Livro, usuario: Usuario, dataDevolucaoPrevista: Date) {
        this.id = id;
        this.livro = livro;
        this.usuario = usuario;
        this.dataEmprestimo = new Date();
        this.dataDevolucaoPrevista = dataDevolucaoPrevista;
        this.devolvido = false;
    }
}