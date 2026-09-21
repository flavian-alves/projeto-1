// OBS para selecionar uma classe usa document.querySelector(".seleciona-treino-inicio"); para IDs usa-se document.getElementById("modal-treino-iniciantes");
// Espera o HTML da página terminar de ser carregado.

document.addEventListener("DOMContentLoaded", function () {
    
    // 1. PEGAR ELEMENTOS DO HTML
    
    // Procura no HTML o botão que abre o modal de Iniciantes, transofma ele em botão que vai abrir a seleção clicada.
    const botaoIniciantes = document.querySelector(".seleciona-treino-inicio");
    
    // Procura no HTML o modal que possui o ID "modal-treino-iniciantes", que é a que será aberta ao clicar na const botaoIniciantes.
    const modalTreinoEmCasa = document.getElementById("modal-treino-iniciantes");
    
    // Procura no HTML o botão que abre o modal de com a Opcoes de treino no dia 1 de treino, transofma ele em botão que vai abrir a seleção clicada.
    const opcaoTreinoUm = document.getElementById("opcao1-treino-modal");
    
    // Procura no HTML o botão que abre o modal de Iniciantes, transofma ele em botão que vai abrir a seleção clicada.
    const modalTreinoUm = document.getElementById("modal-lista-treino-dia1");
    
    // Procura no HTML o botão que abre os diferentes tipos de treino pela classe e a tranforma em botao
    const botoesDetalhesDoExercicio = document.querySelectorAll(".card-exercicio");
    
    // Botão que abre o modal 3 (detalhes do exercicio)
    const modalDetalhesDoExercicio = document.getElementById("modal-detalhes-exercicio");
    
    //Cria um grupo com vários elementos que compartilham a mesma classe, ou seja todos os botões fechar de todos os modais e coloca todos nessa variavel
    const botoesFechar = document.querySelectorAll(".botao-fechar-modal");
    
    // Procura no HTML o botão que volta para o modal anterior, e torna ele clicavel
    const botoesVoltar = document.querySelectorAll(".botao-voltar-modal");

    // Procura no HTML o botão que avança para o próximo treino
    //const botoesProximoTreino = document.querySelectorAll("botao-proximo-treino");

    // Procura no HTML o botão que avança para a proxima instrução de treino
    const botaoProximoExercicio = document.querySelector(".botao-proximo-exercicio");

    const botaoExercicioAnterior = document.querySelector(".botao-exercicio-anterior");   

    const tituloTipoTreino = document.getElementById("titulo-tipo-treino");

    const botoesTipoTreino = document.querySelectorAll(".seleciona-treino-inicio");

    // Cria objeto com todos os exercicios do treinoUM 
    const exerciciosDosCardsTreinoUm = {
        "card-exercicio1": {
            chave: "agachamento",
            dados: treinoUmEmCasa.agachamento
        },

        "card-exercicio2": {
            chave: "flexao",
            dados: treinoUmEmCasa.flexao
        },

        "card-exercicio3": {
            chave: "quadril",
            dados: treinoUmEmCasa.quadril
        },

        "card-exercicio4": {
            chave: "prancha",
            dados: treinoUmEmCasa.prancha
        }
    };
    
    // 2. VARIÁVEIS DE CONTROLE
    
    //Array que guardará o histórico de páginas acessadas
    const historico = [];

    // Guarda qual exercício está sendo exibido atualmente
    let exercicioAtual = null;

    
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
        //no IF lá em baixo ao abrir novo modal ele é incluido no historico, ficando junto do anterior e o .pop() apaga o da vez deixando apenas o anterior, 
        //essa função exibe o anterior que é o unico que resta no array historico
        const anterior = historico.pop();
        
        if (anterior){
            anterior.showModal();
        }
    }

    function mostrarExercicio(exercicio) {

        document.getElementById("nome-do-treino").textContent = exercicio.dados.nome;
        document.getElementById("musculo-trabalhado").textContent = exercicio.dados.descricao;
        document.getElementById("quantidade-de-series").textContent = exercicio.dados.series;
        document.getElementById("quantidade-de-repeticoes").textContent = exercicio.dados.repeticoes;
        document.getElementById("tempo-de-descanso").textContent = exercicio.dados.descanso;
        document.getElementById("primeira-instrucao").textContent = exercicio.dados.passos[0];
        document.getElementById("segunda-instrucao").textContent = exercicio.dados.passos[1];
        document.getElementById("terceira-instrucao").textContent = exercicio.dados.passos[2];
        document.getElementById("quarta-instrucao").textContent = exercicio.dados.passos[3];


        const numeroAtual = Number(exercicioAtual.replace("card-exercicio", ""));

         const videoExercicio = document.getElementById("video-exercicio");

        if (exercicio.dados.video) {
            videoExercicio.src = `https://www.youtube.com/embed/${exercicio.dados.video}`;
        } else {
            videoExercicio.src = "";
        }

        document.getElementById("contador-pagina-exercicio").textContent = `${numeroAtual}/4`;

        if (numeroAtual === 4) {
            document.getElementById("proximo").textContent = "Próximo Treino";
        } else {
            document.getElementById("proximo").textContent = "Próximo Exercício";
        }

        if (numeroAtual === 1) {
            botaoExercicioAnterior.style.display = "none";
        } else {
            botaoExercicioAnterior.style.display = "flex";
        }
    }

    botaoProximoExercicio.addEventListener("click", function(){

        const numeroAtual = Number(exercicioAtual.replace("card-exercicio", ""));
        const proximoNumero = numeroAtual + 1;
        const proximaChave = `card-exercicio${proximoNumero}`;
        const proximoExercicio = exerciciosDosCardsTreinoUm[proximaChave];

        if (proximoExercicio) {
            exercicioAtual = proximaChave;
            mostrarExercicio(proximoExercicio);
        }
    });

    botaoExercicioAnterior.addEventListener("click", function(){

        const numeroAtual = Number(exercicioAtual.replace("card-exercicio", ""));

        const numeroAnterior = numeroAtual - 1;

        const chaveAnterior =`card-exercicio${numeroAnterior}`;

        const exercicioAnterior =
            exerciciosDosCardsTreinoUm[chaveAnterior];


        if (exercicioAnterior) {

            exercicioAtual = chaveAnterior;

            mostrarExercicio(exercicioAnterior);

        }

    });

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

    // for que procura todos os botões voltar, espera o click e faz com que fez a página atual e abra a anterior 
    botoesVoltar.forEach (function(botaoVoltarDaVez){

        botaoVoltarDaVez.addEventListener("click", function(){
           // .closest encontra o dialog em que o botao voltardavez esta inserido e fecha ele ao ele ser passado como parametro da função voltarPagina 
           const modalAtual = botaoVoltarDaVez.closest("dialog"); 
           voltarPagina(modalAtual);
           
        })
        
    })
    
    //Abre o modal Detalhes do Exercicio
    botoesDetalhesDoExercicio.forEach(function(botaoDaVez){

        botaoDaVez.addEventListener("click", function(){

            const exercicioEscolhido = botaoDaVez.dataset.exercicio;

            const exercicio = exerciciosDosCardsTreinoUm[exercicioEscolhido];

            exercicioAtual = exercicioEscolhido;

            mostrarExercicio(exercicio);

            historico.push(modalTreinoUm);

            fechaModal(modalTreinoUm);

            abreModal(modalDetalhesDoExercicio);

        });

    });

    botoesTipoTreino.forEach(function(botao) {

        botao.addEventListener("click", function() {

            const tipoTreino = botao.dataset.tipoTreino;

            tituloTipoTreino.innerHTML = `Treinos para <span class="texto-destaque">Iniciantes</span> <span class="tipo-treino">- ${tipoTreino}</span>`;

            abreModal(modalTreinoEmCasa);

        });

    });


    //Abre o modal Iniciantes
    // Verifica se o botão de Iniciantes foi encontrado.
    if (botaoIniciantes) {
        
        // Fica esperando o usuário clicar no botão de Iniciantes.
        botaoIniciantes.addEventListener("click", function () {
            
            // Abre o elemento <dialog> modal Iniciantes na tela.
            abreModal(modalTreinoEmCasa);
        });
    }
    
    //Abre o modal TreinoUM
    if (opcaoTreinoUm) {
        opcaoTreinoUm.addEventListener("click", function(){
            historico.push(modalTreinoEmCasa);
            fechaModal(modalTreinoEmCasa);
            abreModal(modalTreinoUm);
        })
    }
    
    



    /*
    if (botaoProximoExercicio){
        botaoProximoExercicio.addEventListener("click", function(){

        })
    }
    */

    // 5. PREENCHER INFORMAÇÕES DO EXERCÍCIO

    

 
    
    
});