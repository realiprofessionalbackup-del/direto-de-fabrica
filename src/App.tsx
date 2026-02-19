/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  CheckCircle2, 
  Truck, 
  Package, 
  ShieldCheck, 
  Zap, 
  MessageCircle, 
  ChevronDown, 
  ChevronUp,
  ArrowRight,
  TrendingUp,
  Award,
  Leaf,
  Droplets,
  EyeOff,
  Wind,
  Play,
  Sparkles,
  Star
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-emerald-100 py-6">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between text-left focus:outline-none group"
      >
        <span className="text-lg font-semibold text-slate-800 group-hover:text-emerald-700 transition-colors">{question}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isOpen ? 'bg-emerald-600 text-white' : 'bg-emerald-50 text-emerald-400'}`}>
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-slate-600 leading-relaxed text-base">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="flex flex-col items-center p-8 bg-white rounded-[2.5rem] shadow-xl shadow-emerald-900/5 border border-emerald-50 hover:border-emerald-200 transition-all"
  >
    <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 text-emerald-600">
      <Icon className="w-8 h-8" />
    </div>
    <h3 className="text-xl font-bold text-slate-900 mb-3 text-center">{title}</h3>
    <p className="text-slate-500 text-sm text-center leading-relaxed">{description}</p>
  </motion.div>
);

const BeforeAfterSection = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-widest mb-4">
            <Sparkles className="w-4 h-4" /> Resultados Reais
          </div>
          <h2 className="text-4xl lg:text-6xl font-extrabold text-slate-900 mb-4">
            O PODER DO <span className="emerald-text">ALISAMENTO ORGÂNICO</span>
          </h2>
          <p className="text-xl font-bold text-emerald-700 mb-6 uppercase tracking-tight">
            Alisa 100% com garantia de resultado
          </p>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg mb-10">
            Veja a transformação real em vídeo. Brilho espelhado e liso perfeito que encantam qualquer cliente.
          </p>
        </div>

        <div className="max-w-md mx-auto">
          <div className="before-after-container aspect-[9/16] bg-black shadow-2xl">
            <iframe 
              src="https://www.youtube.com/embed/5LMYbOCAC9c" 
              title="Resultado Progressiva BioGloss"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen
            ></iframe>
          </div>
        </div>

        <div className="mt-12 flex justify-center">
          <div className="flex items-center gap-8 text-slate-400">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              <span className="font-bold text-slate-900">4.9/5</span>
              <span>Avaliação em Salões</span>
            </div>
            <div className="w-px h-8 bg-slate-200" />
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              <span className="font-bold text-slate-900">100%</span>
              <span>Liso Garantido</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  const whatsappNumber = "5573988143062";
  const whatsappMessage = encodeURIComponent("Quero começar com o lote incial agora mesmo");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  return (
    <div className="min-h-screen flex flex-col magnetic-gradient">
      {/* Header / Nav */}
      <header className="sticky top-0 z-50 bg-white/60 backdrop-blur-xl border-b border-emerald-50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-900 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-900/20">
              <Leaf className="text-emerald-400 w-6 h-6" />
            </div>
            <span className="font-display font-black text-2xl tracking-tighter text-emerald-900 uppercase">BioGloss</span>
          </div>
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex items-center gap-2 bg-emerald-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-emerald-800 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-emerald-900/20 text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Falar com Consultor
          </a>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-12 pb-24 lg:pt-20 lg:pb-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 bg-emerald-900 text-emerald-400 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-[0.2em] mb-8">
                <Zap className="w-3 h-3 fill-emerald-400" /> Direto da Fábrica
              </div>
              <h1 className="text-6xl lg:text-8xl font-extrabold text-slate-900 leading-[0.9] mb-8">
                COMPRE DIRETO <br />
                <span className="emerald-text">DA FÁBRICA</span>
              </h1>
              <p className="text-2xl font-serif italic text-slate-500 mb-10 max-w-lg leading-relaxed">
                "A sensação de bem-estar que só um cabelo perfeito proporciona."
              </p>
              
              <div className="grid grid-cols-2 gap-6 mb-12">
                <div className="bg-white p-6 rounded-[2rem] border border-emerald-50 shadow-2xl shadow-emerald-900/5">
                  <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">Atacado</p>
                  <p className="text-4xl font-black text-emerald-900">R$ 99</p>
                </div>
                <div className="bg-emerald-900 p-6 rounded-[2rem] shadow-2xl shadow-emerald-900/30">
                  <p className="text-emerald-400/60 text-xs font-bold uppercase tracking-widest mb-2">Revenda</p>
                  <p className="text-4xl font-black text-white">R$ 350</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-emerald-600 text-white px-10 py-5 rounded-[2rem] font-black text-xl hover:bg-emerald-500 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-emerald-600/40"
                >
                  GARANTIR MEU LOTE AGORA
                  <ArrowRight className="w-6 h-6" />
                </a>
              </div>
            </motion.div>

            <motion.div 
              style={{ scale }}
              className="relative"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(2,44,34,0.3)] border-[12px] border-white">
                <img 
                  src="https://i.ibb.co/zWnk6QKd/Whats-App-Image-2026-02-19-at-12-08-49.jpg" 
                  alt="Progressiva Orgânica BioGloss" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-emerald-900/60 via-transparent to-transparent" />
                <div className="absolute bottom-10 left-10 right-10 glass-card p-6 rounded-3xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-emerald-900 font-black text-lg">ALTA DEMANDA</p>
                      <p className="text-emerald-800/70 text-sm font-medium">Produto mais pedido em 2026</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-amber-400/20 rounded-full blur-[80px] animate-pulse" />
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-emerald-400/20 rounded-full blur-[80px] animate-pulse" />
            </motion.div>
          </div>
        </section>

        {/* Before & After Section */}
        <BeforeAfterSection />

        {/* How it Works */}
        <section className="py-24 bg-emerald-50/50">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl lg:text-6xl font-extrabold text-slate-900 mb-6">📦 O PROJETO DIRETO DA FÁBRICA</h2>
              <p className="text-slate-500 max-w-2xl mx-auto text-xl font-serif italic">
                "Simplicidade no processo, excelência no resultado."
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-10">
              <FeatureCard 
                icon={Package} 
                title="Lote Inicial" 
                description="Apenas 3 unidades para você validar o magnetismo do produto no seu salão ou região."
              />
              <FeatureCard 
                icon={ShieldCheck} 
                title="Sem Burocracia" 
                description="Compra liberada para CPF e CNPJ. Queremos que você cresça com a gente, sem travas."
              />
              <FeatureCard 
                icon={Truck} 
                title="Logística VIP" 
                description="Envio imediato com rastreamento em tempo real. Seu estoque sempre abastecido."
              />
            </div>
          </div>
        </section>

        {/* Technical Specs */}
        <section className="py-32 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-24 items-center">
              <div className="order-2 lg:order-1">
                <div className="grid grid-cols-2 gap-8">
                  {[
                    { icon: CheckCircle2, text: "Alisa 100%", sub: "Cabelos Afros e Difíceis" },
                    { icon: Droplets, text: "Sem Sulfato", sub: "Preserva a Saúde" },
                    { icon: EyeOff, text: "Zero Ardência", sub: "Conforto no Salão" },
                    { icon: Wind, text: "Sem Fumaça", sub: "Ambiente Limpo" },
                    { icon: Leaf, text: "100% Vegana", sub: "Ética e Respeito" },
                    { icon: Award, text: "Selo Premium", sub: "Qualidade Exportação" }
                  ].map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex flex-col gap-2"
                    >
                      <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
                        <item.icon className="w-6 h-6" />
                      </div>
                      <p className="font-bold text-slate-900 text-lg">{item.text}</p>
                      <p className="text-slate-400 text-sm">{item.sub}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-4xl lg:text-6xl font-extrabold text-slate-900 mb-8 leading-tight">
                  TECNOLOGIA <br /> <span className="emerald-text">GLICO-ORGÂNICA</span>
                </h2>
                <p className="text-xl text-slate-600 mb-10 leading-relaxed">
                  Nossa fórmula exclusiva utiliza o Ácido Glicoxílico em nano-partículas para uma penetração profunda e segura, garantindo o liso perfeito sem os riscos do formol.
                </p>
                <div className="p-8 bg-emerald-900 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl shadow-emerald-900/20">
                  <div className="flex items-center gap-6 mb-6">
                    <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center">
                      <ShieldCheck className="w-8 h-8 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-emerald-400 font-black tracking-widest text-xs uppercase">Segurança Total</p>
                      <p className="text-2xl font-bold">Dermatologicamente Testado</p>
                    </div>
                  </div>
                  <p className="text-emerald-100/70 leading-relaxed">
                    Desenvolvido para profissionais que não abrem mão da saúde própria e de suas clientes. Magnetismo visual com consciência.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-32 bg-[#fafaf9]">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-20">
              <h2 className="text-4xl lg:text-6xl font-extrabold text-slate-900 mb-6">DÚVIDAS FREQUENTES</h2>
              <p className="text-slate-500 text-xl font-serif italic">"Transparência gera confiança."</p>
            </div>
            <div className="glass-card rounded-[3rem] p-8 lg:p-16">
              <FAQItem 
                question="Qual o valor unitário no atacado?" 
                answer="O valor é de R$ 99 por unidade no lote inicial de 3 unidades. Para quantidades maiores, consulte condições especiais com nossos consultores." 
              />
              <FAQItem 
                question="Qual o mínimo para começar?" 
                answer="Você pode iniciar com apenas 3 unidades. Queremos facilitar o seu primeiro passo na revenda profissional." 
              />
              <FAQItem 
                question="Precisa ter CNPJ?" 
                answer="Não é obrigatório. Você pode realizar sua compra tanto como Pessoa Física (CPF) quanto como Pessoa Jurídica (CNPJ)." 
              />
              <FAQItem 
                question="É realmente orgânica?" 
                answer="Sim. Nossa formulação é baseada em ácidos orgânicos, tendo o ácido glicoxílico como principal ativo alisante, livre de formol e derivados prejudiciais." 
              />
              <FAQItem 
                question="Tem cheiro forte ou fumaça?" 
                answer="Não. O produto foi desenvolvido para proporcionar conforto total. Não causa ardência nos olhos e não produz fumaça excessiva durante o processo de selagem." 
              />
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 bg-emerald-900 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:40px_40px]" />
          </div>
          <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl lg:text-8xl font-extrabold text-white mb-10 leading-[0.9]">
                FALE AGORA MESMO <br /> <span className="text-emerald-400">COM UM ATENDENTE</span>
              </h2>
              <p className="text-emerald-100/80 text-2xl mb-16 max-w-3xl mx-auto font-serif italic">
                "Oportunidade industrial limitada. Preço de fábrica para quem decide agora."
              </p>
              <div className="flex flex-col items-center gap-8">
                <div className="flex flex-wrap justify-center gap-6 mb-4">
                  <div className="flex items-center gap-2 text-emerald-100/80 text-sm font-bold uppercase tracking-widest">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" /> Compra 100% Segura
                  </div>
                  <div className="flex items-center gap-2 text-emerald-100/80 text-sm font-bold uppercase tracking-widest">
                    <Award className="w-5 h-5 text-emerald-400" /> Garantia de Fábrica
                  </div>
                  <div className="flex items-center gap-2 text-emerald-100/80 text-sm font-bold uppercase tracking-widest">
                    <Truck className="w-5 h-5 text-emerald-400" /> Entrega Protegida
                  </div>
                </div>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative inline-flex items-center gap-4 bg-white text-emerald-900 px-12 py-6 rounded-[2.5rem] font-black text-2xl hover:bg-emerald-50 transition-all hover:scale-105 active:scale-95 shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                >
                  <MessageCircle className="w-8 h-8 text-emerald-600 group-hover:scale-110 transition-transform" />
                  FALAR NO WHATSAPP AGORA
                </a>
                <div className="flex items-center gap-4 text-emerald-400/60 font-bold uppercase tracking-widest text-sm">
                  <div className="w-12 h-px bg-emerald-400/30" />
                  Últimas unidades do lote atual
                  <div className="w-12 h-px bg-emerald-400/30" />
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-emerald-950 py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                <Leaf className="text-white w-6 h-6" />
              </div>
              <span className="font-display font-black text-2xl tracking-tighter text-white uppercase">BioGloss</span>
            </div>
            <p className="text-emerald-100/40 text-sm max-w-xs text-center md:text-left">
              Transformando o mercado de beleza com tecnologia industrial e resultados magnéticos.
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex gap-8">
              <a href="#" className="text-emerald-100/60 hover:text-white transition-colors font-bold uppercase tracking-widest text-xs">Suporte</a>
              <a href="#" className="text-emerald-100/60 hover:text-white transition-colors font-bold uppercase tracking-widest text-xs">Privacidade</a>
              <a href="#" className="text-emerald-100/60 hover:text-white transition-colors font-bold uppercase tracking-widest text-xs">Termos</a>
            </div>
            <p className="text-emerald-100/20 text-xs">
              © 2026 BioGloss Profissional. Direto da Fábrica para o seu Salão.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
