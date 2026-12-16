
/* =====================================================
   PRÁXIS EDUCACIONAL
   Notícias, artigos e interações
===================================================== */


/* =====================================================
   1. BASE DE NOTÍCIAS DEMONSTRATIVAS
===================================================== */

const articles = [

    {
        id: "educacao-transformacao",
        category: "EDUCAÇÃO",
        date: "16 de dezembro de 2026",
        readTime: "5 minutos de leitura",

        title: "Educação e transformação social: por que ensinar vai além da sala de aula",

        subtitle: "A educação participa da formação de cidadãos, amplia possibilidades e contribui para a construção de uma sociedade mais consciente.",

        image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=85",

        imageAlt: "Estudantes participando de uma atividade de aprendizagem",

        excerpt: "Entenda como a educação influencia a sociedade e por que seu papel ultrapassa os limites da escola.",

        material: "Guia de reflexão sobre educação e transformação social",

        content: `
            <p>
                A educação é uma das ferramentas mais importantes para o
                desenvolvimento de uma sociedade. Por meio dela, pessoas
                ampliam seus conhecimentos, desenvolvem habilidades e
                passam a compreender melhor o mundo em que vivem.
            </p>

            <p>
                Entretanto, ensinar não significa apenas transmitir
                informações ou cumprir um programa de conteúdos.
                O processo educativo também envolve diálogo, pensamento
                crítico, convivência e participação social.
            </p>

            <h2>A educação para além dos conteúdos</h2>

            <p>
                Uma formação consistente ajuda o estudante a interpretar
                situações, questionar informações, resolver problemas e
                tomar decisões. Essas competências são importantes tanto
                para a vida profissional quanto para a participação na
                comunidade.
            </p>

            <p>
                Nesse contexto, a escola funciona como um espaço de
                aprendizagem e convivência. É nela que diferentes
                experiências, realidades e perspectivas podem se encontrar.
            </p>

            <blockquote class="article-quote">
                Educar também é criar condições para que cada pessoa
                compreenda sua realidade e participe de sua transformação.
            </blockquote>

            <h2>O papel dos profissionais da educação</h2>

            <p>
                Professores, gestores e demais profissionais da educação
                participam diretamente desse processo. Seu trabalho exige
                planejamento, atualização, sensibilidade e capacidade de
                reconhecer as diferentes necessidades dos estudantes.
            </p>

            <p>
                Uma prática educativa de qualidade não depende apenas de
                recursos tecnológicos ou de materiais sofisticados.
                Depende também de objetivos claros, acompanhamento da
                aprendizagem e relações respeitosas.
            </p>

            <h2>Um compromisso coletivo</h2>

            <p>
                A valorização da educação envolve famílias, instituições,
                profissionais, estudantes e poder público. Cada parte
                possui responsabilidades que contribuem para um ambiente
                favorável ao desenvolvimento.
            </p>

            <p>
                Pensar a educação como um compromisso coletivo é reconhecer
                que seus resultados não se limitam ao desempenho escolar:
                eles também aparecem na participação cidadã, na autonomia
                e nas oportunidades construídas ao longo da vida.
            </p>
        `
    },


    {
        id: "formacao-continuada",
        category: "FORMAÇÃO DOCENTE",
        date: "16 de dezembro de 2026",
        readTime: "4 minutos de leitura",

        title: "Formação continuada: por que o educador precisa continuar aprendendo?",

        subtitle: "A atualização profissional ajuda educadores a refletir sobre suas práticas, acompanhar mudanças e responder às necessidades dos estudantes.",

        image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=1400&q=85",

        imageAlt: "Livros e materiais utilizados em estudos",

        excerpt: "Conheça a importância da aprendizagem permanente para professores e demais profissionais da educação.",

        material: "Roteiro de planejamento para formação continuada",

        content: `
            <p>
                A formação de um profissional da educação não termina com
                a conclusão da graduação ou de um curso de licenciatura.
                A realidade das escolas, as demandas dos estudantes e as
                discussões sobre ensino continuam mudando.
            </p>

            <p>
                Por isso, a formação continuada é parte importante do
                desenvolvimento profissional. Ela permite revisar
                conhecimentos, conhecer novas abordagens e refletir sobre
                situações que aparecem no cotidiano escolar.
            </p>

            <h2>Aprender durante toda a carreira</h2>

            <p>
                O contato com novos estudos, cursos, encontros pedagógicos
                e experiências de outros profissionais pode ampliar o
                repertório de quem ensina.
            </p>

            <p>
                Essa atualização não precisa acontecer somente em grandes
                eventos. A leitura de artigos, a participação em grupos de
                estudo e a troca de experiências entre colegas também
                podem contribuir para a aprendizagem profissional.
            </p>

            <h2>Da teoria à prática</h2>

            <p>
                Uma formação produtiva não deve ficar restrita à
                apresentação de conceitos. É importante que o educador
                consiga relacionar o que estuda com os desafios reais
                encontrados no ambiente de ensino.
            </p>

            <p>
                Ao experimentar uma estratégia, observar seus resultados
                e refletir sobre o processo, o profissional consegue
                identificar o que funciona, o que precisa ser adaptado
                e quais conhecimentos ainda precisa desenvolver.
            </p>

            <h2>Construindo uma rotina de desenvolvimento</h2>

            <p>
                Uma maneira de começar é reservar momentos regulares para
                estudar, registrar dúvidas e acompanhar temas relacionados
                à própria área de atuação.
            </p>

            <ul>
                <li>Organizar um horário semanal de leitura e estudo.</li>
                <li>Participar de encontros e grupos de discussão.</li>
                <li>Registrar desafios e experiências da prática profissional.</li>
                <li>Buscar cursos e materiais de fontes confiáveis.</li>
            </ul>

            <p>
                A formação continuada não representa uma cobrança para
                saber tudo. É uma oportunidade de reconhecer que a
                aprendizagem também faz parte da profissão de educar.
            </p>
        `
    },


    {
        id: "tecnologia-aprendizagem",
        category: "TECNOLOGIA EDUCACIONAL",
        date: "16 de dezembro de 2026",
        readTime: "5 minutos de leitura",

        title: "Tecnologia na educação: ferramenta, oportunidade e responsabilidade",

        subtitle: "Recursos digitais podem ampliar as possibilidades de aprendizagem, desde que sejam utilizados com planejamento e objetivos pedagógicos.",

        image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=85",

        imageAlt: "Pessoa utilizando um computador para estudar",

        excerpt: "Veja como ferramentas digitais podem apoiar o ensino sem substituir o planejamento e a mediação pedagógica.",

        material: "Checklist de planejamento para uso de tecnologias na educação",

        content: `
            <p>
                A presença de dispositivos digitais, plataformas de
                aprendizagem e ferramentas de comunicação ampliou as
                possibilidades de acesso à informação. No ambiente
                educacional, esses recursos podem apoiar diferentes
                atividades e formas de interação.
            </p>

            <p>
                Porém, utilizar tecnologia não significa necessariamente
                melhorar a aprendizagem. O resultado depende da forma
                como os recursos são escolhidos, planejados e integrados
                aos objetivos de ensino.
            </p>

            <h2>A tecnologia precisa ter propósito</h2>

            <p>
                Antes de escolher uma ferramenta, o educador precisa
                considerar o que deseja desenvolver com os estudantes.
                Uma plataforma pode ser útil para organizar atividades,
                compartilhar materiais ou oferecer exercícios, mas sua
                presença só faz sentido quando contribui para o objetivo
                pedagógico.
            </p>

            <p>
                A escolha também deve considerar a idade dos estudantes,
                as condições de acesso, a acessibilidade e a realidade
                da instituição.
            </p>

            <h2>Possibilidades no processo de ensino</h2>

            <p>
                Entre as possibilidades de uso estão ambientes virtuais
                de aprendizagem, bibliotecas digitais, simuladores,
                ferramentas colaborativas e recursos de produção
                audiovisual.
            </p>

            <p>
                Essas ferramentas podem facilitar a organização de
                conteúdos, estimular a participação e oferecer diferentes
                formas de apresentar um assunto.
            </p>

            <h2>Os cuidados necessários</h2>

            <p>
                O uso de recursos digitais também exige atenção à
                privacidade, à segurança dos dados, à qualidade das
                informações e às desigualdades de acesso.
            </p>

            <p>
                O educador precisa orientar os estudantes para que
                desenvolvam autonomia e senso crítico diante dos
                conteúdos encontrados na internet.
            </p>

            <h2>O papel do educador continua essencial</h2>

            <p>
                A tecnologia pode apoiar o trabalho pedagógico, mas
                não substitui a mediação humana, o planejamento e a
                compreensão das necessidades de cada estudante.
            </p>

            <p>
                O desafio não é utilizar o maior número possível de
                ferramentas. É escolher aquelas que realmente fazem
                sentido para ensinar e aprender.
            </p>
        `
    }

];


/* =====================================================
   2. ELEMENTOS PRINCIPAIS DA PÁGINA
===================================================== */

const homeView = document.querySelector('#home-view');
const articleView = document.querySelector('#article-view');
const articleContent = document.querySelector('#article-content');

const newsGrid = document.querySelector('#news-grid');
const backButton = document.querySelector('#back-to-home');


/* =====================================================
   3. MOSTRAR AS NOTÍCIAS NA PÁGINA INICIAL
===================================================== */

function renderNews(items = articles) {

    if (!newsGrid) return;

    newsGrid.classList.toggle('is-filtered', items.length !== articles.length);

    if (items.length === 0) {
        newsGrid.innerHTML = '<p class="loading-message">Nenhuma notícia encontrada. Tente outro termo ou categoria.</p>';
        return;
    }

    newsGrid.innerHTML = items.map((article, index) => `

        <article class="news-card${index === 0 && items.length >= 3 ? ' news-card-featured' : ''}">

            <a
                href="#noticia/${article.id}"
                class="news-image"
                aria-label="Ler: ${article.title}"
            >

                <img
                    src="${article.image}"
                    alt="${article.imageAlt}"
                    loading="lazy"
                >

            </a>

            <div class="news-info">

                <span class="category-label">
                    ${article.category}
                </span>

                <span class="news-date">
                    ${article.date}
                </span>

                <h3>
                    <a href="#noticia/${article.id}">
                        ${article.title}
                    </a>
                </h3>

                <p>
                    ${article.excerpt}
                </p>

                <a
                    href="#noticia/${article.id}"
                    class="news-read"
                >
                    Ler notícia completa →
                </a>

            </div>

        </article>

    `).join('');

}


/* =====================================================
   4. ABRIR UM ARTIGO COMPLETO
===================================================== */

function openArticle(articleId) {

    const article = articles.find(item => item.id === articleId);

    // Verifica se a notícia existe
    if (!article) {
        showHome();
        return;
    }

    // Monta o artigo completo
    articleContent.innerHTML = `

        <header class="article-header">

            <span class="category-label">
                ${article.category}
            </span>

            <h1>
                ${article.title}
            </h1>

            <p class="article-subtitle">
                ${article.subtitle}
            </p>

            <div class="article-meta">

                <span>Práxis Educacional</span>

                <span>${article.date}</span>

                <span>${article.readTime}</span>

            </div>

        </header>


        <figure class="article-cover">

            <img
                src="${article.image}"
                alt="${article.imageAlt}"
            >

            <figcaption>
                Imagem ilustrativa do tema abordado.
            </figcaption>

        </figure>


        <div class="article-body">

            ${article.content}

        </div>


        <section class="article-material">

            <span class="eyebrow">
                APROFUNDE SEU CONHECIMENTO
            </span>

            <h2>
                Continue estudando esse assunto.
            </h2>

            <p>
                Preparamos um material complementar demonstrativo
                relacionado a esta notícia:
                <strong>${article.material}</strong>.
            </p>

            <button
                type="button"
                class="button-primary receive-material"
                data-article-id="${article.id}"
            >
                Receber material
            </button>

        </section>

    `;

    // Mostra a página do artigo
    homeView.hidden = true;
    articleView.hidden = false;

    // Fecha o menu mobile se estiver aberto
    closeMobileMenu();

    // Volta a página para o topo
    window.scrollTo({
        top: 0,
        behavior: 'instant'
    });

}


/* =====================================================
   5. VOLTAR PARA A PÁGINA INICIAL
===================================================== */

function showHome() {

    articleView.hidden = true;
    homeView.hidden = false;

    closeMobileMenu();

    window.scrollTo({
        top: 0,
        behavior: 'instant'
    });

}


/* =====================================================
   6. NAVEGAÇÃO ENTRE NOTÍCIAS E PORTAL
===================================================== */

function handleNavigation() {

    const currentHash = window.location.hash;

    if (currentHash.startsWith('#noticia/')) {

        const articleId = currentHash.replace('#noticia/', '');

        openArticle(articleId);

    } else {

        if (!articleView.hidden) {
            const target = document.getElementById(currentHash.slice(1));

            showHome();

            if (target) {
                requestAnimationFrame(() => {
                    target.scrollIntoView({ behavior: 'smooth' });
                });
            }
        }

    }

}


// Executa quando o endereço da página muda
window.addEventListener('hashchange', handleNavigation);


// Botão de voltar
if (backButton) {

    backButton.addEventListener('click', () => {

        if (window.location.hash.startsWith('#noticia/')) {

            // Retorna ao portal sem perder o histórico de navegação
            window.location.hash = '#noticias';

        } else {

            showHome();

        }

    });

}


/* =====================================================
   7. BOTÃO RECEBER MATERIAL
===================================================== */

const materialModal = document.querySelector('#material-modal');
const closeModalButton = document.querySelector('#close-modal');

const materialForm = document.querySelector('#material-form');
const materialEmail = document.querySelector('#material-email');

const modalTitle = document.querySelector('#modal-title');
const modalDescription = document.querySelector('#modal-description');
const materialMessage = document.querySelector('#material-message');

let selectedArticle = null;


// Abre a janela ao clicar no botão de material
if (articleContent) {

    articleContent.addEventListener('click', (event) => {

        const materialButton = event.target.closest('.receive-material');

        if (!materialButton) return;

        const articleId = materialButton.dataset.articleId;

        selectedArticle = articles.find(
            article => article.id === articleId
        );

        if (!selectedArticle) return;

        modalTitle.textContent = 'Receba seu material';

        modalDescription.textContent =
            `O material "${selectedArticle.material}" está disponível nesta demonstração. Informe seu e-mail para continuar.`;

        materialMessage.textContent = '';

        materialForm.reset();

        materialModal.hidden = false;

        document.body.classList.add('modal-open');

        materialEmail.focus();

    });

}


// Fecha a janela
function closeMaterialModal() {

    materialModal.hidden = true;

    document.body.classList.remove('modal-open');

    materialMessage.textContent = '';

    selectedArticle = null;

}


if (closeModalButton) {

    closeModalButton.addEventListener('click', closeMaterialModal);

}


// Fecha ao clicar fora da caixa
if (materialModal) {

    materialModal.addEventListener('click', (event) => {

        if (event.target === materialModal) {
            closeMaterialModal();
        }

    });

}


// Fecha com a tecla ESC
document.addEventListener('keydown', (event) => {

    if (event.key === 'Escape' && !materialModal.hidden) {

        closeMaterialModal();

    }

});


/* =====================================================
   8. SIMULAÇÃO DO RECEBIMENTO DO MATERIAL
===================================================== */

if (materialForm) {

    materialForm.addEventListener('submit', (event) => {

        event.preventDefault();

        const email = materialEmail.value.trim();

        if (!selectedArticle) return;

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            materialMessage.textContent =
                'Digite um endereço de e-mail válido.';

            return;

        }

        /*
            SIMULAÇÃO:

            Aqui futuramente poderá entrar a integração
            com um serviço de e-mail ou banco de dados.

            Neste momento, nada é enviado ou armazenado.
        */

        materialMessage.textContent =
            'Solicitação demonstrativa concluída! O envio real será disponibilizado em breve.';

        materialForm.reset();

    });

}


/* =====================================================
   9. FORMULÁRIO DE NOVIDADES
===================================================== */

const newsletterForm = document.querySelector('#newsletter-form');
const newsletterMessage = document.querySelector('#newsletter-message');

if (newsletterForm) {

    newsletterForm.addEventListener('submit', (event) => {

        event.preventDefault();

        const name = document.querySelector('#subscriber-name').value.trim();

        const email = document.querySelector('#subscriber-email').value.trim();

        const consent = document.querySelector('#subscriber-consent').checked;

        if (name.length < 2) {

            newsletterMessage.textContent =
                'Informe seu nome corretamente.';

            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            newsletterMessage.textContent =
                'Informe um e-mail válido.';

            return;

        }

        if (!consent) {

            newsletterMessage.textContent =
                'É necessário aceitar o recebimento de novidades.';

            return;

        }

        newsletterMessage.textContent =
            `Obrigado, ${name}! O cadastro demonstrativo foi concluído.`;

        newsletterForm.reset();

    });

}


/* =====================================================
   10. PESQUISA DE NOTÍCIAS
===================================================== */

const searchForm = document.querySelector('#search-form');
const searchInput = document.querySelector('#search-input');
const searchFeedback = document.querySelector('#search-feedback');
const categoryLinks = document.querySelectorAll(
    '.nav-content [data-category], .resource-card[data-category]'
);

let activeCategory = '';

function filterNews() {
    const term = searchInput.value.trim().toLocaleLowerCase('pt-BR');
    const filteredArticles = articles.filter(article => {
        const matchesCategory = !activeCategory || article.category === activeCategory;
        const searchableText = `
            ${article.title}
            ${article.category}
            ${article.excerpt}
            ${article.subtitle}
        `.toLocaleLowerCase('pt-BR');

        return matchesCategory && searchableText.includes(term);
    });

    renderNews(filteredArticles);

    if (term || activeCategory) {
        searchFeedback.textContent =
            `${filteredArticles.length} notícia(s) encontrada(s).`;
    } else {
        searchFeedback.textContent = '';
    }
}

if (searchForm) {

    searchForm.addEventListener('submit', (event) => {

        event.preventDefault();

        filterNews();

        document.querySelector('#noticias').scrollIntoView({
            behavior: 'smooth'
        });

    });

    searchInput.addEventListener('input', filterNews);

}

categoryLinks.forEach(link => {
    link.addEventListener('click', () => {
        activeCategory = link.dataset.category;
        searchInput.value = '';
        filterNews();

        categoryLinks.forEach(categoryLink => {
            const isActive = activeCategory
                ? categoryLink.dataset.category === activeCategory
                : categoryLink === link;

            categoryLink.classList.toggle('is-active', isActive);
        });
    });
});


/* =====================================================
   11. MENU PARA CELULARES
===================================================== */

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-navigation');


function closeMobileMenu() {

    if (!menuButton || !navigation) return;

    navigation.classList.remove('is-open');

    menuButton.setAttribute('aria-expanded', 'false');

    menuButton.setAttribute('aria-label', 'Abrir menu');

}


if (menuButton && navigation) {

    menuButton.addEventListener('click', () => {

        const isOpen = navigation.classList.toggle('is-open');

        menuButton.setAttribute('aria-expanded', isOpen);

        menuButton.setAttribute(
            'aria-label',
            isOpen ? 'Fechar menu' : 'Abrir menu'
        );

    });


    navigation.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', closeMobileMenu);

    });


    window.addEventListener('resize', () => {

        if (window.innerWidth > 700) {
            closeMobileMenu();
        }

    });

}


/* =====================================================
   12. DATA E ANO AUTOMÁTICOS
===================================================== */

const dateElement = document.querySelector('#current-date');

if (dateElement) {

    dateElement.textContent = new Date().toLocaleDateString('pt-BR', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });

}


const yearElement = document.querySelector('#current-year');

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =====================================================
   13. INICIALIZAÇÃO
===================================================== */

// Carrega os três artigos na página inicial
renderNews();

// Se alguém abrir diretamente um endereço de artigo,
// carrega a notícia correspondente.
handleNavigation();
