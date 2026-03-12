// ============================================================
// GÊNERO & CIÊNCIA: Dados, estatísticas e análise crítica
// Gráficos animados com recharts, comparações históricas
// ============================================================

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const nobelData = [
  { year: '1901-1950', total: 50, women: 2, pct: 4 },
  { year: '1951-1980', total: 90, women: 4, pct: 4.4 },
  { year: '1981-2000', total: 60, women: 5, pct: 8.3 },
  { year: '2001-2010', total: 30, women: 5, pct: 16.7 },
  { year: '2011-2024', total: 42, women: 10, pct: 23.8 },
];

const researchersData = [
  { country: 'Brasil', pct: 46 },
  { country: 'Argentina', pct: 52 },
  { country: 'EUA', pct: 33 },
  { country: 'Japão', pct: 16 },
  { country: 'Alemanha', pct: 28 },
  { country: 'Índia', pct: 17 },
];

const fieldData = [
  { name: 'Ciências da Vida', value: 48, color: '#4ADE80' },
  { name: 'Ciências Exatas', value: 28, color: '#00BFFF' },
  { name: 'Engenharia', value: 22, color: '#F59E0B' },
  { name: 'Computação', value: 18, color: '#A855F7' },
];

const gapData = [
  { year: 1970, women: 8 },
  { year: 1980, women: 14 },
  { year: 1990, women: 22 },
  { year: 2000, women: 28 },
  { year: 2010, women: 32 },
  { year: 2020, women: 38 },
  { year: 2024, women: 41 },
];

const customTooltipStyle = {
  backgroundColor: 'rgba(0,0,0,0.9)',
  border: '1px solid rgba(255,255,255,0.1)',
  borderRadius: '8px',
  color: 'white',
  fontSize: '12px',
  fontFamily: 'JetBrains Mono, monospace',
};

function StatCard({ value, label, description, color, delay = 0 }: {
  value: string; label: string; description: string; color: string; delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
      className="cosmos-card rounded-2xl p-6 text-center"
    >
      <div className="font-display font-bold mb-2" style={{ fontSize: '3rem', color }}>
        {value}
      </div>
      <div className="font-display font-semibold text-white text-lg mb-2">{label}</div>
      <div className="text-white/40 text-sm leading-relaxed">{description}</div>
    </motion.div>
  );
}

function ChartSection({ title, subtitle, children, delay = 0 }: {
  title: string; subtitle: string; children: React.ReactNode; delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay }}
      className="cosmos-card rounded-2xl p-6"
    >
      <h3 className="font-display font-bold text-white text-xl mb-1">{title}</h3>
      <p className="text-white/40 text-sm mb-6">{subtitle}</p>
      {children}
    </motion.div>
  );
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div style={customTooltipStyle} className="p-3">
        <p className="text-white/60 text-xs mb-1">{label}</p>
        {payload.map((p: any, i: number) => (
          <p key={i} style={{ color: p.color || p.fill }}>
            {p.name}: {p.value}{typeof p.value === 'number' && p.value < 100 ? '%' : ''}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function GenderScience() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      {/* Header */}
      <div ref={headerRef} className="pt-32 pb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/20 to-black" />
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
          >
            <span className="font-mono text-[#EF4444] text-xs tracking-widest uppercase mb-4 block">
              Os Dados Que Ninguém Quer Ver
            </span>
            <h1 className="font-display font-bold text-white mb-4" style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
              Gênero & Ciência
            </h1>
            <p className="text-white/50 text-lg max-w-2xl mx-auto">
              A ciência foi construída por todos. Mas nem todos foram reconhecidos. Os dados revelam um padrão sistemático de exclusão.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <StatCard value="30%" label="Pesquisadoras" description="Apenas 30% dos pesquisadores científicos no mundo são mulheres" color="#00BFFF" delay={0} />
          <StatCard value="6%" label="Nobels" description="Apenas 6% de todos os Prêmios Nobel foram para mulheres desde 1901" color="#F59E0B" delay={0.1} />
          <StatCard value="18%" label="Computação" description="Apenas 18% dos profissionais de TI são mulheres — e caindo" color="#A855F7" delay={0.2} />
          <StatCard value="52%" label="Brasil" description="O Brasil tem 52% de pesquisadoras — acima da média mundial" color="#4ADE80" delay={0.3} />
        </div>

        {/* Charts grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Nobel por época */}
          <ChartSection
            title="Nobels para Mulheres por Época"
            subtitle="% dos prêmios Nobel concedidos a mulheres por período"
          >
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={nobelData}>
                <XAxis dataKey="year" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} unit="%" />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="pct" name="Mulheres %" fill="#F59E0B" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartSection>

          {/* Pesquisadoras por país */}
          <ChartSection
            title="Pesquisadoras por País"
            subtitle="% de mulheres entre pesquisadores científicos"
          >
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={researchersData} layout="vertical">
                <XAxis type="number" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} unit="%" />
                <YAxis dataKey="country" type="category" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }} width={70} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="pct" name="Mulheres %" fill="#00BFFF" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartSection>

          {/* Por área */}
          <ChartSection
            title="Participação por Área do Conhecimento"
            subtitle="% de mulheres em cada área científica"
          >
            <div className="flex items-center gap-8">
              <ResponsiveContainer width="50%" height={200}>
                <PieChart>
                  <Pie data={fieldData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} dataKey="value">
                    {fieldData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-3">
                {fieldData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-white/60 text-xs">{item.name}</span>
                    <span className="font-mono text-xs ml-auto" style={{ color: item.color }}>{item.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </ChartSection>

          {/* Evolução histórica */}
          <ChartSection
            title="Evolução Histórica"
            subtitle="% de mulheres em ciência ao longo do tempo"
          >
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={gapData}>
                <XAxis dataKey="year" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10 }} unit="%" />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone"
                  dataKey="women"
                  name="Mulheres %"
                  stroke="#00BFFF"
                  strokeWidth={2}
                  dot={{ fill: '#00BFFF', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartSection>
        </div>

        {/* Análise crítica */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="cosmos-card rounded-2xl p-8"
        >
          <h3 className="font-display font-bold text-white text-2xl mb-6">O Padrão Sistemático</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: 'O Efeito Matilda',
                description: 'Fenômeno documentado onde contribuições científicas de mulheres são sistematicamente atribuídas a homens ou ignoradas. Nomeado em homenagem a Matilda Joslyn Gage.',
                color: '#EF4444',
              },
              {
                title: 'O Pipeline Quebrado',
                description: 'Mulheres entram em ciência em números iguais aos homens, mas vão desaparecendo em cada nível: graduação → pós-graduação → pesquisa → professora → cátedra.',
                color: '#F59E0B',
              },
              {
                title: 'O Problema Não É Aptidão',
                description: 'Estudos mostram que não há diferença de aptidão entre gêneros em ciência. A diferença está em acesso, financiamento, reconhecimento e ambiente de trabalho.',
                color: '#00BFFF',
              },
            ].map((item, i) => (
              <div key={i} className="p-4 rounded-xl" style={{ background: `${item.color}08`, border: `1px solid ${item.color}20` }}>
                <h4 className="font-display font-bold mb-3" style={{ color: item.color }}>{item.title}</h4>
                <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
