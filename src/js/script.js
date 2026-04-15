// Tailwind script init
function initTailwind() {
  tailwind.config = {
    content: ["./**/*.{html,js}"],
    theme: { extend: {} }
  }
}

// Dados dos 7 Pilares
const pillars = [
  { num: "01", title: "Regulação Emocional de Elite", desc: "Técnica da Janela de Tolerância" },
  { num: "02", title: "Reprogramação Neural", desc: "Método Benevides – 9 minutos" },
  { num: "03", title: "Estoicismo Moderno", desc: "Lições de CEOs que perderam tudo" },
  { num: "04", title: "Foco Profundo", desc: "Protocolo de 90 minutos na era da distração" },
  { num: "05", title: "Resiliência Física", desc: "O que protege o seu cérebro" },
  { num: "06", title: "Construção de Propósito", desc: "Que sobrevive a qualquer crise" },
  { num: "07", title: "Legado Mental", desc: "Como se tornar inabalável para sempre" }
];

// Renderiza pilares
function renderPillars() {
  const container = document.getElementById('pillars-grid');
  container.innerHTML = pillars.map((p, i) => `
    <div class="bg-slate-900 border border-slate-700 rounded-3xl p-8 card-hover animate-fade-up" style="animation-delay: ${i * 100}ms">
      <div class="text-amber-400 text-6xl font-bold mb-4">${p.num}</div>
      <h3 class="text-2xl font-semibold mb-3">${p.title}</h3>
      <p class="text-slate-400">${p.desc}</p>
    </div>
  `).join('');
}

// Depoimentos (com mais avaliações)
const testimonials = [
  { name: "Pedro Henrique Costa", role: "CEO LogiTrack", text: "O Pilar 2 mudou meu sono e foco em 11 dias. Já recomendei para todo meu time." },
  { name: "Juliana Mendes", role: "Fundadora Orgânica", text: "Protocolo de crise salvou minha sanidade como mãe solo e empreendedora." },
  { name: "Thiago Borges", role: "Investidor Anjo", text: "Li 47 livros de mindset. Este é o único que realmente entregou resultados." }
];

function renderTestimonials() {
  const container = document.getElementById('testimonials-grid');
  container.innerHTML = testimonials.map(t => `
    <div class="bg-slate-800 rounded-3xl p-8 card-hover">
      <div class="text-amber-400 mb-4">★★★★★</div>
      <p class="text-lg mb-6">"${t.text}"</p>
      <div>
        <strong>${t.name}</strong><br>
        <span class="text-slate-400 text-sm">${t.role}</span>
      </div>
    </div>
  `).join('');
}

// Bônus
const bonuses = [
  "7 Planilhas editáveis de rastreamento mental",
  "21 Meditações guiadas (voz do autor)",
  "Grupo privado no WhatsApp (vitalício)",
  "Mini-curso em vídeo: Resiliência em 7 Dias",
  "Certificado de conclusão digital"
];

function renderBonuses() {
  const container = document.getElementById('bonus-grid');
  container.innerHTML = bonuses.map(b => `
    <div class="bg-white/5 border border-white/10 rounded-3xl p-6 text-center card-hover">
      <i class="fas fa-gift text-4xl mb-6 text-amber-400"></i>
      <p class="font-medium">${b}</p>
    </div>
  `).join('');
}

// Inicializa tudo
window.onload = () => {
  initTailwind();
  renderPillars();
  renderTestimonials();
  renderBonuses();
};