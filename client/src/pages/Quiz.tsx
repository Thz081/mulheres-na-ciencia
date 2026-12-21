// ============================================================
// QUIZ: 10 perguntas sobre mulheres na ciência
// Feedback imediato com partículas de celebração
// Resultado final com compartilhamento
// ============================================================

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, RotateCcw, ArrowRight, Check, X } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

interface Question {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
  scientist: string;
  color: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: 'Marie Curie foi a única pessoa na história a ganhar o Nobel em duas ciências diferentes. Quais foram elas?',
    options: ['Física e Biologia', 'Química e Medicina', 'Física e Química', 'Matemática e Física'],
    correct: 2,
    explanation: 'Marie Curie ganhou o Nobel de Física em 1903 (pela radioatividade) e o Nobel de Química em 1911 (pela descoberta do Rádio e Polônio). Ninguém mais fez isso na história.',
    scientist: 'Marie Curie',
    color: '#00BFFF',
  },
  {
    id: 2,
    question: 'Rosalind Franklin produziu a Photo 51 — a imagem que provou a estrutura do DNA. O que aconteceu com ela?',
    options: [
      'Ela ganhou o Nobel junto com Watson e Crick',
      'Watson e Crick usaram sua imagem sem permissão e ganharam o Nobel sem citá-la',
      'Ela publicou primeiro e foi reconhecida',
      'Ela decidiu não publicar o trabalho',
    ],
    correct: 1,
    explanation: 'Watson e Crick tiveram acesso à Photo 51 através de Wilkins, sem o conhecimento de Franklin. Eles publicaram o modelo da hélice dupla em 1953. Franklin morreu em 1958. Em 1962, Watson, Crick e Wilkins receberam o Nobel — sem mencionar Franklin.',
    scientist: 'Rosalind Franklin',
    color: '#A855F7',
  },
  {
    id: 3,
    question: 'Katherine Johnson calculou as trajetórias do programa espacial Apollo. O que John Glenn fez antes de voar?',
    options: [
      'Pediu que ela calculasse uma rota alternativa',
      'Recusou-se a voar sem que ela verificasse os cálculos do computador',
      'Pediu que ela fosse ao controle de missão',
      'Convidou-a para assistir ao lançamento',
    ],
    correct: 1,
    explanation: 'John Glenn disse: "Se a garota diz que os números estão certos, estou pronto para ir." Ele se recusou a embarcar no foguete até que Katherine Johnson verificasse manualmente os cálculos do computador IBM.',
    scientist: 'Katherine Johnson',
    color: '#FBBF24',
  },
  {
    id: 4,
    question: 'Ada Lovelace é considerada a primeira programadora da história. Para qual máquina ela escreveu o primeiro algoritmo?',
    options: [
      'Para o ENIAC, o primeiro computador eletrônico',
      'Para a Máquina Analítica de Charles Babbage',
      'Para o computador de Alan Turing',
      'Para a calculadora de Pascal',
    ],
    correct: 1,
    explanation: 'Ada Lovelace escreveu o primeiro algoritmo para a Máquina Analítica de Charles Babbage em 1843 — um dispositivo mecânico que nunca foi construído em vida deles. Ela também previu que máquinas poderiam compor música e jogar xadrez.',
    scientist: 'Ada Lovelace',
    color: '#F59E0B',
  },
  {
    id: 5,
    question: 'Lise Meitner explicou teoricamente a fissão nuclear. O que aconteceu quando o Nobel foi concedido por essa descoberta?',
    options: [
      'Ela ganhou o Nobel junto com Otto Hahn',
      'Ela recusou o Nobel por razões pessoais',
      'Otto Hahn recebeu o Nobel sozinho, ignorando Meitner',
      'Ela recebeu o Nobel de Física, não de Química',
    ],
    correct: 2,
    explanation: 'Em 1944, Otto Hahn recebeu o Nobel de Química pela fissão nuclear. Lise Meitner, que havia desenvolvido a teoria que explicava o fenômeno, foi completamente ignorada. Ela foi indicada ao Nobel 48 vezes sem nunca receber.',
    scientist: 'Lise Meitner',
    color: '#F97316',
  },
  {
    id: 6,
    question: 'Emmy Noether provou o teorema mais fundamental da física teórica moderna. O que o Teorema de Noether estabelece?',
    options: [
      'A equivalência entre massa e energia',
      'Cada simetria na natureza corresponde a uma lei de conservação',
      'A impossibilidade de medir posição e velocidade simultaneamente',
      'A estrutura matemática do espaço-tempo',
    ],
    correct: 1,
    explanation: 'O Teorema de Noether (1918) prova que cada simetria na natureza corresponde a uma lei de conservação. Por exemplo: a simetria no tempo → conservação de energia. É a base matemática de toda a física moderna, de mecânica quântica a relatividade.',
    scientist: 'Emmy Noether',
    color: '#EC4899',
  },
  {
    id: 7,
    question: 'Qual foi o apelido dado a Chien-Shiung Wu, que realizou o experimento que derrubou uma lei fundamental da física?',
    options: [
      'A Einstein da China',
      'A Madame Curie da China',
      'A Mãe da Física Nuclear',
      'A Imperatriz dos Átomos',
    ],
    correct: 1,
    explanation: 'Chien-Shiung Wu foi chamada de "Madame Curie da China" — como se precisasse de um rótulo masculino para ser reconhecida. Seu experimento de 1956 provou que a paridade não é conservada em decaimentos beta, derrubando uma lei que físicos consideravam sagrada.',
    scientist: 'Chien-Shiung Wu',
    color: '#FB923C',
  },
  {
    id: 8,
    question: 'Hedy Lamarr, atriz de Hollywood, inventou algo que é a base de qual tecnologia moderna?',
    options: ['Bluetooth', 'Wi-Fi e GPS', 'Internet', 'Telefone celular'],
    correct: 1,
    explanation: 'Hedy Lamarr co-inventou o sistema de "frequency hopping" (salto de frequência) durante a WWII para guiar torpedos sem interferência. Essa tecnologia é a base do Wi-Fi, GPS e Bluetooth modernos. Ela nunca recebeu royalties.',
    scientist: 'Hedy Lamarr',
    color: '#67E8F9',
  },
  {
    id: 9,
    question: 'Grace Hopper criou algo fundamental para a programação moderna. O que foi?',
    options: [
      'O primeiro vírus de computador',
      'O primeiro compilador — que traduz linguagem humana para código de máquina',
      'A linguagem de programação C',
      'O sistema operacional Unix',
    ],
    correct: 1,
    explanation: 'Grace Hopper criou o primeiro compilador em 1952 — um programa que traduz linguagem de alto nível (próxima ao inglês) para código de máquina. Isso tornou a programação acessível a não-matemáticos e é a base de todas as linguagens de programação modernas.',
    scientist: 'Grace Hopper',
    color: '#818CF8',
  },
  {
    id: 10,
    question: 'O caderno de laboratório de Marie Curie ainda é tão radioativo que fica guardado em caixa de chumbo. Por quanto tempo ele continuará radioativo?',
    options: ['Por mais 100 anos', 'Por mais 1.000 anos', 'Por mais 1.500 anos', 'Por mais 10.000 anos'],
    correct: 2,
    explanation: 'O Rádio-226, que contaminou os cadernos de Marie Curie, tem meia-vida de 1.600 anos. Isso significa que os cadernos ainda estarão radioativos por aproximadamente 1.500 anos. Para lê-los, você precisa assinar um termo de responsabilidade e usar luvas.',
    scientist: 'Marie Curie',
    color: '#00BFFF',
  },
];

function ConfettiParticle({ color }: { color: string }) {
  return (
    <motion.div
      className="absolute w-2 h-2 rounded-sm"
      style={{
        backgroundColor: color,
        left: Math.random() * 100 + '%',
        top: '-10px',
      }}
      animate={{
        y: [0, window.innerHeight],
        x: [(Math.random() - 0.5) * 200],
        rotate: [0, Math.random() * 720],
        opacity: [1, 1, 0],
      }}
      transition={{
        duration: Math.random() * 2 + 1,
        ease: 'easeIn',
        delay: Math.random() * 0.5,
      }}
    />
  );
}

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);
  const [finished, setFinished] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const question = questions[current];
  const score = answers.filter(Boolean).length;

  // A próxima pergunta só é montada quando a animação anterior termina.
  const moveFocus = useRef(false);
  const focusStep = useCallback((node: HTMLElement | null) => {
    if (!node || !moveFocus.current) return;
    moveFocus.current = false;
    node.focus();
  }, []);

  useEffect(() => {
    if (!showConfetti) return;
    const timer = window.setTimeout(() => setShowConfetti(false), 2000);
    return () => window.clearTimeout(timer);
  }, [showConfetti, current, finished]);

  const handleSelect = (optionIndex: number) => {
    if (selected !== null) return;
    setSelected(optionIndex);
    const correct = optionIndex === question.correct;
    setAnswers((prev) => [...prev, correct]);
    setShowExplanation(true);
    setShowConfetti(correct);

  };

  const handleNext = () => {
    moveFocus.current = true;
    if (current < questions.length - 1) {
      setCurrent((c) => c + 1);
      setSelected(null);
      setShowExplanation(false);
    } else {
      setFinished(true);
      if (score >= 7) setShowConfetti(true);
    }
  };

  const handleReset = () => {
    moveFocus.current = true;
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
    setShowExplanation(false);
    setFinished(false);
    setShowConfetti(false);
  };

  const getScoreMessage = () => {
    if (score === 10) return { emoji: '🏆', title: 'Perfeito!', text: 'Você conhece as cientistas melhor que a maioria dos livros de história.' };
    if (score >= 8) return { emoji: '⭐', title: 'Excelente!', text: 'Você tem um conhecimento sólido sobre essas pioneiras incríveis.' };
    if (score >= 6) return { emoji: '🔬', title: 'Muito bom!', text: 'Você conhece bem a história. Continue explorando o site!' };
    if (score >= 4) return { emoji: '📚', title: 'Bom começo!', text: 'Há muito mais para descobrir. Explore as páginas das cientistas!' };
    return { emoji: '🚀', title: 'Continue explorando!', text: 'A jornada pelo universo da ciência está apenas começando.' };
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-black">
      <Navbar />

      {/* Confetti */}
      <AnimatePresence>
        {showConfetti && (
          <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
            {Array.from({ length: 30 }).map((_, i) => (
              <ConfettiParticle
                key={i}
                color={['#00BFFF', '#F59E0B', '#A855F7', '#4ADE80', '#EF4444'][i % 5]}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="pt-32 pb-12 text-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="font-mono text-[#00BFFF] text-xs tracking-widest uppercase mb-4 block">
            Teste Seus Conhecimentos
          </span>
          <h1 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
            Quiz
          </h1>
          {!finished && (
            <p className="text-white/50 text-lg">
              Pergunta {current + 1} de {questions.length}
            </p>
          )}
        </motion.div>
      </div>

      <div className="max-w-3xl mx-auto px-4 pb-16">
        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              {/* Progress */}
              <div className="flex gap-1 mb-8">
                {questions.map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 h-1 rounded-full transition-all duration-300"
                    style={{
                      backgroundColor: i < answers.length
                        ? answers[i] ? '#4ADE80' : '#EF4444'
                        : i === current ? question.color
                        : 'rgba(255,255,255,0.1)',
                    }}
                  />
                ))}
              </div>

              {/* Scientist badge */}
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-2 h-2 rounded-full animate-star-pulse"
                  style={{ backgroundColor: question.color, boxShadow: `0 0 8px ${question.color}` }}
                />
                <span className="font-mono text-xs" style={{ color: question.color }}>
                  {question.scientist}
                </span>
              </div>

              {/* Question */}
              <h2 ref={focusStep} tabIndex={-1} className="scroll-mt-24 font-display font-bold text-white text-xl md:text-2xl mb-8 leading-tight">
                {question.question}
              </h2>

              {/* Options */}
              <div className="flex flex-col gap-3 mb-6">
                {question.options.map((option, i) => {
                  const isSelected = selected === i;
                  const isCorrect = i === question.correct;
                  const showResult = selected !== null;

                  let bgColor = 'rgba(255,255,255,0.03)';
                  let borderColor = 'rgba(255,255,255,0.08)';
                  let textColor = 'rgba(255,255,255,0.7)';

                  if (showResult) {
                    if (isCorrect) {
                      bgColor = 'rgba(74,222,128,0.1)';
                      borderColor = 'rgba(74,222,128,0.4)';
                      textColor = '#4ADE80';
                    } else if (isSelected && !isCorrect) {
                      bgColor = 'rgba(239,68,68,0.1)';
                      borderColor = 'rgba(239,68,68,0.4)';
                      textColor = '#EF4444';
                    }
                  } else if (isSelected) {
                    bgColor = `${question.color}10`;
                    borderColor = `${question.color}40`;
                    textColor = question.color;
                  }

                  return (
                    <motion.button
                      key={i}
                      onClick={() => handleSelect(i)}
                      disabled={selected !== null}
                      whileHover={selected === null ? { scale: 1.01 } : {}}
                      whileTap={selected === null ? { scale: 0.99 } : {}}
                      className="w-full text-left p-4 rounded-xl transition-all flex items-center gap-3"
                      style={{ background: bgColor, border: `1px solid ${borderColor}`, color: textColor }}
                    >
                      <span className="font-mono text-sm flex-shrink-0 w-6">
                        {String.fromCharCode(65 + i)}.
                      </span>
                      <span className="text-sm leading-relaxed">{option}</span>
                      {showResult && isCorrect && <Check size={16} className="ml-auto flex-shrink-0 text-[#4ADE80]" />}
                      {showResult && isSelected && !isCorrect && <X size={16} className="ml-auto flex-shrink-0 text-[#EF4444]" />}
                    </motion.button>
                  );
                })}
              </div>

              <div role="status" aria-atomic="true" className="sr-only">
                {selected !== null && (
                  <span>{selected === question.correct ? "Correto!" : "Incorreto."} Resposta correta: {question.options[question.correct]}. {question.explanation}</span>
                )}
              </div>
              <AnimatePresence>
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mb-6 p-4 rounded-xl overflow-hidden"
                    style={{
                      background: `${question.color}08`,
                      border: `1px solid ${question.color}25`,
                    }}
                  >
                    <p className="font-mono text-xs uppercase tracking-widest mb-2" style={{ color: question.color }}>
                      {answers[answers.length - 1] ? '✓ Correto!' : '✗ Incorreto'}
                    </p>
                    <p className="text-white mb-2">Resposta correta: <strong>{question.options[question.correct]}</strong></p>
                    <p className="text-white/85 text-sm leading-relaxed">{question.explanation}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Next button */}
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-end"
                >
                  <button
                    onClick={handleNext}
                    className="cosmos-btn inline-flex items-center gap-2 text-sm"
                  >
                    {current < questions.length - 1 ? 'Próxima' : 'Ver Resultado'}
                    <ArrowRight size={14} />
                  </button>
                </motion.div>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              {/* Score */}
              <div className="text-6xl mb-4">{getScoreMessage().emoji}</div>
              <div className="font-display font-bold text-white text-4xl mb-2">
                {score}/{questions.length}
              </div>
              <h2 ref={focusStep} tabIndex={-1} className="scroll-mt-36 font-display font-bold text-white text-2xl mb-2">
                <span className="sr-only">Resultado do quiz, {score} de {questions.length}. </span>
                {getScoreMessage().title}
              </h2>
              <p className="text-white/50 mb-8">{getScoreMessage().text}</p>

              {/* Score breakdown */}
              <div className="flex gap-1 justify-center mb-8">
                {answers.map((correct, i) => (
                  <motion.div
                    key={i}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: i * 0.05, type: 'spring' }}
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{
                      backgroundColor: correct ? 'rgba(74,222,128,0.2)' : 'rgba(239,68,68,0.2)',
                      border: `1px solid ${correct ? 'rgba(74,222,128,0.5)' : 'rgba(239,68,68,0.5)'}`,
                    }}
                  >
                    {correct
                      ? <Check size={12} className="text-[#4ADE80]" />
                      : <X size={12} className="text-[#EF4444]" />
                    }
                  </motion.div>
                ))}
              </div>

              {/* Stars */}
              <div className="flex justify-center gap-2 mb-8">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={24}
                    className={i < Math.round(score / 2) ? 'text-[#F59E0B]' : 'text-white/20'}
                    fill={i < Math.round(score / 2) ? '#F59E0B' : 'none'}
                  />
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={handleReset}
                  className="cosmos-btn inline-flex items-center gap-2 text-sm"
                >
                  <RotateCcw size={14} />
                  Tentar Novamente
                </button>
                <a href="/cientistas">
                  <button className="cosmos-btn inline-flex items-center gap-2 text-sm">
                    Explorar Cientistas
                    <ArrowRight size={14} />
                  </button>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <Footer />
    </div>
  );
}
