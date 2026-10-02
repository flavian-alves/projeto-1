//objeto treinos que junta todos os ob
const treinoUmEmCasa = {

    titulo: "Condicionamento Básico",

    descricao: "Introdução ao treino e adaptação do corpo.",

    agachamento: {
        nome: "Agachamento Livre",
        descricao: "Trabalha pernas e glúteos.",
        imagem: "img/agachamento-simples-livre.png",
        series: "3 séries",
        repeticoes: "12 repetições",
        descanso: "45s",

        video: "baCXyqhmuN4",

        passos: [
            "Fique em pé, pés na largura dos ombros.",
            "Mantenha a postura ereta e o abdômen firme.",
            "Flexione os joelhos, empurrando o quadril para trás.",
            "Volte à posição inicial, contraindo os glúteos."
        ]
       },

    flexao: {

        
        nome: "Flexão de Braços",
        descricao: "Trabalha peito, ombros e tríceps.",
        imagem: "img/flexao.png",
        series: "3 séries",
        repeticoes: "10 repetições",
        descanso: "45s",
        video: "WBqNcUM23cg",
        passos: [
            "Apoie as mãos no chão, um pouco mais afastadas que os ombros.",
            "Mantenha o corpo alinhado, com o abdômen firme.",
            "Flexione os cotovelos e desça o corpo de forma controlada.",
            "Empurre o chão e volte à posição inicial."
        ]
    },

    quadril: {
        nome: "Elevação de Quadril",
        descricao: "Trabalha principalmente glúteos e músculos da região posterior do corpo.",
        imagem: "img/elevacao-livre.png",
        series: "3 séries",
        repeticoes: "15 repetições",
        descanso: "45s",
        video: "Q85EzsgleaE",
        passos: [
            "Deite-se de costas, com os joelhos dobrados e os pés apoiados no chão.",
            "Mantenha os braços ao lado do corpo e o abdômen firme.",
            "Eleve o quadril de forma controlada, contraindo os glúteos.",
            "Desça o quadril lentamente e volte à posição inicial."
        ]
    },

    prancha: {
        nome: "Prancha Abdominal",
        descricao: "Trabalha principalmente o core, incluindo os músculos do abdômen.",
        imagem: "img/prancha.png",
        series: "3 séries",
        repeticoes: "20 a 30 segundos",
        descanso: "45s",
        video: "ohxyKQzZ2xM",
        passos: [
            "Apoie os antebraços e as pontas dos pés no chão.",
            "Mantenha o corpo alinhado, evitando deixar o quadril cair ou subir demais.",
            "Contraia o abdômen e mantenha a posição.",
            "Respire normalmente e encerre o exercício ao completar o tempo."
        ]
    },
}

const ordemExerciciosTreinoUmEmCasa = [
    "agachamento",
    "flexao",
    "quadril",
    "prancha"
];

const treinoDoisEmCasa = {

    titulo: "Movimentos Fundamentais",

    descricao: "Exercícios leves para desenvolver mobilidade e coordenação.",

    caminhadaLeve: {
        nome: "Caminhada Leve",
        descricao: "Trabalha Pernas.",
        imagem: "img/caminhada.jpeg",
        series: "1",
        repeticoes: "1",
        descanso: "Caminhe no seu ritmo",
        
        video: "baCXyqhmuN4",
        
        passos: [
            "Comece caminhando devagar em um local seguro e confortável.",
            "Mantenha o corpo ereto e os braços relaxados.",
            "Caminhe em um ritmo confortável, sem precisar correr.",
            "Se estiver cansado, diminua o ritmo ou faça uma pequena pausa." 
        ]
    },
    
    elevacaoDeCalcanhares: {
        nome: "Elevação de Calcanhares",
        descricao: "Trabalha Panturrilhas.",
        imagem: "img/levanta-calcanhar.jpeg",
        series: "2 séries",
        repeticoes: "10 repetições",
        descanso: "30s",
        video: "qYVo2f2ZKRU",
        passos: [
            "Fique em pé, mantendo os pés afastados na largura dos ombros.",
            "Segure em um banco ou apoio firme se precisar de equilíbrio.",
            "Levante os calcanhares lentamente, ficando na ponta dos pés.",
            "Abaixe os calcanhares devagar e repita o movimento.",
        ]
    },
    
    sentarLevantarBanco: {
        nome: "Sentar e Levantar do Banco",
        descricao: "Trabalha Pernas e glúteos.",
        imagem: "img/senta.jpeg",
        series: "2 séries",
        repeticoes: "8 repetições",
        descanso: "45s",
        video: "zuwI9yflt0U",
        passos: [
            "Fique de frente para um banco firme.",
            "Sente-se lentamente, controlando o movimento.",
            "Apoie os pés no chão e levante-se novamente.",
            "Repita o movimento no seu próprio ritmo.",
        ]
    },
    
    elevacaoDosBracos: {
        nome: "Elevação dos Braços",
        descricao: "Trabalha Ombros e Braços.",
        imagem: "img/bracos-abertos-pro-lado.jpeg",
        series: "2 séries",
        repeticoes: "30 repetições",
        descanso: "30s",
        video: "ifRQpM27ens",
        passos: [
            "Fique em pé com os braços ao lado do corpo.",
            "Levante os dois braços lentamente até a altura dos ombros.",
            "Não deixe seu punho subir mais que seu cotovelo. Mantenha os movimentos controlados.",
            "Abaixe os braços devagar e repita.",
        ]
    },
    
    marchaParada: {
        nome: "Marcha Parada",
        descricao: "Trabalha Pernas e Abdômen",
        imagem: "img/corrida-marcha-no-lugar.jpeg",
        series: "2 séries",
        repeticoes: "20 passos",
        descanso: "30s",
        video: "Jk7ZUAllDg8",
        passos: [
            "Fique em pé com os braços relaxados.",
            "Levante uma perna de cada vez, como se estivesse caminhando sem sair do lugar.",
            "Alterne as pernas lentamente.",
            "Mantenha o ritmo confortável e respire normalmente.",
        ]
    },
}

const ordemExerciciosTreinoDoisEmCasa = [
    "caminhadaLeve",
    "elevacaoDeCalcanhares",
    "sentarLevantarBanco",
    "elevacaoDosBracos",
    "marchaParada"
];

const treinoTresEmCasa = {

    titulo: "Força Inicial",

    descricao: "Exercícios básicos para começar a desenvolver força e resistência.",

    marchaComBracos: {
        nome: "Marcha com braços",
        descricao: "Trabalha Pernas e braços.",
        imagem: "img/corrida-marcha-no-lugar.jpeg",
        series: "2 séries",
        repeticoes: "Durante 30s",
        descanso: "30s",
        
        video: "baCXyqhmuN4",
        
        passos: [
            "Fique em pé e comece a marchar sem sair do lugar.",
            "Levante uma perna de cada vez, de maneira confortável.",
            "Movimente os braços junto com as pernas.",
            "Continue por 30 segundos, mantendo um ritmo confortável." 
        ]
    },

    passosParaLados: {
        nome: "Passos para os lados",
        descricao: "Trabalha Pernas e glúteos.",
        imagem: "img/passa-pro-lado.jpeg",
        series: "2 séries",
        repeticoes: "Durante 30s",
        descanso: "30s",
        video: "4srn_TqmwfI",
        passos: [
            "Fique em pé com os pés juntos.",
            "Dê um passo para a direita e depois aproxime o outro pé.",
            "Faça o mesmo movimento para o lado esquerdo.",
            "Continue alternando os lados tranquilamente."
        ]
    },

    tocaNoJoelho: {
        nome: "Toca no Joelho",
        descricao: "Trabalha Pernas e abdômen",
        imagem: "img/toca-joelho.jpeg",
        series: "2 séries",
        repeticoes: "10 para cada lado",
        descanso: "30s",
        video: "mE3TQNukFZ0",
        passos: [
            "Fique em pé com os braços ao lado do corpo.",
            "Levante o joelho direito lentamente.",
            "Toque o joelho com a mão esquerda.",
            "Abaixe a perna e repita o movimento do outro lado."
        ]
    },

    caminhadaImaginaria: {
        nome: "Caminhada Imaginária",
        descricao: "Trabalha Corpo inteiro.",
        imagem: "img/caminha-sem-sair-lugar.jpeg",
        series: "2 séries",
        repeticoes: "Durante 30s",
        descanso: "30s",
        video: "x5BJkTs_6ek",
        passos: [
        "Fique em pé e imagine que está caminhando por uma rua.",
            "Dê pequenos passos para frente e para trás.",
            "Movimente os braços naturalmente.",
            "Continue se movimentando durante os 30 segundos.",
        ]
    },

    dancaLivre: {
        nome: "Dança Livre",
        descricao: "Trabalha Corpo inteiro",
        imagem: "img/danca.jpeg",
        series: "1 série",
        repeticoes: "Durante 2min",
        descanso: "1min",
        video: "S6U0l5g0l0A",
        passos: [
            "Fique em pé com os braços relaxados.",
            "Levante uma perna de cada vez, como se estivesse caminhando sem sair do lugar.",
            "Alterne as pernas lentamente.",
            "Mantenha o ritmo confortável e respire normalmente.",
        ]
    },

    alongamentoLeve: {
        nome: "Alongamento Leve",
        descricao: "Trabalha Corpo inteiro",
        imagem: "img/alongamento-2.jpeg",
        series: "1 série",
        repeticoes: "3 movimentos",
        descanso: "-",
        video: "N3_qm87PsYo",
        passos: [
            "Fique em pé com os braços relaxados.",
            "Levante uma perna de cada vez, como se estivesse caminhando sem sair do lugar.",
            "Alterne as pernas lentamente.",
            "Mantenha o ritmo confortável e respire normalmente.",
        ]
    },
}

const ordemExerciciosTreinoTresEmCasa = [
    "marchaComBracos",
    "passosParaLados",
    "tocaNoJoelho",
    "caminhadaImaginaria",
    "dancaLivre",
    "alongamentoLeve"
];

const treinoQuatroEmCasa = {

    titulo: "Mobilidade e Equilíbrio",

    descricao: "Movimentos simples para melhorar a mobilidade, o equilíbrio e o controle corporal.",

    caminhadaNoLugar: {
        nome: "Caminhada no Lugar",
        descricao: "Trabalha Pernas e aumenta o ritmo cardíaco.",
        imagem: "img/caminha-sem-sair-lugar.jpeg",
        series: "2 séries",
        repeticoes: "Durante 1min",
        descanso: "30s",
        video: "x5BJkTs_6ek",
        passos: [
            "Fique em pé com os braços relaxados.",
            "Comece a caminhar sem sair do lugar, levantando uma perna de cada vez.",
            "Movimente os braços naturalmente enquanto caminha.",
            "Mantenha um ritmo confortável durante todo o exercício."
        ]
    },

    passosFrenteTras: {
        nome: "Passos para Frente e Trás",
        descricao: "Trabalha Pernas e glúteos.",
        imagem: "img/avanco.jpeg",
        series: "2 séries",
        repeticoes: "Durante 30s",
        descanso: "30s",
        video: "_aRYTbRYB94",
        passos: [
            "Fique em pé com os pés juntos.",
            "Dê um pequeno passo para frente e depois volte à posição inicial.",
            "Agora dê um pequeno passo para trás e retorne.",
            "Continue alternando os movimentos em um ritmo confortável. Quando mais avançado faça igual o vídeo."
        ]
    },

    toqueOmbros: {
        nome: "Toque nos Ombros",
        descricao: "Trabalha Braços e ombros.",
        imagem: "img/toca-ombro.jpeg",
        series: "2 séries", 
        repeticoes: "10 para cada lado",
        descanso: "30s",
        video: "rzUpQEg65q4",
        passos: [
            "Fique em pé com os braços ao lado do corpo.",
            "Leve a mão direita até o ombro esquerdo. Exercício simples.",
            "Volte a mão para a posição inicial e faça o movimento com a outra mão.",
            "Continue alternando os lados lentamente. O vídeo tem outras opções de treinos."
        ]
    },

    marchaJoelhos: {
        nome: "Marcha com Joelhos",
        descricao: "Trabalha Pernas e abdômen.",
        imagem: "img/marcha.jpeg",
        series: "2 séries",
        repeticoes: "Durante 30s",
        descanso: "30s",
        video: "Jk7ZUAllDg8",
        passos: [
            "Fique em pé com o corpo ereto.",
            "Levante o joelho direito lentamente.",
            "Abaixe a perna e levante o joelho esquerdo.",
            "Continue alternando as pernas em um ritmo confortável."
        ]
    },

    caminhadaRapida: {
        nome: "Caminhada Rápida",
        descricao: "Trabalha Corpo inteiro e aumenta o ritmo cardíaco.",
        imagem: "img/caminhada.jpeg",
        series: "1 série",
        repeticoes: "Durante 2min",
        descanso: "1min",
        video: "FT0fyIr8aJc",
        passos: [
            "Comece caminhando devagar pelo espaço disponível.",
            "Aumente um pouco o ritmo, movimentando os braços.",
            "Continue caminhando sem precisar correr.",
            "Se ficar cansado, diminua o ritmo até recuperar o fôlego."
        ]
    },
}

const ordemExerciciosTreinoQuatroEmCasa = [
    "caminhadaNoLugar",
    "passosFrenteTras",
    "toqueOmbros",
    "marchaJoelhos",
    "caminhadaRapida"
];

const treinoCincoEmCasa = {

    titulo: "Corpo Inteiro",

    descricao: "Exercícios que trabalham diferentes grupos musculares em uma única sessão.",

    sentarLevantar: {
        nome: "Sentar e Levantar",
        descricao: "Trabalha Pernas e glúteos.",
        imagem: "img/senta.jpeg",
        series: "2 séries",
        repeticoes: "10 repetições",
        descanso: "45s",
        video: "zuwI9yflt0U",
        passos: [
            "Fique em frente a uma cadeira firme.",
            "Flexione os joelhos e sente-se lentamente.",
            "Apoie os pés no chão e levante-se novamente.",
            "Repita o movimento de maneira controlada."
        ]
    },

    elevacaoDeCalcanhares: {
        nome: "Elevação de Calcanhares",
        descricao: "Trabalha Panturrilhas.",
        imagem: "img/levanta-calcanhar.jpeg",
        series: "2 séries",
        repeticoes: "10 repetições",
        descanso: "30s",
        video: "4Wn5ugI7VU8",
        passos: [
            "Fique em pé próximo a uma parede ou cadeira.",
            "Use o apoio se precisar de equilíbrio.",
            "Levante os calcanhares lentamente, ficando na ponta dos pés.",
            "Abaixe os calcanhares devagar e repita o movimento."
        ]
    },

    elevacaoDosBracos: {
        nome: "Elevação dos Braços",
        descricao: "Trabalha Ombros e braços.",
        imagem: "img/alonga-braco-cima.jpeg",
        series: "2 séries",
        repeticoes: "10 repetições",
        descanso: "30s",
        video: "0Sa_Rfrog8k",
        passos: [
            "Fique em pé com os braços ao lado do corpo.",
            "Levante os dois braços lentamente até a altura dos ombros.",
            "Mantenha o movimento controlado.",
            "Abaixe os braços devagar e repita."
        ]
    },

    aberturaDosBracos: {
        nome: "Abertura dos Braços",
        descricao: "Trabalha Ombros e braços.",
        imagem: "img/bracos-abertos-pro-lado.jpeg",
        series: "2 séries",
        repeticoes: "10 repetições",
        descanso: "30s",
        video: "SYBOCWSN_uE",
        passos: [
            "Fique em pé com os braços ao lado do corpo.",
            "Abra os braços lentamente para os lados.",
            "Leve os braços até a altura dos ombros.",
            "Volte lentamente para a posição inicial."
        ]
    },

    marchaParada: {
        nome: "Marcha Parada",
        descricao: "Trabalha Pernas e abdômen.",
        imagem: "img/corrida-marcha-no-lugar.jpeg",
        series: "2 séries",
        repeticoes: "Durante 30s",
        descanso: "30s",
        video: "Jk7ZUAllDg8",
        passos: [
            "Fique em pé com os braços relaxados.",
            "Levante uma perna de cada vez, como se estivesse caminhando sem sair do lugar.",
            "Alterne as pernas lentamente.",
            "Mantenha o ritmo confortável e respire normalmente."
        ]
    },
}
const ordemExerciciosTreinoCincoEmCasa = [
    "sentarLevantar",
    "elevacaoDeCalcanhares",
    "elevacaoDosBracos",
    "aberturaDosBracos",
    "marchaParada"
];