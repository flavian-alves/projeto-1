// OBS para selecionar uma classe usa document.querySelector(".seleciona-treino-inicio"); para IDs usa-se document.getElementById("modal-treino-iniciantes");
// Espera o HTML da página terminar de ser carregado.

document.addEventListener("DOMContentLoaded", function () {
    
    // 1. PEGAR ELEMENTOS DO HTML
    
    // Procura no HTML o botão que abre o modal de Iniciantes, transofma ele em botão que vai abrir a seleção clicada.
    const botaoIniciantes = document.querySelector(".seleciona-treino-inicio");
    
    // Procura no HTML o modal que possui o ID "modal-treino-iniciantes", que é a que será aberta ao clicar na const botaoIniciantes.
    const modalTreinoEmCasa = document.getElementById("modal-treino-iniciantes");
    
    const opcoesTreinos = document.querySelectorAll(".opcoes-treino-modal");
    
    // Procura no HTML o botão que abre o modal de Iniciantes, transofma ele em botão que vai abrir a seleção clicada.
    const modalTreinoUm = document.getElementById("modal-lista-treino-dia1");
        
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

    const listaExercicios = document.querySelector(".lista-exercicios");

    const botaoExercicioAnterior = document.querySelector(".botao-exercicio-anterior");   

    const tituloTipoTreino = document.getElementById("titulo-tipo-treino");

    const botoesTipoTreino = document.querySelectorAll(".seleciona-tipo-treino");

    const quantidadeExerciciosTreinoUm = ordemExerciciosTreinoUmEmCasa.length;

    const botaoMenuHamburguer = document.querySelector(".botao-menu-hamburguer");

    const menuNavegacao = document.querySelector(".menu-principal");

    const linksMenu = document.querySelectorAll(".menu-principal a");

    window.addEventListener("scroll", function() {

        menuNavegacao.classList.remove("menu-aberto");

    });

    botaoMenuHamburguer.addEventListener("click", function () {

        menuNavegacao.classList.toggle("menu-aberto");

    });


    linksMenu.forEach(function (link) {

    link.addEventListener("click", function () {

        menuNavegacao.classList.remove("menu-aberto");

    });

});

    const treinosEmCasa = {
        treinoUmEmCasa: {
            dados: treinoUmEmCasa,
            ordem: ordemExerciciosTreinoUmEmCasa,
            numero: 1
        },
        
        treinoDoisEmCasa: {
            dados: treinoDoisEmCasa,
            ordem: ordemExerciciosTreinoDoisEmCasa,
            numero: 2
        },

        treinoTresEmCasa: {
            dados: treinoTresEmCasa,
            ordem: ordemExerciciosTreinoTresEmCasa,
            numero: 3
        },

        treinoQuatroEmCasa: {
            dados: treinoQuatroEmCasa,
            ordem: ordemExerciciosTreinoQuatroEmCasa,
            numero: 4
        },

        treinoCincoEmCasa: {
            dados: treinoCincoEmCasa,
            ordem: ordemExerciciosTreinoCincoEmCasa,
            numero: 5
        }
    };

    const informacoesTreinos = {
        treinoUmEmCasa: {
            titulo: "1º DIA",
            subtitulo: "Começando com exercícios simples."
        },

        treinoDoisEmCasa: {
            titulo: "2º DIA",
            subtitulo: "Exercícios ao ar livre, para revitalizar."
        },

        treinoTresEmCasa: {
            titulo: "3º DIA",
            subtitulo: "Dia de queimar mais calorias."
        },

        treinoQuatroEmCasa: {
            titulo: "4º DIA",
            subtitulo: "Um pouco de cardio faz muito bem."
        },

        treinoCincoEmCasa: {
            titulo: "5º DIA",
            subtitulo: "Vamos de mais exercícios para fortalecer."
        }
    };
    
    // 2. VARIÁVEIS DE CONTROLE
    
    //Array que guardará o histórico de páginas acessadas
    const historico = [];
    
    // Guarda qual exercício está sendo exibido atualmente
    let exercicioAtual = null;
    let treinoAtual = null;
    let nomeTreinoAtual = null;
    let indiceTreinoAtual = null;
    let fimDosTreinos = false;
    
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

        fimDosTreinos = false;

        const informacaoTreino = informacoesTreinos[nomeTreinoAtual];

        document.getElementById("treino-atual").innerHTML = `<strong>${informacaoTreino.titulo}</strong> - <span>${informacaoTreino.subtitulo}</span>`;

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

        const quantidadeExercicios = treinoAtual.ordem.length;

        document.getElementById("treino-atual").innerHTML = `<strong>Treino ${treinoAtual.numero}</strong> - ${treinoAtual.dados.titulo}`;

        const videoExercicio = document.getElementById("video-exercicio");

        if (exercicio.dados.video) {
            videoExercicio.src = `https://www.youtube.com/embed/${exercicio.dados.video}`;
        } else {
            videoExercicio.src = "";
        }

        document.getElementById("contador-pagina-exercicio").textContent = `${numeroAtual}/${quantidadeExercicios}`;

        if (numeroAtual === quantidadeExercicios) {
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

    botaoProximoExercicio.addEventListener("click", function() {

        // Se já estamos mostrando "Fim dos Treinos",
        // o próximo clique fecha o modal
        if (fimDosTreinos) {
            modalDetalhesDoExercicio.close();
            fimDosTreinos = false;
            return;
        }

        const numeroAtual = Number(
            exercicioAtual.replace("card-exercicio", "")
        );

        const proximoNumero = numeroAtual + 1;

        // Se ainda existem exercícios no treino atual
        if (proximoNumero <= treinoAtual.ordem.length) {

            const chaveExercicio = treinoAtual.ordem[proximoNumero - 1];

            const proximoExercicio = {
                chave: chaveExercicio,
                dados: treinoAtual.dados[chaveExercicio]
            };

            exercicioAtual = `card-exercicio${proximoNumero}`;

            mostrarExercicio(proximoExercicio);

            return;
        }

        // Se chegou aqui, terminou o treino atual

        const nomesTreinos = Object.keys(treinosEmCasa);

        const proximoIndiceTreino = indiceTreinoAtual + 1;

        // Verifica se existe outro treino
        if (proximoIndiceTreino < nomesTreinos.length) {

            const proximoNomeTreino = nomesTreinos[proximoIndiceTreino];

            const proximoTreino = treinosEmCasa[proximoNomeTreino];

            treinoAtual = proximoTreino;

            indiceTreinoAtual = proximoIndiceTreino;

            criarCardsExercicios(
                proximoTreino.dados,
                proximoTreino.ordem
            );

            exercicioAtual = "card-exercicio1";

            const primeiroExercicio = {
                chave: proximoTreino.ordem[0],
                dados: proximoTreino.dados[proximoTreino.ordem[0]]
            };

            mostrarExercicio(primeiroExercicio);

            return;
        }

        // Se chegou aqui, terminou o último treino
        document.getElementById("proximo").textContent = "Fim dos Treinos";

        fimDosTreinos = true;

    });

    botaoExercicioAnterior.addEventListener("click", function() {

        const numeroAtual = Number(
            exercicioAtual.replace("card-exercicio", "")
        );

        const numeroAnterior = numeroAtual - 1;

        if (numeroAnterior >= 1) {

            const chaveExercicio = treinoAtual.ordem[numeroAnterior - 1];

            const exercicioAnterior = {
                chave: chaveExercicio,
                dados: treinoAtual.dados[chaveExercicio]
            };

            exercicioAtual = `card-exercicio${numeroAnterior}`;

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
    
    botoesTipoTreino.forEach(function(botao) {
    
        botao.addEventListener("click", function() {
            
            const tipoTreino = botao.dataset.tipoTreino;

            // Por enquanto, somente Em Casa possui treinos cadastrados
            if (tipoTreino !== "Em Casa") {
                return;
            }
            
            tituloTipoTreino.innerHTML = `Treinos para <span class="texto-destaque">Iniciantes</span> <span class="tipo-treino">- ${tipoTreino}</span>`;
            
            abreModal(modalTreinoEmCasa);
            
        });
    });

    
    //Abre o modal Detalhes do Exercicio
     
    function criarCardsExercicios(dadosTreino, ordemExercicios) {

        // Apaga os cards do treino anterior
        listaExercicios.innerHTML = "";

        // Cria um card para cada exercício do treino escolhido
        ordemExercicios.forEach(function(chaveExercicio, indice) {

            const dadosExercicio = dadosTreino[chaveExercicio];

            const botao = document.createElement("button");

            botao.classList.add("card-exercicio");

            botao.dataset.exercicio = `card-exercicio${indice + 1}`;

            botao.innerHTML = `
                <span class="numero-exercicio">${indice + 1}</span>

                <img src="${dadosExercicio.imagem}"alt="Pessoa realizando ${dadosExercicio.nome}">

                <div class="informacoes-exercicio">
                    <strong>${dadosExercicio.nome}</strong>

                    <p>
                        ${dadosExercicio.descricao}
                    </p>

                    <div class="detalhes-exercicio">
                        <span>↕ ${dadosExercicio.series}</span>
                        <span>⟳ ${dadosExercicio.repeticoes}</span>
                        <span>◷ Descanso: ${dadosExercicio.descanso}</span>
                    </div>
                </div>

                <span class="seta-exercicio">›</span>
            `;

            botao.addEventListener("click", function() {

                const exercicioEscolhido = botao.dataset.exercicio;

                const numeroExercicio = Number(
                    exercicioEscolhido.replace("card-exercicio", "")
                );

                const chaveExercicio = treinoAtual.ordem[numeroExercicio - 1];

                const exercicio = {
                    chave: chaveExercicio,
                    dados: treinoAtual.dados[chaveExercicio]
                };

                exercicioAtual = exercicioEscolhido;

                mostrarExercicio(exercicio);

                historico.push(modalTreinoUm);

                fechaModal(modalTreinoUm);
                abreModal(modalDetalhesDoExercicio);
            });

            listaExercicios.appendChild(botao);
        });
    }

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
    opcoesTreinos.forEach(function(opcao) {

        opcao.addEventListener("click", function() {

            const tipoTreino = opcao.dataset.treino;

            const treinoEscolhido = treinosEmCasa[tipoTreino];

            treinoAtual = treinoEscolhido;
            nomeTreinoAtual = tipoTreino;

            // Preenche as informações do treino

            document.getElementById("numero-treino").textContent = `Treino ${treinoEscolhido.numero}`;

            document.getElementById("titulo-treino").textContent = treinoEscolhido.dados.titulo;

            document.getElementById("descricao-treino").textContent = treinoEscolhido.dados.descricao;

            indiceTreinoAtual = Object.keys(treinosEmCasa).indexOf(tipoTreino);

            criarCardsExercicios(
                treinoEscolhido.dados,
                treinoEscolhido.ordem
            );

            historico.push(modalTreinoEmCasa);
            fechaModal(modalTreinoEmCasa);
            abreModal(modalTreinoUm);
        });
    });


    // 5. PREENCHER INFORMAÇÕES DO EXERCÍCIO

    

 
    
    
});