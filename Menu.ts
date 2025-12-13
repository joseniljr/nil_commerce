import readlinesync = require("readline-sync");
import { colors } from "./src/util/Colors";
import { Produto } from "./src/model/Produto";
import { ProdutoController } from "./src/controller/ProdutoController";

export function main() {

    let opcao: number;
    const produtoController = new ProdutoController();

    while (true) {

        console.log(colors.fg.cyan);
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("                    NIL COMMERCE                     ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");
        console.log("            1 - Cadastrar Produto                    ");
        console.log("            2 - Listar Todos os Produtos             ");
        console.log("            3 - Buscar Produto por ID                ");
        console.log("            4 - Atualizar Dados do Produto           ");
        console.log("            5 - Apagar Produto                       ");
        console.log("            6 - Sair                                 ");
        console.log("                                                     ");
        console.log("*****************************************************");
        console.log("                                                     ");

        console.log( "Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");
        console.log(colors.reset)

        if (opcao == 6) {
            console.log(colors.fg.green, "\nNIL COMMERCE - Seu mundo, em um clique!");
            sobre();
            process.exit(0);
        }

        switch (opcao) {

            case 1:
                console.log(colors.fg.yellowstrong, "\nCadastrar Produto\n", colors.reset);

                let nome = readlinesync.question("Nome do Produto: ");
                let preco = readlinesync.questionFloat("Preco: ");
                let estoque = readlinesync.questionInt("Estoque: ");

                produtoController.cadastrar(new Produto(0, nome, preco, estoque));
                break;

            case 2:
                console.log(colors.fg.yellowstrong, "\nListar Todos os Produtos\n", colors.reset);
                produtoController.listarTodos();
                break;

            case 3:
                console.log(colors.fg.yellowstrong, "\nBuscar Produto por ID\n", colors.reset);
                let id = readlinesync.questionInt("ID do Produto: ");
                produtoController.buscarPorId(id);
                break;

            case 4:
                console.log(colors.fg.yellowstrong, "\nAtualizar Dados do Produto\n", colors.reset);

                let idAtualizar = readlinesync.questionInt("ID do Produto: ");
                let nomeNovo = readlinesync.question("Novo Nome: ");
                let precoNovo = readlinesync.questionFloat("Novo Preco: ");
                let estoqueNovo = readlinesync.questionInt("Novo Estoque: ");

                produtoController.atualizar(new Produto(idAtualizar, nomeNovo, precoNovo, estoqueNovo));
                break;

            case 5:
                console.log(colors.fg.yellowstrong, "\nApagar Produto\n", colors.reset);
                let idDeletar = readlinesync.questionInt("ID do Produto: ");
                produtoController.deletar(idDeletar);
                break;

            default:
                console.log(colors.fg.redstrong, "\nOpção Invalida!\n", colors.reset);
                break;
        }
    }
}

export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Josenil Soares");
    console.log("Generation Brasil - josenils@genstudents.org");
    console.log("https://github.com/joseniljr/nil_commerce.git");
    console.log("*****************************************************");
}

main();
