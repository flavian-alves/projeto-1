// OBS para selecionar uma classe usa document.querySelector(".seleciona-treino-inicio"); para IDs usa-se document.getElementById("modal-treino-iniciantes");
// Espera o HTML da página terminar de ser carregado.
document.addEventListener("DOMContentLoaded", function () {

    // Procura no HTML o botão que abre o modal de Iniciantes, transofma ele em botão que vai abrir a seleção clicada.
    const botaoIniciantes = document.querySelector(".seleciona-treino-inicio");

    // Procura no HTML o modal que possui o ID "modal-treino-iniciantes", que é a que será aberta ao clicar na const botaoIniciantes.
    const modalIniciantes = document.getElementById("modal-treino-iniciantes");

    // Verifica se o botão de Iniciantes foi encontrado.
    if (botaoIniciantes) {

        // Fica esperando o usuário clicar no botão de Iniciantes.
        botaoIniciantes.addEventListener("click", function () {

            // Abre o elemento <dialog> na tela.
            modalIniciantes.showModal();
        });
    }


    // Procura no HTML o botão que abre o modal de com a Opcoes de treino no dia 1 de treino, transofma ele em botão que vai abrir a seleção clicada.
    const opcaoTreinoUm = document.getElementById("opcao1-treino-modal");

    // Procura no HTML o botão que abre o modal de Iniciantes, transofma ele em botão que vai abrir a seleção clicada.
    const modalTreinoUM = document.getElementById("modal-lista-treino-dia1");

    if (opcaoTreinoUm) {
        opcaoTreinoUm.addEventListener("click", function(){
            modalIniciantes.close();
            modalTreinoUM.showModal();
        })
    }

    const botoesFechar = document.querySelectorAll(".botao-fechar-modal");

    // for para fechar todos os botões fechar existentes no site, que estão na mesma classe .botao-fechar-modal
    // para cada item de botoesFechar, for, faça isso: (em cada vez o botao do momento se chamará botaoFecharDaVez)
    botoesFechar.forEach(function(botaoFecharDaVez){
        //botaoFecharDaVez variável temporária que representa o botão que o forEach está processando naquele momento
        //aqui o código diz ao botaofechar da vez, "espere um clique"
        botaoFecharDaVez.addEventListener("click", function(){

            //essa variável pega o valor de botaoFecharDaVez.dataset.modal (classe do botao da vez) e atribui a ela, esse valor no html é a string associada ao data-modal colocado no botão, é como se fosse um tipo de ID
            const idDoModal = botaoFecharDaVez.dataset.modal;
            //pega o elemento inteiro (nesse caso o botão) que o data-modal aponta e seta na const modal, ou seja, a variavel modal agora é o proprio botao fechar da pagina da vez(a que esta aberta no momento), independente do nome entre "" que ele recebe
            const modal = document.getElementById(idDoModal);
            modal.close();


        })
    })

    const botaoDetalhesDoTreino = document.querySelector(".card-exercicio");

    const abreDetalhesDoTreino = document.getElementById("modal-detalhes-exercicio");

    if (botaoDetalhesDoTreino) {
        botaoDetalhesDoTreino.addEventListener("click", function(){
            modalTreinoUM.close();
            abreDetalhesDoTreino.showModal();
        })
    }


    const voltatModal = document.querySelector("botao-voltar-modal");
    

    
});