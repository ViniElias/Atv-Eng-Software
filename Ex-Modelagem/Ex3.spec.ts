import { describe, it, expect } from '@jest/globals';
import { Aluno } from './Ex3';

describe('Classe Aluno', () => {

    it('deve criar um aluno com nome e lista de notas vazia', () => {
        const aluno = new Aluno("João");
        expect(aluno.nome).toBe("João");
        expect(aluno.notas.length).toBe(0);
    });

    it('deve adicionar uma nota válida', () => {
        const aluno = new Aluno("Maria");
        aluno.adicionarNota(8);
        expect(aluno.notas).toContain(8);
        expect(aluno.notas.length).toBe(1);
    });

    it('deve lançar um erro ao tentar adicionar uma nota inválida', () => {
        const aluno = new Aluno("Pedro");
        
        expect(() => aluno.adicionarNota(-1)).toThrow("A nota deve estar entre 0 e 10.");
        expect(() => aluno.adicionarNota(11)).toThrow("A nota deve estar entre 0 e 10.");
    });

    it('deve proteger o array original de notas contra modificações externas', () => {
        const aluno = new Aluno("Ana");
        aluno.adicionarNota(5);
        
        const notasCopia = aluno.notas;
        notasCopia.push(10); 
        
        expect(aluno.notas.length).toBe(1);
        expect(aluno.notas).not.toContain(10);
    });

    it('deve retornar média 0 se o aluno não tiver notas', () => {
        const aluno = new Aluno("Lucas");
        expect(aluno.calcularMedia()).toBe(0);
    });

    it('deve calcular a média correta das notas adicionadas', () => {
        const aluno = new Aluno("Carla");
        aluno.adicionarNota(7);
        aluno.adicionarNota(9);
        aluno.adicionarNota(8);
        
        expect(aluno.calcularMedia()).toBe(8);
    });
});
