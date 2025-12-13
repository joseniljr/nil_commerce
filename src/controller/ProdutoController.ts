import { Produto } from "../model/Produto"; 
import { ProdutoRepository } from "../repository/ProdutoRepository";

export class ProdutoController implements ProdutoRepository {

    private listaProdutos: Array<Produto> = [];
    private id: number = 0;

    private gerarId(): number {
        return ++this.id;
    }

    listarTodos(): void {
        if (this.listaProdutos.length === 0) {
            console.log("\nNenhum produto cadastrado!\n");
        } else {
            this.listaProdutos.forEach(produto => produto.visualizar());
        }
    }

    buscarPorId(id: number): void {
        const produto = this.listaProdutos.find(p => p.id === id);

        if (!produto) {
            console.log("\nProduto não encontrado!\n");
        } else {
            produto.visualizar();
        }
    }

    cadastrar(produto: Produto): void {
        produto = new Produto(this.gerarId(), produto.nome, produto.preco, produto.estoque);
        this.listaProdutos.push(produto);
        console.log("\nProduto cadastrado com sucesso!\n");
    }

    atualizar(produtoAtualizado: Produto): void {
        const index = this.listaProdutos.findIndex(p => p.id === produtoAtualizado.id);

        if (index === -1) {
            console.log("\nProduto não encontrado!\n");
            return;
        }

        this.listaProdutos[index] = produtoAtualizado;
        console.log("\nProduto atualizado com sucesso!\n");
    }

    deletar(id: number): void {
        const index = this.listaProdutos.findIndex(p => p.id === id);

        if (index === -1) {
            console.log("\nProduto não encontrado!\n");
            return;
        }

        this.listaProdutos.splice(index, 1);
        console.log("\nProduto deletado com sucesso!\n");
    }
}
