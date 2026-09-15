// Espera o HTML da página terminar de ser carregado.
document.addEventListener("DOMContentLoaded", function () {

    // Procura no HTML o botão que abre o modal de Iniciantes, transofma ele em botão que vai abrir a seleção clicada.
    const botaoIniciantes = document.querySelector(".seleciona-treino-inicio");

    // Procura no HTML o modal que possui o ID "interacao-modal", que é a que será aberta ao clicar na const botaoIniciantes.
    const modalIniciantes = document.getElementById("interacao-modal");

    // Procura no HTML o botão que fecha o modal.
    const botaoFecharModal = document.querySelector(".botao-fechar-modal");

    // Verifica se o botão de Iniciantes foi encontrado.
    if (botaoIniciantes) {

        // Fica esperando o usuário clicar no botão de Iniciantes.
        botaoIniciantes.addEventListener("click", function () {

            // Abre o elemento <dialog> na tela.
            modalIniciantes.showModal();
        });
    }
    

    // Verifica se o botão de fechar foi encontrado.
    if (botaoFecharModal) {

        // Fica esperando o usuário clicar no botão X.
        botaoFecharModal.addEventListener("click", function () {

            // Fecha o <dialog> que está aberto.
            modalIniciantes.close();
            
        });
    }
    const opcaoTreinoUm = document.getElementById("opcao1-treino-modal");

    const modalTreinoUM = document.getElementById("modal-lista-treino");

    const botoesFechar = document.querySelectorAll(".botao-fechar-modal")

    //for para fechar todos os botões fechar existentes no site, que estão na mesma classe .botao-fechar-modal
    //para cada item de botoesFechar, for, faça isso: (em cada vez o botao do momento se chamará botaoFecharDaVez)
    botoesFechar.forEach(function(botaoFecharDaVez){
        //botaoFecharDaVez variável temporária que representa o botão que o forEach está processando naquele momento
        //aqui o código diz ao botaofechar da vez "espere um clique"
        botaoFecharDaVez.addEventListener("click", function(){

            //essa variável pega o valor de botaoFecharDaVez.dataset.modal (classe do botao da vez) e atribui a ela
            const idDoModal = botaoFecharDaVez.dataset.modal;

            const modal = 
        })
    })
    
    if (opcaoTreinoUm) {
        opcaoTreinoUm.addEventListener("click", function(){
            modalIniciantes.close();
            modalTreinoUM.showModal();
        })
    }
   
    if (botaoFecharModal) {
    
            // Fica esperando o usuário clicar no botão X.
            botaoFecharModal.addEventListener("click", function () {
    
                // Fecha o <dialog> que está aberto.
                modalTreinoUM.close();
            });
        }
    
});