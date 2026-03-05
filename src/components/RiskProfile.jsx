import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Shield, ShieldCheck, Zap, Flame, Download, PieChart as PieChartIcon } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import {
    PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend
} from 'recharts'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

const PROFILES = [
    {
        id: 'conservador',
        label: 'Conservador',
        icon: Shield,
        color: '#3B82F6',
        bgClass: 'bg-blue-500/10 border-blue-500/20 hover:border-blue-500/40',
        selectedClass: 'bg-blue-500/20 border-blue-500',
        description: 'Prioriza segurança e previsibilidade. Ideal para quem não aceita perdas.',
        allocation: [
            { name: 'Tesouro Selic', value: 35, color: '#3B82F6' },
            { name: 'CDBs / LCIs / LCAs', value: 30, color: '#60A5FA' },
            { name: 'Fundos DI', value: 20, color: '#93C5FD' },
            { name: 'Tesouro IPCA+', value: 15, color: '#BFDBFE' },
        ],
        details: [
            { asset: 'Tesouro Selic', pct: '35%', desc: 'Liquidez diária, rendimento próximo à Selic' },
            { asset: 'CDBs / LCIs / LCAs', pct: '30%', desc: 'Renda fixa com garantia FGC até R$ 250k' },
            { asset: 'Fundos DI', pct: '20%', desc: 'Fundos de renda fixa de baixo risco' },
            { asset: 'Tesouro IPCA+', pct: '15%', desc: 'Proteção contra inflação a longo prazo' },
        ],
        riskLevel: 1,
        expectedReturn: '10% a 12% a.a.',
        returns: {
            monthly: '0,80% a 0,95%',
            semester: '4,88% a 5,83%',
            yearly: '10% a 12%'
        }
    },
    {
        id: 'moderado',
        label: 'Moderado',
        icon: ShieldCheck,
        color: '#22C55E',
        bgClass: 'bg-emerald-500/10 border-emerald-500/20 hover:border-emerald-500/40',
        selectedClass: 'bg-emerald-500/20 border-emerald-500',
        description: 'Aceita alguma volatilidade em busca de retornos melhores.',
        allocation: [
            { name: 'Renda Fixa', value: 40, color: '#3B82F6' },
            { name: 'Fundos Multimercado', value: 25, color: '#22C55E' },
            { name: 'Ações / ETFs', value: 20, color: '#F59E0B' },
            { name: 'FIIs', value: 15, color: '#8B5CF6' },
        ],
        details: [
            { asset: 'Renda Fixa (CDBs, Tesouro)', pct: '40%', desc: 'Base sólida com rendimento previsível' },
            { asset: 'Fundos Multimercado', pct: '25%', desc: 'Diversificação com gestão profissional' },
            { asset: 'Ações / ETFs (BOVA11, IVVB11)', pct: '20%', desc: 'Exposição à renda variável para crescimento' },
            { asset: 'Fundos Imobiliários (FIIs)', pct: '15%', desc: 'Renda passiva com dividendos mensais' },
        ],
        riskLevel: 2,
        expectedReturn: '12% a 16% a.a.',
        returns: {
            monthly: '0,95% a 1,25%',
            semester: '5,83% a 7,70%',
            yearly: '12% a 16%'
        }
    },
    {
        id: 'arrojado',
        label: 'Arrojado',
        icon: Zap,
        color: '#F59E0B',
        bgClass: 'bg-amber-500/10 border-amber-500/20 hover:border-amber-500/40',
        selectedClass: 'bg-amber-500/20 border-amber-500',
        description: 'Busca retornos elevados e aceita oscilações significativas.',
        allocation: [
            { name: 'Ações BR', value: 30, color: '#F59E0B' },
            { name: 'ETFs Internacionais', value: 20, color: '#3B82F6' },
            { name: 'FIIs', value: 20, color: '#8B5CF6' },
            { name: 'Renda Fixa', value: 20, color: '#22C55E' },
            { name: 'Multimercado', value: 10, color: '#EC4899' },
        ],
        details: [
            { asset: 'Ações Brasileiras', pct: '30%', desc: 'Blue chips e empresas de crescimento' },
            { asset: 'ETFs Internacionais (IVVB11, BDRs)', pct: '20%', desc: 'Diversificação global e dolarização' },
            { asset: 'Fundos Imobiliários', pct: '20%', desc: 'FIIs de logística, shoppings e recebíveis' },
            { asset: 'Renda Fixa Estratégica', pct: '20%', desc: 'Debêntures, CRIs, CRAs - maior retorno' },
            { asset: 'Multimercado Macro', pct: '10%', desc: 'Fundos com estratégias sofisticadas' },
        ],
        riskLevel: 3,
        expectedReturn: '15% a 22% a.a.',
        returns: {
            monthly: '1,17% a 1,67%',
            semester: '7,23% a 10,45%',
            yearly: '15% a 22%'
        }
    },
    {
        id: 'agressivo',
        label: 'Agressivo',
        icon: Flame,
        color: '#EF4444',
        bgClass: 'bg-red-500/10 border-red-500/20 hover:border-red-500/40',
        selectedClass: 'bg-red-500/20 border-red-500',
        description: 'Máxima exposição a risco visando retornos extraordinários.',
        allocation: [
            { name: 'Ações', value: 40, color: '#EF4444' },
            { name: 'Cripto / Ativos Digitais', value: 15, color: '#F59E0B' },
            { name: 'BDRs / Ações EUA', value: 20, color: '#3B82F6' },
            { name: 'Small Caps', value: 15, color: '#EC4899' },
            { name: 'Renda Fixa', value: 10, color: '#22C55E' },
        ],
        details: [
            { asset: 'Ações (Growth + Value)', pct: '40%', desc: 'Carteira concentrada em empresas de alto potencial' },
            { asset: 'BDRs / Ações EUA', pct: '20%', desc: 'Exposição a tech e mercado americano' },
            { asset: 'Criptomoedas / Ativos Digitais', pct: '15%', desc: 'Bitcoin, Ethereum e altcoins selecionadas' },
            { asset: 'Small Caps', pct: '15%', desc: 'Empresas menores com alto potencial de crescimento' },
            { asset: 'Renda Fixa (Reserva)', pct: '10%', desc: 'Reserva de oportunidade para momentos de queda' },
        ],
        riskLevel: 4,
        expectedReturn: '20% a 35%+ a.a.',
        returns: {
            monthly: '1,53% a 2,53%',
            semester: '9,54% a 16,19%',
            yearly: '20% a 35%+'
        }
    },
]

export default function RiskProfile({ onPortfolioChange, calculationResults }) {
    const [selectedProfile, setSelectedProfile] = useState(null)
    const reportRef = useRef(null)

    const profile = PROFILES.find(p => p.id === selectedProfile)

    const handleSelect = (id) => {
        setSelectedProfile(id)
        const p = PROFILES.find(p => p.id === id)
        onPortfolioChange && onPortfolioChange(p)
    }

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            return (
                <div className="glass-card p-3 text-xs">
                    <p className="font-semibold text-white">{payload[0].name}</p>
                    <p className="text-amber-400">{payload[0].value}%</p>
                </div>
            )
        }
        return null
    }

    const exportPDF = () => {
        if (!reportRef.current) return

        // html2canvas fails with Tailwind v4's default oklch colors. 
        // Native print is perfectly reliable and produces vector PDFs.
        window.print()
    }

    return (
        <div className="space-y-6 print:m-0 print:p-0">
            {/* Print Header (Only visible when printing) */}
            <div className="hidden print:block mb-4 border-b-2 border-torrente-gold pb-4">
                <div className="flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-bold font-['Outfit'] text-torrente-navy">
                            Calculadora Torrente
                        </h1>
                        <p className="text-gray-600 mt-1">Relatório de Carteira Sugerida</p>
                    </div>
                    <div className="text-right text-sm text-gray-500">
                        <p>Gerado em: {new Date().toLocaleDateString('pt-BR')}</p>
                        <p>Selic: 15,00% a.a. | IPCA: 4,44%</p>
                    </div>
                </div>
            </div>

            {/* Profile Selection (Hidden in Print) */}
            <div className="glass-card p-6 sm:p-8 md:p-10 lg:p-12 no-print">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center">
                        <PieChartIcon className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold font-['Outfit']">Carteira Sugerida</h2>
                        <p className="text-sm text-white/50">Selecione seu perfil de risco para ver a alocação recomendada</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mt-10">
                    {PROFILES.map((p) => {
                        const Icon = p.icon
                        const isSelected = selectedProfile === p.id
                        return (
                            <motion.button
                                key={p.id}
                                onClick={() => handleSelect(p.id)}
                                className={`
                  profile-card rounded-xl p-6 border-2 text-left cursor-pointer
                  ${isSelected ? p.selectedClass : p.bgClass}
                `}
                                whileTap={{ scale: 0.97 }}
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <Icon className="w-5 h-5" style={{ color: p.color }} />
                                    <span className="font-semibold font-['Outfit'] text-base">{p.label}</span>
                                </div>
                                <p className="text-sm text-white/60 leading-relaxed mb-5">{p.description}</p>
                                <div className="mt-auto flex items-center gap-1.5">
                                    {[1, 2, 3, 4].map(i => (
                                        <div
                                            key={i}
                                            className="h-1.5 flex-1 rounded-full transition-all"
                                            style={{
                                                backgroundColor: i <= p.riskLevel ? p.color : 'rgba(255,255,255,0.1)',
                                            }}
                                        />
                                    ))}
                                </div>
                                <p className="text-[11px] text-white/40 mt-2">Risco {p.riskLevel}/4</p>
                            </motion.button>
                        )
                    })}
                </div>
            </div>

            {/* Portfolio Display */}
            <AnimatePresence>
                {profile && (
                    <motion.div
                        ref={reportRef}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.4 }}
                        className="space-y-4 md:space-y-6"
                    >
                        {/* Chart + Summary */}
                        <div className="glass-card p-6 sm:p-8 md:p-10 lg:p-12">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                                <div>
                                    <h3 className="text-xl font-semibold font-['Outfit']">
                                        Alocação — Perfil {profile.label}
                                    </h3>
                                    <p className="text-sm text-white/40 mt-1">
                                        Expectativa de Retorno Histórico
                                    </p>
                                </div>
                                <button
                                    onClick={exportPDF}
                                    className="btn-gold flex items-center gap-2 text-sm py-2.5 px-5 no-print"
                                >
                                    <Download className="w-4 h-4" />
                                    Exportar PDF
                                </button>
                            </div>

                            {/* Returns Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mb-10">
                                <div className="bg-white/5 rounded-xl p-5 border border-white/5 text-center">
                                    <p className="text-sm text-white/50 mb-2">Ao Mês</p>
                                    <p className="font-semibold text-lg text-amber-400 font-['Outfit']">{profile.returns.monthly}</p>
                                </div>
                                <div className="bg-white/5 rounded-xl p-5 border border-white/5 text-center">
                                    <p className="text-sm text-white/50 mb-2">Ao Semestre</p>
                                    <p className="font-semibold text-lg text-amber-400 font-['Outfit']">{profile.returns.semester}</p>
                                </div>
                                <div className="bg-white/5 rounded-xl p-5 border border-white/5 text-center">
                                    <p className="text-sm text-white/50 mb-2">Ao Ano</p>
                                    <p className="font-semibold text-lg text-amber-400 font-['Outfit']">{profile.returns.yearly}</p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                                {/* Pie Chart */}
                                <div className="h-72 bg-white/5 rounded-xl border border-white/5 p-4 relative">
                                    {/* Workaround for html2canvas capturing Recharts */}
                                    <div className="absolute top-4 left-4 right-4 text-center font-semibold text-sm text-white/40 mb-2 no-print">Visão da Carteira</div>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={profile.allocation}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={65}
                                                outerRadius={105}
                                                paddingAngle={4}
                                                dataKey="value"
                                                animationBegin={0}
                                                animationDuration={800}
                                                stroke="none"
                                                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                                labelLine={false}
                                                className="chart-area-fill"
                                            >
                                                {profile.allocation.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                                ))}
                                            </Pie>
                                            <Tooltip content={<CustomTooltip />} />
                                            <Legend
                                                formatter={(value) => <span className="text-xs text-white/70">{value}</span>}
                                                iconType="circle"
                                                iconSize={8}
                                                verticalAlign="bottom"
                                                wrapperStyle={{ paddingTop: "20px" }}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>

                                {/* Details Table */}
                                <div className="space-y-2 flex flex-col justify-center">
                                    {profile.details.map((item, i) => (
                                        <motion.div
                                            key={i}
                                            className="flex items-center gap-4 bg-white/5 rounded-xl p-3.5 border border-white/5 hover:bg-white/10 transition-colors"
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: i * 0.1 }}
                                        >
                                            <div className="w-1.5 h-10 rounded-full" style={{ backgroundColor: profile.allocation[Math.min(i, profile.allocation.length - 1)]?.color }}></div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-center mb-0.5">
                                                    <p className="text-sm font-semibold text-white/90">{item.asset}</p>
                                                    <span className="text-sm font-bold font-['Outfit']" style={{ color: profile.allocation[Math.min(i, profile.allocation.length - 1)]?.color }}>
                                                        {item.pct}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-white/40">{item.desc}</p>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Disclaimer & Signature */}
                        <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-5 md:p-6 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
                            <div className="flex-1">
                                <p className="text-xs text-white/50 leading-relaxed text-justify">
                                    ⚠️ <strong className="text-amber-400">Atenção:</strong> As sugestões de carteira apresentadas são meramente informativas e educacionais.
                                    Não constituem conselho ou recomendação de investimento. Consulte um profissional certificado antes
                                    de tomar decisões. Rentabilidade passada não é garantia de rentabilidade futura.
                                </p>
                            </div>
                            <div className="w-full md:w-auto text-left md:text-right border-t md:border-t-0 md:border-l border-amber-500/20 pt-4 md:pt-0 md:pl-6">
                                <p className="font-semibold text-amber-400 text-sm font-['Outfit']">Matheus Torrente</p>
                                <p className="text-xs text-white/60 mt-0.5">Economista e Educador Financeiro</p>
                                <p className="text-xs text-white/40">CORECON RO/AC - Registro nº 782</p>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    )
}
