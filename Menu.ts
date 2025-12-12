import readlinesync = require("readline-sync")
import { colors } from "./src/util/Colors"; 


    export function main() {

        let opcao: number

        while (true) {

        console.log(colors.fg.cyan,);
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

        console.log("Entre com a opção desejada: ");
        opcao = readlinesync.questionInt("");
        

        if (opcao == 6) {
            console.log(colors.fg.green,"\nNIL COMMERCE  - Seu mundo, em um clique!");
            sobre();
            process.exit(0);
 
        }



    switch (opcao) {
            case 1:
                console.log(colors.fg.yellowstrong,"\n\nCadastrar Produto\n\n", colors.reset);

                break;
            case 2:
                console.log(colors.fg.yellowstrong,"\n\nListar Todos os Produtos\n\n", colors.reset);

                break;
            case 3:
                console.log(colors.fg.yellowstrong,"\n\nConsultar Produto por ID\n\n", colors.reset);

                break;
            case 4:
                console.log(colors.fg.yellowstrong,"\n\nAtualizar Dados do Produto\n\n", colors.reset);

                break;
            case 5:
                console.log(colors.fg.yellowstrong,"\n\nApagar Produto\n\n", colors.reset);

                break;
            case 6:
                console.log(colors.fg.cyanstrong,"\n\nSair\n\n", colors.reset);

                break;

            default:
                console.log(colors.fg.redstrong,"\nOpção Inválida!\n", colors.reset);
    }

    }

    }

export function sobre(): void {
    console.log("\n*****************************************************");
    console.log("Projeto Desenvolvido por: Josenil Soares  ");
    console.log("Generation Brasil - josenils@genstudents.org");
    console.log("https://github.com/joseniljr/nil_commerce.git");
    console.log("*****************************************************");
}

main();

    
