"use client";

import { useState } from "react";

const CONFIG = {
  cliente: "Você",
  servico: "Gestão de Tráfego Pago",
  valor: "R$ 1.500",
  periodo: "/mês",
  prazo: "Mínimo 3 meses",
  whatsapp: "5511999999999", // ALTERAR PARA NÚMERO REAL
  whatsappMsg: "Olá! Vi sua proposta de tráfego pago e quero saber mais.",
};

const servicos = [
  {
    icone: "📊",
    titulo: "Facebook Ads",
    desc: "Campanhas otimizadas para conversão no Meta (Facebook + Instagram). Segmentação precisa, criativos que convertem e remarketing estratégico.",
    destaques: ["Segmentação avançada", "A/B testing de criativos", "Remarketing dinâmico", "Otimização de CPA"],
  },
  {
    icone: "🔍",
    titulo: "Google Ads",
    desc: "Captura demanda ativa com anúncios no Google Search, Display e YouTube. Palavras-chave lucrativas e campanhas de alta performance.",
    destaques: ["Search campaigns", "Display Network", "YouTube Ads", "Shopping (se aplicável)"],
  },
  {
    icone: "📈",
    titulo: "Alta Conversão",
    desc: "Foco obsessivo em resultados. Cada centavo investido é monitorado e otimizado para trazer o máximo de retorno sobre o investimento.",
    destaques: ["Tracking completo", "Landing page review", "Copy persuasivo", "Otimização semanal"],
  },
];

const etapas = [
  { num: "01", titulo: "Diagnóstico", desc: "Análise do seu negócio, concorrência e público-alvo" },
  { num: "02", titulo: "Estratégia", desc: "Planejamento de campanhas, criativos e orçamento" },
  { num: "03", titulo: "Execução", desc: "Configuração e lançamento das campanhas" },
  { num: "04", titulo: "Otimização", desc: "Ajustes contínuos para maximizar resultados" },
  { num: "05", titulo: "Relatórios", desc: "Relatórios semanais com métricas e insights" },
];

export default function PropostaTrafego() {
  const [hoveredService, setHoveredService] = useState<number | null>(null);

  const whatsappLink = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.whatsappMsg)}`;

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-[#f1f5f9]">
      {/* Hero */}
      <section className="relative px-6 pt-16 pb-12 md:pt-24 md:pb-16 text-center">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-4xl mx-auto relative animate-fade-in">
          <span className="px-3 py-1 rounded-full text-xs font-medium bg-purple-500/10 text-purple-400 border border-purple-500/20 mb-6 inline-block">
            Proposta Comercial
          </span>
          
          <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-4 leading-tight">
            Gestão de Tráfego Pago
          </h1>
          
          <p className="text-xl text-slate-400 max-w-2xl mx-auto mb-8">
            Facebook Ads + Google Ads com foco em <span className="text-emerald-400 font-semibold">alta conversão</span>.
            Sua empresa em destaque para quem realmente importa.
          </p>

          <div className="flex items-center justify-center gap-4 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Vagas limitadas
            </span>
            <span>·</span>
            <span>{new Date().toLocaleDateString("pt-BR")}</span>
          </div>
        </div>
      </section>

      {/* Preço Destaque */}
      <section className="px-6 pb-16">
        <div className="max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-purple-500/10 via-[#111118] to-cyan-500/10 border border-white/[0.06] rounded-2xl p-8 md:p-12 text-center card-glow">
            <p className="text-slate-400 text-sm uppercase tracking-wider mb-4">Investimento mensal</p>
            <div className="flex items-baseline justify-center gap-2 mb-4">
              <span className="text-6xl md:text-7xl font-bold gradient-text">{CONFIG.valor}</span>
              <span className="text-slate-400 text-xl">{CONFIG.periodo}</span>
            </div>
            <p className="text-slate-500 mb-6">{CONFIG.prazo} · Sem taxa de setup</p>
            
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-semibold text-lg hover:opacity-90 transition-all pulse-glow"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Conversar no WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Serviços */}
      <section className="px-6 pb-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">O que está incluso</h2>
            <p className="text-slate-400">Gestão completa do seu tráfego pago</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {servicos.map((svc, i) => (
              <div
                key={i}
                onMouseEnter={() => setHoveredService(i)}
                onMouseLeave={() => setHoveredService(null)}
                className={`bg-[#111118] border rounded-xl p-6 card-glow transition-all ${
                  hoveredService === i ? "border-purple-500/30" : "border-white/[0.06]"
                }`}
              >
                <div className="text-4xl mb-4">{svc.icone}</div>
                <h3 className="text-xl font-semibold mb-3">{svc.titulo}</h3>
                <p className="text-slate-400 text-sm mb-5">{svc.desc}</p>
                <ul className="space-y-2">
                  {svc.destaques.map((d, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-emerald-400">
                      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como Funciona */}
      <section className="px-6 pb-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-4">Como Funciona</h2>
            <p className="text-slate-400">Processo simples e transparente</p>
          </div>

          <div className="space-y-4">
            {etapas.map((etapa, i) => (
              <div key={i} className="flex items-start gap-4 bg-[#111118] border border-white/[0.06] rounded-xl p-5 animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-purple-400 font-bold">{etapa.num}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{etapa.titulo}</h3>
                  <p className="text-slate-400 text-sm">{etapa.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="px-6 pb-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-gradient-to-r from-emerald-500/10 via-[#111118] to-cyan-500/10 border border-white/[0.06] rounded-2xl p-8 md:p-12">
            <h2 className="text-3xl font-bold gradient-text mb-4">
              Pronto para escalar suas vendas?
            </h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Vagas limitadas para gestão de tráfego. Garanta sua vaga e comece a converter
              visitantes em clientes ainda este mês.
            </p>
            
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 text-white font-semibold text-lg hover:opacity-90 transition-all pulse-glow"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chamar no WhatsApp
            </a>

            <p className="text-slate-600 text-sm mt-4">
              Resposta em até 2 horas em horário comercial
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-white/[0.06] text-center">
        <p className="text-slate-500 text-sm">
          Manu Devs · Assistente IA · OpenClaw
        </p>
        <p className="text-slate-600 text-sm mt-1">Pedro Paulo Campos</p>
      </footer>
    </main>
  );
}
