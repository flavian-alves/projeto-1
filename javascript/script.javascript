// OBS para selecionar uma classe usa document.querySelector(".seleciona-treino-inicio"); para IDs usa-se document.getElementById("modal-treino-iniciantes");
// Espera o HTML da página terminar de ser carregado.

document.addEventListener("DOMContentLoaded", function () {
    
    // 1. PEGAR ELEMENTOS DO HTML
    
    // Procura no HTML o botão que abre o modal de Iniciantes, transofma ele em botão que vai abrir a seleção clicada.
    const botaoIniciantes = document.querySelector(".seleciona-treino-inicio");
    
    // Procura no HTML o modal que possui o ID "modal-treino-iniciantes", que é a que será aberta ao clicar na const botaoIniciantes.
    const modalIniciantes = document.getElementById("modal-treino-iniciantes");
    
    // Procura no HTML o botão que abre o modal de com a Opcoes de treino no dia 1 de treino, transofma ele em botão que vai abrir a seleção clicada.
    const opcaoTreinoUm = document.getElementById("opcao1-treino-modal");
    
    // Procura no HTML o botão que abre o modal de Iniciantes, transofma ele em botão que vai abrir a seleção clicada.
    const modalTreinoUm = document.getElementById("modal-lista-treino-dia1");
    
    // Procura no HTML o botão que abre os diferentes tipos de treino pela classe e a tranforma em botao
    const botaoDetalhesDoTreino = document.querySelector(".card-exercicio");
    
    // Botão que abre o modal 3 (detalhes do exercicio)
    const abreDetalhesDoTreino = document.getElementById("modal-detalhes-exercicio");
    
    //Cria um grupo com vários elementos que compartilham a mesma classe, ou seja todos os botões fechar de todos os modais e coloca todos nessa variavel
    const botoesFechar = document.querySelectorAll(".botao-fechar-modal");
    
    // Procura no HTML o botão que volta para o modal anterior, e torna ele clicavel
    const botoesVoltar = document.querySelectorAll(".botao-voltar-modal");
    
    // coloca na variavel treinoDiaUm o obejeto treinos que contém todos os treinos e coloca dentro dela todas a informações contidas no treino de agachamento
    const treinoDiaUm = treinos.agachamento;
    
    // 2. VARIÁVEIS DE CONTROLE
    
    //Array que guardará o histórico de páginas acessadas
    const historico = [];
    
    // 3. FUNÇÕES
    
    // Função que abre o modal ao ser chamada
    function abreModal (modal){
        modal.showModal();
    }
    
    // Função que fecha os modais
    function fechaModal (modal){
        modal.close();
    }
    
    // Função que volta para o modal anterior
    function voltarPagina(modalAtual){
        fechaModal(modalAtual);
        const anterior = historico.pop();
        
        if (anterior){
            anterior.showModal();
        }
    }

    // 4. O QUE OS BOTOES DEVEM FAZER

    // for para fechar todos os botões fechar existentes no site, que estão na mesma classe .botao-fechar-modal
    // para cada item de botoesFechar, for, faça isso: (em cada vez o botao do momento se chamará botaoFecharDaVez)
    botoesFechar.forEach(function(botaoFecharDaVez){
        //botaoFecharDaVez variável temporária que representa o botão que o forEach está processando naquele momento
        //aqui o código diz ao botaofechar da vez, "espere um clique"
        botaoFecharDaVez.addEventListener("click", function(){
            
            //essa variável pega o valor de botaoFecharDaVez.dataset.modal (classe do botao da vez) e atribui a ela, esse valor no html é a string associada ao data-modal colocado no botão, é como se fosse um tipo de ID
            const idDoFecharModal = botaoFecharDaVez.dataset.modal;
            //pega o elemento inteiro (nesse caso o botão) que o data-modal aponta e seta na const modal, ou seja, a variavel modal agora é o proprio botao fechar da pagina da vez(a que esta aberta no momento), independente do nome entre "" que ele recebe
            const modalFechar = document.getElementById(idDoFecharModal);
            fechaModal(modalFechar);
            
        })
    })

    botoesVoltar.forEach (function(botaoVoltarDaVez){

        botaoVoltarDaVez.addEventListener("click", function(){
           
           voltarPagina();

        })

    })

    //Abre o modal Iniciantes
    // Verifica se o botão de Iniciantes foi encontrado.
    if (botaoIniciantes) {
        
        // Fica esperando o usuário clicar no botão de Iniciantes.
        botaoIniciantes.addEventListener("click", function () {
            
            // Abre o elemento <dialog> modal Iniciantes na tela.
            abreModal(modalIniciantes);
        });
    }
    
    //Abre o modal TreinoUM
    if (opcaoTreinoUm) {
        opcaoTreinoUm.addEventListener("click", function(){
            historico.push(modalIniciantes);
            fechaModal(modalIniciantes);
            abreModal(modalTreinoUm);
        })
    }
    
    //Abre o modal Detalhes do Treino
    if (botaoDetalhesDoTreino) {
        botaoDetalhesDoTreino.addEventListener("click", function(){
            historico.push(modalTreinoUm);
            fechaModal(modalTreinoUm);
            abreDetalhesDoTreino.showModal();
        })
    }

    // 5. PREENCHER INFORMAÇÕES DO EXERCÍCIO

    document.getElementById("nome-do-treino").textContent = treinoDiaUm.nome;
    document.getElementById("musculo-trabalhado").textContent = treinoDiaUm.descricao;
    document.getElementById("quantidade-de-series").textContent = treinoDiaUm.series;
    document.getElementById("quantidade-de-repeticoes").textContent = treinoDiaUm.repeticoes;
    document.getElementById("tempo-de-descanso").textContent = treinoDiaUm.descanso;
    document.getElementById("primeira-instrucao").textContent = treinoDiaUm.passos[0];
    document.getElementById("segunda-instrucao").textContent = treinoDiaUm.passos[1];
    document.getElementById("terceira-instrucao").textContent = treinoDiaUm.passos[2];
    document.getElementById("quarta-instrucao").textContent = treinoDiaUm.passos[3];
    
    
});

