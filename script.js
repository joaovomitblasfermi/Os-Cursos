const dadosCursos = {
    "Inglês": {
        explicacao: "Desenvolvimento das quatro habilidades fundamentais (fala, audição, leitura e escrita) com foco em conversação prática para situações cotidianas e profissionais.",
        financeiro: "Segundas e Quartas, das 14h às 15h30 | Valor: R$ 45,00"
    },
    "Espanhol": {
        explicacao: "Imersão na língua espanhola e cultura hispânica, abordando gramática essencial e fluência verbal para viagens e negócios.",
        financeiro: "Terças e Quintas, das 16h às 17h30 | Valor: R$ 40,00"
    },
    "Mandarim": {
        explicacao: "Introdução aos caracteres chineses (Pinyin), tons e estruturas gramaticais básicas para comunicação inicial em um dos idiomas mais falados no mundo.",
        financeiro: "Sábados, das 09h às 12h | Valor: R$ 50,00"
    },
    "Geografia": {
        explicacao: "Estudo dinâmico do espaço geográfico, fenômenos climáticos, geopolítica mundial e análise socioambiental contemporânea.",
        financeiro: "Quartas-feiras, das 18h às 20h | Valor: R$ 30,00"
    },
    "Física": {
        explicacao: "Exploração das leis da natureza, mecânica, termodinâmica e eletromagnetismo através de resolução de problemas e experimentos teóricos.",
        financeiro: "Segundas-feiras, das 19h às 21h | Valor: R$ 35,00"
    },
    "Matemática": {
        explicacao: "Reforço e aprofundamento em raciocínio lógico, álgebra, geometria e cálculos avançados para fins acadêmicos e concursos.",
        financeiro: "Terças e Quintas, das 15h às 16h30 | Valor: R$ 35,00"
    },
    "Gastronomia": {
        explicacao: "Técnicas fundamentais de corte, manipulação de alimentos e preparo de pratos básicos da culinária nacional e internacional.",
        financeiro: "Sextas-feiras, das 14h às 17h | Valor: R$ 50,00"
    },
    "Moda": {
        explicacao: "Introdução ao design de vestuário, estudo de tendências, tecidos e conceitos básicos de estilismo e produção de moda.",
        financeiro: "Segundas e Sextas, das 10h às 11h30 | Valor: R$ 45,00"
    },
    "Desenho": {
        explicacao: "Desenvolvimento de técnicas de luz e sombra, perspectiva, anatomia humana e uso de diferentes materiais para ilustração artística.",
        financeiro: "Sábados, das 14h às 16h | Valor: R$ 40,00"
    }
};

const nomeEscolaElem = document.getElementById('nome-escola');
const paginaLista = document.getElementById('pagina-lista');
const paginaDetalhes = document.getElementById('pagina-detalhes');
const campoExplicacao = document.getElementById('detalhe-explicacao');
const campoPreco = document.getElementById('detalhe-preco');

function navegarParaCurso(nomeCurso) {
    const curso = dadosCursos[nomeCurso];
    if (curso) {
        // Inicia transição
        paginaLista.classList.remove('active');
        
        setTimeout(() => {
            nomeEscolaElem.innerText = nomeCurso;
            campoExplicacao.innerText = curso.explicacao;
            campoPreco.innerText = curso.financeiro;
            
            paginaLista.style.display = 'none';
            paginaDetalhes.style.display = 'block';
            
            setTimeout(() => {
                paginaDetalhes.classList.add('active');
            }, 50);
            window.scrollTo(0, 0);
        }, 500);
    }
}

function voltarParaLista() {
    paginaDetalhes.classList.remove('active');
    
    setTimeout(() => {
        nomeEscolaElem.innerText = "Escola Plisno";
        paginaDetalhes.style.display = 'none';
        paginaLista.style.display = 'block';
        
        setTimeout(() => {
            paginaLista.classList.add('active');
        }, 50);
    }, 500);
}

// Gerador de Bolhas
function createBubbles() {
    const container = document.getElementById('bubbles');
    for (let i = 0; i < 15; i++) {
        const b = document.createElement('div');
        b.className = 'bubble';
        const size = Math.random() * 60 + 20 + "px";
        b.style.width = size;
        b.style.height = size;
        b.style.left = Math.random() * 100 + "%";
        b.style.animationDelay = Math.random() * 10 + "s";
        container.appendChild(b);
    }
}

createBubbles();