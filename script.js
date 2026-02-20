const routes = {
  home: `
    <h2>Visão geral do ecossistema</h2>
    <p>O i9UFPR atua como articulador entre universidade e sociedade, integrando ensino, pesquisa e extensão em uma agenda contínua de inovação.</p>
    <div class="grid">
      <article class="card"><div class="kpi">Desde 2008</div><h3>Atuação contínua</h3><p>Histórico de ações em inovação, formação empreendedora e projetos aplicados.</p></article>
      <article class="card"><div class="kpi">Trilhas</div><h3>Formação de talentos</h3><p>Mentorias, oficinas, prática em projetos e conexão com desafios reais.</p></article>
      <article class="card"><div class="kpi">Pesquisa + extensão</div><h3>Integração institucional</h3><p>Laboratórios, núcleos de pesquisa e programas com impacto externo.</p></article>
      <article class="card"><div class="kpi">Conexão externa</div><h3>Ecossistema</h3><p>Parcerias com empresas, governo, startups e comunidade.</p></article>
    </div>
  `,
  sobre: `
    <h2>Sobre o i9UFPR</h2>
    <p>Ecossistema de inovação da UFPR focado em empreendedorismo, desenvolvimento tecnológico e transformação social.</p>
    <h3>Direcionamento</h3>
    <ul>
      <li><strong>Missão:</strong> formar talentos e acelerar projetos com impacto social, científico e tecnológico.</li>
      <li><strong>Visão:</strong> ser referência em integração universidade-sociedade para inovação e formação.</li>
      <li><strong>Entrega:</strong> capacitação, conexão com parceiros e suporte a protótipos e transferência tecnológica.</li>
    </ul>
  `,
  npdeas: `
    <h2>NPDEAS — Núcleo de Pesquisa e Desenvolvimento de Energia Autossustentável</h2>
    <p>O NPDEAS é um dos pilares científicos do ecossistema, com foco em energia, sustentabilidade e pesquisa aplicada.</p>
    <div class="grid">
      <article class="card"><h3>Pesquisa aplicada</h3><p>Projetos em energia autossustentável e tecnologias limpas, com potencial de inovação e transferência.</p></article>
      <article class="card"><h3>Formação</h3><p>Ambiente para desenvolvimento de estudantes em iniciação científica, extensão e soluções tecnológicas.</p></article>
    </div>
  `,
  programas: `
    <h2>Programas estratégicos</h2>
    <div class="grid">
      <article class="card"><h3>Iniciativa Startup Experience</h3><p>Trilha prática de empreendedorismo com validação, prototipação, mentoria e preparação para pitch.</p></article>
      <article class="card"><h3>Aceleradora de Talentos</h3><p>Mapeamento de competências e conexão de estudantes com projetos e demandas reais.</p></article>
      <article class="card"><h3>Tecnologia em Pauta</h3><p>Ações de disseminação tecnológica com conteúdo aplicado e atualização profissional.</p></article>
      <article class="card"><h3>Ciência para Todos</h3><p>Divulgação científica para aproximar pesquisa e sociedade em linguagem acessível.</p></article>
      <article class="card"><h3>Talento sem Fronteiras</h3><p>Desenvolvimento de competências para atuação nacional e internacional em inovação.</p></article>
    </div>
  `,
  eventos: `
    <h2>Eventos e conexão com o ecossistema</h2>
    <div class="grid">
      <article class="card"><div class="kpi">8 edições</div><h3>Pitch Day UFPR</h3><p>Evento de apresentação de soluções, feedback de especialistas e visibilidade para projetos.</p></article>
      <article class="card"><h3>Hackathons</h3><p>Maratonas de inovação para resolver desafios reais com times multidisciplinares.</p></article>
      <article class="card"><h3>Visitas e palestras</h3><p>Integração com empresas, instituições e comunidade para troca de conhecimento.</p></article>
    </div>
  `,
  pesquisa: `
    <h2>Pesquisa e laboratórios</h2>
    <p>Além do NPDEAS, o i9UFPR integra grupos e laboratórios parceiros para desenvolvimento de soluções orientadas a impacto.</p>
    <ul>
      <li>Projetos interdisciplinares com base científica.</li>
      <li>Conexão entre pesquisa, extensão e empreendedorismo.</li>
      <li>Produção técnica, científica e institucional.</li>
    </ul>
  `,
  contato: `
    <h2>Contato e presença digital</h2>
    <p>Para atualização institucional completa, incluir: e-mails oficiais, links sociais e calendário de atividades.</p>
    <p>Referência de divulgação: LinkedIn de André Mariano e canais do ecossistema i9UFPR.</p>
  `,
};

const getRoute = () => (location.hash.match(/^#\/([a-z]+)/)?.[1] || 'home');

function render() {
  const key = getRoute();
  document.getElementById('content').innerHTML = routes[key] || routes.home;
  document.querySelectorAll('.nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#/${key}`);
  });
  document.querySelector('.nav')?.classList.remove('open');
  document.querySelector('.menu-btn')?.setAttribute('aria-expanded', 'false');
}

window.addEventListener('hashchange', render);
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  const btn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.nav');
  btn?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  render();
});
