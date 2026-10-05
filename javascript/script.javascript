// OBS para selecionar uma classe usa document.querySelector(".seleciona-treino-inicio"); para IDs usa-se document.getElementById("modal-treino-iniciantes");
// Espera o HTML da página terminar de ser carregado.

document.addEventListener("DOMContentLoaded", function () {
    
    // 1. PEGAR ELEMENTOS DO HTML
    
    // Procura no HTML o botão que abre o modal de Iniciantes, transofma ele em botão que vai abrir a seleção clicada.
    const botaoIniciantes = document.querySelector(".seleciona-treino-inicio");

    //Procura no HTML o botão que abre o modal ou parte do site clicado, transofma ele em botão que vai abrir a seleção clicada.
    const botaoSobre = document.querySelector(".botao-sobre");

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

    // Procura no HTML o botão que avança para a proxima instrução de treino
    const botaoProximoExercicio = document.querySelector(".botao-proximo-exercicio");

    // Pega o espaço onde os cards dos exercícios serão colocados
    const listaExercicios = document.querySelector(".lista-exercicios");

    // Pega o botão que volta para o exercício anterior
    const botaoExercicioAnterior = document.querySelector(".botao-exercicio-anterior");   

    // Pega o título que mostra qual tipo de treino foi escolhido
    const tituloTipoTreino = document.getElementById("titulo-tipo-treino");

    // Pega os botões que permitem escolher o tipo de treino
    const botoesTipoTreino = document.querySelectorAll(".seleciona-tipo-treino");

    // Pega o botão que abre o menu quando a tela é menor.
    const botaoMenuHamburguer = document.querySelector(".botao-menu-hamburguer");


    // Pega o menu principal da página.
    const menuNavegacao = document.querySelector(".menu-principal");


    // Pega todos os links que ficam dentro do menu.
    const linksMenu = document.querySelectorAll(".menu-principal a");


    
    // Quando a pessoa rolar a página, fecha o menu.
    window.addEventListener("scroll", function() {


        // Remove a classe que deixa o menu aberto.
        menuNavegacao.classList.remove("menu-aberto");


    });

    

    // Quando clicar no botão de menu...
    botaoMenuHamburguer.addEventListener("click", function () {


        // Abre o menu se estiver fechado e fecha se estiver aberto.
        menuNavegacao.classList.toggle("menu-aberto");


    });



    // Passa por cada link que existe dentro do menu.
    linksMenu.forEach(function (link) {


        // Quando um dos links for clicado...
        link.addEventListener("click", function () {


            // Fecha o menu depois que o link for escolhido.
            menuNavegacao.classList.remove("menu-aberto");


        });


    });



    // Reúne todos os treinos em um só lugar.
    const treinosEmCasa = {

        // Guarda as informações do primeiro treino.
        treinoUmEmCasa: {

            // Guarda os exercícios e seus dados.
            dados: treinoUmEmCasa,

            // Diz a ordem em que os exercícios vão aparecer.
            ordem: ordemExerciciosTreinoUmEmCasa,

            // Identifica este como o treino número 1.
            numero: 1

        },

        
        // Guarda as informações do segundo treino.
        treinoDoisEmCasa: {

            // Guarda os exercícios e seus dados.
            dados: treinoDoisEmCasa,

            // Diz a ordem em que os exercícios vão aparecer.
            ordem: ordemExerciciosTreinoDoisEmCasa,

            // Identifica este como o treino número 2.
            numero: 2

        },



        // Guarda as informações do terceiro treino.
        treinoTresEmCasa: {

            // Guarda os exercícios e seus dados.
            dados: treinoTresEmCasa,

            // Diz a ordem em que os exercícios vão aparecer.
            ordem: ordemExerciciosTreinoTresEmCasa,

            // Identifica este como o treino número 3.
            numero: 3

        },



        // Guarda as informações do quarto treino.
        treinoQuatroEmCasa: {

            // Guarda os exercícios e seus dados.
            dados: treinoQuatroEmCasa,

            // Diz a ordem em que os exercícios vão aparecer.
            ordem: ordemExerciciosTreinoQuatroEmCasa,

            // Identifica este como o treino número 4.
            numero: 4

        },



        // Guarda as informações do quinto treino.
        treinoCincoEmCasa: {

            // Guarda os exercícios e seus dados.
            dados: treinoCincoEmCasa,

            // Diz a ordem em que os exercícios vão aparecer.
            ordem: ordemExerciciosTreinoCincoEmCasa,

            // Identifica este como o treino número 5.
            numero: 5

        }

    };



    // Guarda os textos que serão mostrados em cada treino.
    const informacoesTreinos = {

        // Textos do primeiro dia.
        treinoUmEmCasa: {

            // Nome que aparece na tela.
            titulo: "1º DIA",

            // Frase que aparece junto do nome.
            subtitulo: "Começando com exercícios simples."

        },



        // Textos do segundo dia.
        treinoDoisEmCasa: {

            // Nome que aparece na tela.
            titulo: "2º DIA",

            // Frase que aparece junto do nome.
            subtitulo: "Exercícios ao ar livre, para revitalizar."

        },



        // Textos do terceiro dia.
        treinoTresEmCasa: {

            // Nome que aparece na tela.
            titulo: "3º DIA",

            // Frase que aparece junto do nome.
            subtitulo: "Dia de queimar mais calorias."

        },



        // Textos do quarto dia.
        treinoQuatroEmCasa: {

            // Nome que aparece na tela.
            titulo: "4º DIA",

            // Frase que aparece junto do nome.
            subtitulo: "Um pouco de cardio faz muito bem."

        },



        // Textos do quinto dia.
        treinoCincoEmCasa: {

            // Nome que aparece na tela.
            titulo: "5º DIA",

            // Frase que aparece junto do nome.
            subtitulo: "Vamos de mais exercícios para fortalecer."

        }

    };

    

    // 2. VARIÁVEIS DE CONTROLE

    
    // Guarda as telas que foram abertas.
    // Assim o botão "Voltar" sabe para onde voltar.
    const historico = [];

    
    // Guarda qual exercício está sendo mostrado no momento.
    let exercicioAtual = null;


    // Guarda qual treino está sendo mostrado no momento.
    let treinoAtual = null;


    // Guarda o nome do treino atual.
    let nomeTreinoAtual = null;


    // Guarda a posição do treino atual na lista.
    let indiceTreinoAtual = null;


    // Diz se o usuário já chegou ao final de todos os treinos.
    // Começa como false porque ainda não terminou.
    let fimDosTreinos = false;

    

    // 3. FUNÇÕES

    
    // Abre o modal que for passado para esta função.
    function abreModal (modal){


        // Mostra o modal na tela.
        modal.showModal();


    }

    

    // Fecha o modal que for passado para esta função.
    function fechaModal (modal){


        // Fecha o modal.
        modal.close();


    }

    

    // Volta para o modal que estava aberto antes.
    function voltarPagina(modalAtual){


        // Primeiro fecha o modal que está aberto agora.
        fechaModal(modalAtual);


        // Pega o último modal guardado no histórico e remove ele de lá.
        // Assim conseguimos voltar para a tela anterior.
        const anterior = historico.pop();

        

        // Só abre a tela anterior se realmente existir uma.
        if (anterior){


            // Abre novamente o modal anterior.
            anterior.showModal();


        }

    }



    // Mostra na tela todas as informações do exercício escolhido.
    function mostrarExercicio(exercicio) {



        // Como estamos mostrando um exercício novamente,
        // ainda não chegamos ao fim dos treinos.
        fimDosTreinos = false;



        // Pega as informações do treino atual.
        const informacaoTreino = informacoesTreinos[nomeTreinoAtual];



        // Mostra o nome e a descrição do treino na tela.
        document.getElementById("treino-atual").innerHTML = `<strong>${informacaoTreino.titulo}</strong> - <span>${informacaoTreino.subtitulo}</span>`;



        // Mostra o nome do exercício.
        document.getElementById("nome-do-treino").textContent = exercicio.dados.nome;


        // Mostra qual parte do corpo o exercício trabalha.
        document.getElementById("musculo-trabalhado").textContent = exercicio.dados.descricao;


        // Mostra a quantidade de séries.
        document.getElementById("quantidade-de-series").textContent = exercicio.dados.series;


        // Mostra a quantidade de repetições.
        document.getElementById("quantidade-de-repeticoes").textContent = exercicio.dados.repeticoes;


        // Mostra o tempo de descanso.
        document.getElementById("tempo-de-descanso").textContent = exercicio.dados.descanso;


        // Mostra a primeira instrução do exercício.
        document.getElementById("primeira-instrucao").textContent = exercicio.dados.passos[0];


        // Mostra a segunda instrução do exercício.
        document.getElementById("segunda-instrucao").textContent = exercicio.dados.passos[1];


        // Mostra a terceira instrução do exercício.
        document.getElementById("terceira-instrucao").textContent = exercicio.dados.passos[2];


        // Mostra a quarta instrução do exercício.
        document.getElementById("quarta-instrucao").textContent = exercicio.dados.passos[3];





        // Pega apenas o número do exercício atual.
        // Exemplo: "card-exercicio3" vira o número 3.
        const numeroAtual = Number(exercicioAtual.replace("card-exercicio", ""));



        // Conta quantos exercícios existem no treino atual.
        const quantidadeExercicios = treinoAtual.ordem.length;



        // Mostra o número e o nome do treino atual.
        document.getElementById("treino-atual").innerHTML = `<strong>Treino ${treinoAtual.numero}</strong> - ${treinoAtual.dados.titulo}`;



        // Pega o espaço onde o vídeo do exercício será mostrado.
        const videoExercicio = document.getElementById("video-exercicio");



        // Verifica se o exercício possui um vídeo.
        if (exercicio.dados.video) {


            // Se tiver vídeo, coloca o endereço dele no espaço do vídeo.
            videoExercicio.src = `https://www.youtube.com/embed/${exercicio.dados.video}`;

        } else {


            // Se não tiver vídeo, deixa o espaço vazio.
            videoExercicio.src = "";


        }



        // Mostra em qual exercício estamos.
        // Exemplo: "2/5" significa exercício 2 de um total de 5.
        document.getElementById("contador-pagina-exercicio").textContent = `${numeroAtual}/${quantidadeExercicios}`;



        // Verifica se este é o último exercício do treino.
        if (numeroAtual === quantidadeExercicios) {


            // Se for o último, o botão avisa que o próximo será outro treino.
            document.getElementById("proximo").textContent = "Próximo Treino";

        } else {


            // Se ainda houver exercícios, mostra "Próximo Exercício".
            document.getElementById("proximo").textContent = "Próximo Exercício";


        }



        // Verifica se estamos no primeiro exercício.
        if (numeroAtual === 1) {


            // No primeiro exercício não existe exercício anterior,
            // então o botão fica escondido.
            botaoExercicioAnterior.style.display = "none";

        } else {


            // A partir do segundo exercício, mostra o botão "Anterior".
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

        // Pega o número do exercício atual.
        // Exemplo: "card-exercicio2" vira o número 2.
        const numeroAtual = Number(
            exercicioAtual.replace("card-exercicio", "")
        );

        // Soma 1 para descobrir qual será o próximo exercício.
        const proximoNumero = numeroAtual + 1;

        // Verifica se ainda existe outro exercício dentro do treino atual.
        if (proximoNumero <= treinoAtual.ordem.length) {

            // Pega o nome/chave do próximo exercício.
            // O "- 1" é porque a lista começa na posição 0.
            const chaveExercicio = treinoAtual.ordem[proximoNumero - 1];

            // Monta as informações do próximo exercício.
            const proximoExercicio = {
                chave: chaveExercicio,
                dados: treinoAtual.dados[chaveExercicio]
            };

            // Atualiza qual exercício está sendo mostrado.
            exercicioAtual = `card-exercicio${proximoNumero}`;

            // Mostra as informações do próximo exercício.
            mostrarExercicio(proximoExercicio);

            // Para a função aqui, pois já encontrou o próximo exercício.
            return;
        }

        // Se chegou aqui, significa que todos os exercícios
        // do treino atual já foram feitos.

        // Pega os nomes de todos os treinos cadastrados.
        const nomesTreinos = Object.keys(treinosEmCasa);

        // Soma 1 ao número do treino atual para encontrar o próximo.
        const proximoIndiceTreino = indiceTreinoAtual + 1;

        // Verifica se ainda existe outro treino depois do atual.
        if (proximoIndiceTreino < nomesTreinos.length) {

            // Pega o nome do próximo treino.
            const proximoNomeTreino = nomesTreinos[proximoIndiceTreino];

            // Pega os dados completos desse próximo treino.
            const proximoTreino = treinosEmCasa[proximoNomeTreino];

            // Atualiza o treino atual para o próximo treino.
            treinoAtual = proximoTreino;

            // Atualiza o número/posição do treino atual.
            indiceTreinoAtual = proximoIndiceTreino;

            // Cria os cards dos exercícios do novo treino.
            criarCardsExercicios(
                proximoTreino.dados,
                proximoTreino.ordem
            );

            // Começa o novo treino pelo primeiro exercício.
            exercicioAtual = "card-exercicio1";

            // Pega os dados do primeiro exercício do novo treino.
            const primeiroExercicio = {
                chave: proximoTreino.ordem[0],
                dados: proximoTreino.dados[proximoTreino.ordem[0]]
            };

            // Mostra o primeiro exercício do novo treino.
            mostrarExercicio(primeiroExercicio);

            // Para a função aqui porque já abriu o próximo treino.
            return;
        }

        // Se chegou aqui, significa que todos os treinos terminaram.

        // Muda o texto do botão para avisar que os treinos acabaram.
        document.getElementById("proximo").textContent = "Fim dos Treinos";

        // Guarda que chegamos ao final de todos os treinos.
        fimDosTreinos = true;

    });


    // Espera o usuário clicar no botão de exercício anterior.
    botaoExercicioAnterior.addEventListener("click", function() {

        // Pega o número do exercício atual.
        const numeroAtual = Number(
            exercicioAtual.replace("card-exercicio", "")
        );

        // Diminui 1 para descobrir qual é o exercício anterior.
        const numeroAnterior = numeroAtual - 1;

        // Verifica se existe um exercício anterior.
        // O primeiro exercício é o número 1.
        if (numeroAnterior >= 1) {

            // Pega a chave do exercício anterior.
            const chaveExercicio = treinoAtual.ordem[numeroAnterior - 1];

            // Monta as informações do exercício anterior.
            const exercicioAnterior = {
                chave: chaveExercicio,
                dados: treinoAtual.dados[chaveExercicio]
            };

            // Atualiza qual exercício está sendo mostrado.
            exercicioAtual = `card-exercicio${numeroAnterior}`;

            // Mostra o exercício anterior na tela.
            mostrarExercicio(exercicioAnterior);
        }
    });


    // Espera o usuário clicar no botão "Sobre".
    botaoSobre.addEventListener("click", function(){

        // Procura a parte da página que possui o ID "secao-sobre".
        const secaoSobre = document.getElementById("secao-sobre") 
        
        // Faz a página descer até a seção "Sobre".
        secaoSobre.scrollIntoView({
            // Faz a página descer suavemente, em vez de pular de uma vez.
            behavior: "smooth"
        });

    });


    // 4. O QUE OS BOTOES DEVEM FAZER

    // Passa por todos os botões de fechar que existem no site.
    // Cada botão será chamado de "botaoFecharDaVez" enquanto estiver sendo analisado.
    botoesFechar.forEach(function(botaoFecharDaVez){

        // Faz o código esperar o clique no botão de fechar.
        botaoFecharDaVez.addEventListener("click", function(){
            
            // Pega o valor que está no data-modal desse botão.
            // Esse valor indica qual modal deve ser fechado.
            const idDoFecharModal = botaoFecharDaVez.dataset.modal;

            // Procura na página o modal que possui esse ID.
            const modalFechar = document.getElementById(idDoFecharModal);

            // Fecha o modal encontrado.
            fechaModal(modalFechar);
            
        })
    })


    // Passa por todos os botões de voltar.
    // Cada botão será chamado de "botaoVoltarDaVez".
    botoesVoltar.forEach (function(botaoVoltarDaVez){

        // Faz o código esperar o clique no botão de voltar.
        botaoVoltarDaVez.addEventListener("click", function(){

           // Procura o <dialog> onde o botão de voltar está.
           // Assim sabemos qual modal está aberto atualmente.
           const modalAtual = botaoVoltarDaVez.closest("dialog"); 

           // Fecha o modal atual e abre o modal anterior.
           voltarPagina(modalAtual);
           
        })
        
    })


    // Passa por todos os botões que escolhem o tipo de treino.
    botoesTipoTreino.forEach(function(botao) {
    
        // Espera o usuário clicar em um desses botões.
        botao.addEventListener("click", function() {
            
            // Descobre qual tipo de treino foi escolhido.
            // Esse valor vem do data-tipo-treino do botão.
            const tipoTreino = botao.dataset.tipoTreino;

            // Por enquanto, somente o tipo "Em Casa" possui treinos cadastrados.
            // Se for outro tipo, a função para aqui.
            if (tipoTreino !== "Em Casa") {
                return;
            }
            
            // Mostra na tela o título indicando o tipo de treino escolhido.
            tituloTipoTreino.innerHTML = `Treinos para <span class="texto-destaque">Iniciantes</span> <span class="tipo-treino">- ${tipoTreino}</span>`;
            
            // Abre o modal com os treinos para fazer em casa.
            abreModal(modalTreinoEmCasa);
            
        });
    });


    // Cria os cards dos exercícios de um treino.
    function criarCardsExercicios(dadosTreino, ordemExercicios) {

        // Apaga os cards do treino anterior antes de criar os novos.
        listaExercicios.innerHTML = "";

        // Passa por cada exercício na ordem escolhida.
        ordemExercicios.forEach(function(chaveExercicio, indice) {

            // Pega os dados do exercício atual.
            const dadosExercicio = dadosTreino[chaveExercicio];

            // Cria um botão que será usado como card do exercício.
            const botao = document.createElement("button");

            // Coloca a classe "card-exercicio" nesse botão.
            // Isso faz com que ele receba o estilo do card pelo CSS.
            botao.classList.add("card-exercicio");

            // Cria um identificador para o exercício.
            // O índice começa em 0, por isso usamos "+ 1" para começar pelo número 1.
            botao.dataset.exercicio = `card-exercicio${indice + 1}`;

            // Coloca dentro do botão todas as informações do exercício.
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

            // Espera o usuário clicar nesse card.
            botao.addEventListener("click", function() {

                // Descobre qual exercício foi escolhido.
                const exercicioEscolhido = botao.dataset.exercicio;

                // Pega somente o número do exercício.
                // Exemplo: "card-exercicio3" vira 3.
                const numeroExercicio = Number(
                    exercicioEscolhido.replace("card-exercicio", "")
                );

                // Usa o número do exercício para descobrir qual é sua chave.
                const chaveExercicio = treinoAtual.ordem[numeroExercicio - 1];

                // Monta as informações completas do exercício escolhido.
                const exercicio = {
                    chave: chaveExercicio,
                    dados: treinoAtual.dados[chaveExercicio]
                };

                // Guarda qual exercício foi escolhido.
                exercicioAtual = exercicioEscolhido;

                // Mostra os detalhes do exercício escolhido.
                mostrarExercicio(exercicio);

                // Guarda o modal atual no histórico.
                // Isso permite voltar para ele depois.
                historico.push(modalTreinoUm);

                // Fecha a lista de exercícios.
                fechaModal(modalTreinoUm);

                // Abre o modal com os detalhes do exercício.
                abreModal(modalDetalhesDoExercicio);
            });

            // Coloca o card criado dentro da lista de exercícios.
            listaExercicios.appendChild(botao);
        });
    }


    // Abre o modal de Iniciantes.

    // Verifica se o botão de Iniciantes foi encontrado.
    if (botaoIniciantes) {
        
        // Fica esperando o usuário clicar no botão de Iniciantes.
        botaoIniciantes.addEventListener("click", function () {
            
            // Abre o modal de treinos para iniciantes.
            abreModal(modalTreinoEmCasa);
        });
    }


    // Abre o modal com os exercícios do treino escolhido.
    opcoesTreinos.forEach(function(opcao) {

        // Espera o usuário clicar em uma opção de treino.
        opcao.addEventListener("click", function() {

            // Descobre qual treino foi escolhido.
            // Esse valor vem do data-treino do botão.
            const tipoTreino = opcao.dataset.treino;

            // Busca os dados desse treino dentro de treinosEmCasa.
            const treinoEscolhido = treinosEmCasa[tipoTreino];

            // Guarda o treino escolhido como o treino atual.
            treinoAtual = treinoEscolhido;

            // Guarda o nome do treino atual.
            nomeTreinoAtual = tipoTreino;

            // Preenche as informações do treino na tela.

            // Mostra o número do treino.
            document.getElementById("numero-treino").textContent = `Treino ${treinoEscolhido.numero}`;

            // Mostra o título do treino.
            document.getElementById("titulo-treino").textContent = treinoEscolhido.dados.titulo;

            // Mostra a descrição do treino.
            document.getElementById("descricao-treino").textContent = treinoEscolhido.dados.descricao;

            // Descobre a posição desse treino dentro da lista de treinos.
            // Isso será usado para saber qual é o próximo treino.
            indiceTreinoAtual = Object.keys(treinosEmCasa).indexOf(tipoTreino);

            // Cria os cards com os exercícios desse treino.
            criarCardsExercicios(
                treinoEscolhido.dados,
                treinoEscolhido.ordem
            );

            // Guarda o modal atual no histórico.
            historico.push(modalTreinoEmCasa);

            // Fecha o modal que mostra os tipos de treino.
            fechaModal(modalTreinoEmCasa);

            // Abre o modal com a lista de exercícios.
            abreModal(modalTreinoUm);
        });
    });
});