import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, BookOpen, CheckCircle2, ChevronRight, FileText, Loader2, ShieldCheck, Star, Stethoscope } from 'lucide-react';
import { useEffect, useState } from 'react';

const questions = [
  {
    title: "Como está a sua rotina na faculdade de Enfermagem hoje?",
    options: [
      "Perdido(a) no meio de PDFs intermináveis e matéria acumulada.",
      "Desesperado(a) sempre que as semanas de provas se aproximam.",
      "Gasto horas fazendo resumos e sinto que não aprendo nada.",
      "Não consigo conciliar teoria, estágio e minha vida pessoal."
    ]
  },
  {
    title: "Qual o seu maior pesadelo na hora de estudar?",
    options: [
      "Decorar valores de referência de exames (Hemograma, etc).",
      "Entender e aplicar os diagnósticos de NANDA sem confusão.",
      "Lembrar de milhares de patologias e testes difíceis.",
      "Sofrer apagões e dar 'branco' na frente do paciente ou professor."
    ]
  },
  {
    title: "Se você tivesse o curso inteiro mastigado, só com o que cai na prova...",
    options: [
      "Minhas notas decolariam e eu teria noites de sono em paz.",
      "Iria super confiante e seguro(a) para os estágios no hospital.",
      "Economizaria dezenas de horas de estudo ineficiente.",
      "Teria a certeza de que serei um(a) enfermeiro(a) de excelência!"
    ]
  }
];

const topics = [
  { title: "Bioquímica", desc: "O terror dos primeiros semestres traduzido de forma simples e visual." },
  { title: "Anatomia Clínica", desc: "Da teoria à prática no corpo humano com ilustrações claras." },
  { title: "Patologia", desc: "Desvende os mecanismos das doenças com explicações facilitadas." },
  { title: "Fisiologia", desc: "Entenda como a máquina humana funciona sem textos maçantes." },
  { title: "Farmacologia", desc: "Chega de decorar! Aprenda classes e mecanismos sem sofrer." },
  { title: "ECG", desc: "Interprete traçados cardíacos com extrema rapidez e segurança." },
  { title: "Saúde da Mulher", desc: "Protocolos completos da assistência ginecológica e obstétrica." },
  { title: "Saúde da Criança", desc: "Marcos do desenvolvimento e cuidados pediátricos lógicos." },
  { title: "APS", desc: "Domine as rotinas, calendários vacinais e fluxos do SUS." },
  { title: "Processo de Enfermagem", desc: "SAE, NANDA e NIC explicados e com uso na prática." },
  { title: "Centro Cirúrgico", desc: "Toda a instrumentação e tempos cirúrgicos desmistificados." },
  { title: "CME", desc: "O fluxo completo de esterilização e preparo passo a passo." },
  { title: "Injetáveis", desc: "Perca o medo e domine completamente as vias de administração." },
  { title: "UTI", desc: "Drogas vasoativas, ventilação e cuidados críticos para salvar vidas." },
  { title: "Exames", desc: "Interpretação clínica e valores de referência na ponta da língua." },
  { title: "Semiologia", desc: "Domine o exame físico humano e a coleta de dados com confiança." },
  { title: "Histologia", desc: "O estudo dos tecidos biológicos resumido de forma objetiva." },
  { title: "Embriologia", desc: "Entenda as fases da formação da vida com cronogramas visuais." },
  { title: "Microbiologia", desc: "Bactérias, vírus e fungos organizados pra você nunca esquecer." }
];

export default function App() {
  const [step, setStep] = useState(0);
  const [loadingText, setLoadingText] = useState("");

  const handleNext = () => {
    if (step === questions.length) {
      setStep(step + 1);
    } else {
      setStep(step + 1);
    }
  };

  useEffect(() => {
    if (step === questions.length + 1) {
      const texts = [
        "Analisando sua rotina acadêmica...",
        "Cruzando seus gargalos com milhares de estudantes...",
        "Buscando as revisões mais adequadas para você..."
      ];
      
      let index = 0;
      setLoadingText(texts[0]);
      
      const interval = setInterval(() => {
        index++;
        if (index < texts.length) {
          setLoadingText(texts[index]);
        } else {
          clearInterval(interval);
          setStep(step + 1);
        }
      }, 1500);

      return () => clearInterval(interval);
    }
  }, [step]);

  // Page Transitions
  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    in: { opacity: 1, x: 0 },
    out: { opacity: 0, x: -20 }
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.4
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 flex flex-col font-sans selection:bg-teal-500/30">
      
      {/* Header */}
      {step > 0 && step <= questions.length && (
        <div className="w-full h-1 bg-neutral-900 border-b border-neutral-800">
          <div 
            className="h-full bg-teal-500 transition-all duration-500 ease-out"
            style={{ width: `${(step / questions.length) * 100}%` }}
          />
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 w-full max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          
          {/* Step 0: Hook / Start */}
          {step === 0 && (
            <motion.div
              key="step0"
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
              className="flex flex-col items-center text-center space-y-8 mt-8"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 text-teal-400 text-sm font-medium border border-teal-500/20 shadow-[0_0_15px_rgba(20,184,166,0.2)]">
                <Stethoscope className="w-4 h-4" />
                Ei, Enf
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                A matéria se acumula, as provas chegam e o <span className="text-teal-400">desespero bate?</span>
              </h1>
              
              <p className="text-lg md:text-xl text-neutral-400 max-w-2xl leading-relaxed">
                Descubra em 1 minuto onde está o seu gargalo nos estudos e como ter a faculdade inteira mastigada para revisões focadas.
              </p>
              
              <button
                onClick={handleNext}
                className="group relative inline-flex items-center justify-center gap-3 px-8 py-5 mt-4 bg-teal-500 hover:bg-teal-400 text-neutral-950 text-xl font-bold rounded-2xl transition-all shadow-[0_0_40px_-10px_rgba(20,184,166,0.4)] hover:shadow-[0_0_60px_-15px_rgba(20,184,166,0.6)] hover:-translate-y-1 w-full sm:w-auto"
              >
                IDENTIFICAR MEU GARGALO AGORA
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <div className="flex items-center gap-2 text-neutral-500 text-sm mt-4">
                <ShieldCheck className="w-4 h-4" />
                Análise 100% Gratuita
              </div>
            </motion.div>
          )}

          {/* Steps 1 to N: Questions */}
          {step > 0 && step <= questions.length && (
            <motion.div
              key={`question-${step}`}
              initial="initial"
              animate="in"
              exit="out"
              variants={pageVariants}
              transition={pageTransition}
              className="w-full flex flex-col space-y-8"
            >
              <div className="text-sm font-bold text-teal-400 tracking-wider uppercase mb-[-1rem]">
                Passo {step} de {questions.length}
              </div>
              
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-snug">
                {questions[step - 1].title}
              </h2>
              
              <div className="grid gap-4">
                {questions[step - 1].options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={handleNext}
                    className="group w-full text-left p-5 rounded-2xl border border-neutral-800 bg-neutral-900/50 hover:bg-neutral-800 hover:border-teal-500/50 transition-all flex items-start sm:items-center justify-between gap-4"
                  >
                    <span className="text-neutral-300 text-lg leading-relaxed group-hover:text-white transition-colors">
                      {option}
                    </span>
                    <div className="w-8 h-8 rounded-full border border-neutral-700 flex-shrink-0 group-hover:border-teal-400 group-hover:bg-teal-500/20 flex items-center justify-center transition-all">
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 text-teal-400" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step N+1: Loading / Analyzing */}
          {step === questions.length + 1 && (
            <motion.div
              key="loading"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="flex flex-col items-center text-center space-y-6"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-teal-500/20 blur-xl rounded-full" />
                <Loader2 className="w-16 h-16 text-teal-400 animate-spin relative" />
              </div>
              
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white">
                  Processando Respostas
                </h3>
                <p className="text-teal-400 text-lg font-medium animate-pulse">
                  {loadingText}
                </p>
              </div>
            </motion.div>
          )}

          {/* Step N+2: Final Sales Pitch */}
          {step === questions.length + 2 && (
            <motion.div
              key="pitch"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full max-w-4xl flex flex-col bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-2xl relative mb-12"
            >
              {/* Highlight background glow */}
              <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-teal-500/10 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/3" />

              <div className="relative z-10 p-6 md:p-10 space-y-8">
                
                <div className="inline-flex items-center gap-2 text-teal-400 font-bold uppercase tracking-wider text-sm bg-teal-500/10 px-4 py-1.5 rounded-lg w-fit border border-teal-500/20">
                  <CheckCircle2 className="w-5 h-5 text-teal-500" />
                  Diagnóstico Concluído
                </div>

                <div className="space-y-4">
                  <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
                    O seu maior inimigo é um <br />
                    <span className="text-red-400 border-b-4 border-red-500/30">Foco Teórico Ultrapassado.</span>
                  </h2>
                  <p className="text-lg text-neutral-300 leading-relaxed max-w-2xl">
                    Tentar ler milhares de páginas e criar resumos do zero não funciona quando você tem provas se acumulando e estágios batendo na porta. O desespero vem da falta de um conteúdo didático e que vai <strong>direto ao ponto.</strong>
                  </p>
                </div>

                {/* THE PITCH - 21 Guias */}
                <div className="bg-neutral-950 p-6 md:p-8 rounded-2xl border border-neutral-800 relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-2 h-full bg-teal-500" />
                  <h3 className="text-2xl font-bold text-white mb-2 ml-2">Apresentamos os Guias Simplificados</h3>
                  <p className="text-neutral-400 mb-8 ml-2 max-w-xl text-lg">
                    Salvamos a vida de estudantes de enfermagem. O conteúdo da faculdade inteira facilitado para as suas revisões rápidas:
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4 mb-8 ml-2">
                    <div className="flex items-center gap-3 bg-neutral-900 border border-neutral-800 p-4 rounded-xl">
                      <BookOpen className="w-8 h-8 text-teal-400 flex-shrink-0" />
                      <div className="text-left">
                        <div className="font-bold text-white text-xl">21 Guias</div>
                        <div className="text-neutral-400 text-sm">Completos e Focados</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-neutral-900 border border-neutral-800 p-4 rounded-xl">
                      <FileText className="w-8 h-8 text-teal-400 flex-shrink-0" />
                      <div className="text-left">
                        <div className="font-bold text-white text-xl">+800 Páginas</div>
                        <div className="text-neutral-400 text-sm">Resumos Facilitados</div>
                      </div>
                    </div>
                  </div>
                  
                  {/* TOPICS / SUBJECTS */}
                  <div className="grid sm:grid-cols-2 gap-3 ml-2 mb-8">
                    {topics.map((topic, idx) => (
                      <div key={idx} className="flex items-start gap-3 bg-neutral-900/50 p-4 rounded-xl border border-neutral-800/50 hover:border-teal-500/30 transition-colors hover:bg-neutral-800/50">
                        <div className="bg-teal-500/20 p-1.5 rounded-full mt-0.5 shadow-[0_0_10px_rgba(20,184,166,0.3)] shrink-0">
                          <CheckCircle2 className="w-4 h-4 text-teal-400" />
                        </div>
                        <div>
                          <span className="text-white font-bold block mb-0.5 leading-snug">{topic.title}</span>
                          <span className="text-neutral-400 text-sm leading-snug">{topic.desc}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* THE CTA */}
                <div className="space-y-6 pt-6 mt-4 border-t border-neutral-800">
                  <div className="flex flex-col items-center justify-center text-center space-y-1 pb-2">
                    <span className="text-neutral-400 font-medium line-through decoration-red-500/70">De R$ 39,90</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-neutral-300 text-lg">Por apenas</span>
                      <span className="text-4xl md:text-5xl font-black text-teal-400 tracking-tight">R$ 9,90</span>
                    </div>
                    <span className="inline-block mt-3 bg-red-500/10 text-red-400 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-red-500/20">
                      Desconto Exclusivo Liberado
                    </span>
                  </div>

                  <a 
                    href="https://pay.kiwify.com.br/imYtNkf" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="group relative flex flex-col sm:flex-row items-center justify-center gap-3 w-full bg-teal-600 hover:bg-teal-500 text-white text-xl md:text-2xl font-extrabold py-6 px-6 rounded-2xl transition-all shadow-[0_0_30px_-5px_rgba(20,184,166,0.4)] hover:shadow-[0_0_50px_-5px_rgba(20,184,166,0.6)] hover:-translate-y-1 overflow-hidden text-center text-balance"
                  >
                    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                    <span>QUERO ACESSAR OS +800 RESUMOS AGORA</span>
                    <ArrowRight className="w-7 h-7 group-hover:translate-x-1 transition-transform flex-shrink-0" />
                  </a>
                  
                  <div className="flex items-center justify-center gap-6 text-sm text-neutral-400 font-medium">
                    <span className="flex items-center gap-1.5"><ShieldCheck className="w-5 h-5 text-green-500"/> Compra Segura Kiwify</span>
                    <span className="flex items-center gap-1.5"><CheckCircle2 className="w-5 h-5 text-green-500"/> Acesso Imediato</span>
                  </div>
                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
}
