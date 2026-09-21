//objeto treinos que junta todos os ob
const treinoUmEmCasa = {

    agachamento: {
        nome: "Agachamento Livre",
        descricao: "Trabalha pernas e glúteos.",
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
        series: "3 séries",
        repeticoes: "10 repetições",
        descanso: "45s",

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
        series: "3 séries",
        repeticoes: "15 repetições",
        descanso: "45s",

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
        series: "3 séries",
        repeticoes: "20 a 30 segundos",
        descanso: "45s",

        passos: [
            "Apoie os antebraços e as pontas dos pés no chão.",
            "Mantenha o corpo alinhado, evitando deixar o quadril cair ou subir demais.",
            "Contraia o abdômen e mantenha a posição.",
            "Respire normalmente e encerre o exercício ao completar o tempo."
        ]
    },
}

const ordemExerciciosTreinoUm = [
    "agachamento",
    "flexao",
    "quadril",
    "prancha"
];