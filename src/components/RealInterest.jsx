import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Target, CheckCircle, Download } from 'lucide-react'

export default function RealInterest({ onResult }) {
    const [nominalRate, setNominalRate] = useState('15,00')
    const [inflationRate, setInflationRate] = useState('4,44')
    const [result, setResult] = useState(null)
    const reportRef = useRef(null)

    const parseNumber = (val) => parseFloat(val.replace(/\./g, '').replace(',', '.'))

    const calculate = () => {
        const nominal = parseNumber(nominalRate) / 100
        const inflation = parseNumber(inflationRate) / 100

        if (isNaN(nominal) || isNaN(inflation)) return

        // Fischer equation: (1 + nominal) = (1 + real) * (1 + inflation)
        const realRate = ((1 + nominal) / (1 + inflation) - 1) * 100

        const data = {
            nominalRate: parseNumber(nominalRate),
            inflationRate: parseNumber(inflationRate),
            realRate,
            isPositive: realRate > 0,
        }
        setResult(data)
        onResult && onResult(data)
    }

    const exportPDF = () => {
        if (!reportRef.current) return
        window.print()
    }

    return (
        <div className="space-y-8 md:space-y-10 print:m-0 print:p-0">
            {/* Print Header (Only visible when printing) */}
            <div className="hidden print:block mb-4 border-b-2 border-[#0A1628] pb-4">
                <div className="flex justify-between items-end">
                    <div>
                        <h1 className="text-3xl font-bold font-['Outfit'] text-[#0A1628]">
                            Calculadora Torrente
                        </h1>
                        <p className="text-gray-600 mt-1">Relatório de Juros Reais</p>
                    </div>
                    <div className="text-right text-sm text-gray-500">
                        <p>Gerado em: {new Date().toLocaleDateString('pt-BR')}</p>
                    </div>
                </div>
            </div>

            <div className="glass-card p-6 sm:p-8 md:p-10 lg:p-12 no-print">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <Target className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold font-['Outfit'] text-white">Calculadora de Juros Reais</h2>
                        <p className="text-sm text-white/50">Descubra o ganho real descontando a inflação</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-10">
                    <div>
                        <label className="block text-sm text-white/60 mb-3 font-medium">Taxa Nominal (% ao ano)</label>
                        <input
                            type="text"
                            value={nominalRate}
                            onChange={(e) => setNominalRate(e.target.value)}
                            className="input-torrente"
                            placeholder="15,00"
                        />
                    </div>
                    <div>
                        <label className="block text-sm text-white/60 mb-3 font-medium">Taxa de Inflação (% ao ano)</label>
                        <input
                            type="text"
                            value={inflationRate}
                            onChange={(e) => setInflationRate(e.target.value)}
                            className="input-torrente"
                            placeholder="4,44"
                        />
                    </div>
                </div>

                <button onClick={calculate} className="btn-gold w-full mt-10 text-base py-4 font-medium tracking-wide">
                    Calcular Juros Reais
                </button>
            </div>

            {/* Results */}
            {result && (
                <motion.div
                    ref={reportRef}
                    className="glass-card p-6 sm:p-8 md:p-10 lg:p-12 space-y-8"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-2">
                        <h3 className="text-xl font-semibold font-['Outfit'] flex items-center gap-2 text-white">
                            <CheckCircle className="w-5 h-5 text-emerald-400" />
                            Resultado — Fórmula de Fisher
                        </h3>
                        <button
                            onClick={exportPDF}
                            className="btn-gold flex items-center gap-2 text-sm py-2.5 px-5 no-print"
                        >
                            <Download className="w-4 h-4" />
                            Exportar PDF
                        </button>
                    </div>

                    {/* Visual comparison */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-blue-500/10 rounded-xl p-5 border border-blue-500/10 text-center print:bg-blue-50 print:border-blue-200">
                            <p className="text-xs text-blue-400/70 print:text-blue-600 mb-2">Taxa Nominal</p>
                            <p className="text-3xl font-bold font-['Outfit'] text-blue-400 print:text-blue-700">{result.nominalRate.toFixed(2)}%</p>
                            <p className="text-xs text-white/40 print:text-gray-500 mt-1">ao ano</p>
                        </div>
                        <div className="bg-red-500/10 rounded-xl p-5 border border-red-500/10 text-center print:bg-red-50 print:border-red-200">
                            <p className="text-xs text-red-400/70 print:text-red-600 mb-2">Inflação (IPCA)</p>
                            <p className="text-3xl font-bold font-['Outfit'] text-red-400 print:text-red-700">{result.inflationRate.toFixed(2)}%</p>
                            <p className="text-xs text-white/40 print:text-gray-500 mt-1">ao ano</p>
                        </div>
                        <div className={`rounded-xl p-5 border text-center ${result.isPositive
                            ? 'bg-emerald-500/10 border-emerald-500/10 print:bg-emerald-50 print:border-emerald-200'
                            : 'bg-red-500/10 border-red-500/10 print:bg-red-50 print:border-red-200'
                            }`}>
                            <p className={`text-xs mb-2 ${result.isPositive ? 'text-emerald-400/70 print:text-emerald-600' : 'text-red-400/70 print:text-red-600'}`}>
                                Taxa Real
                            </p>
                            <p className={`text-3xl font-bold font-['Outfit'] ${result.isPositive ? 'text-emerald-400 print:text-emerald-700' : 'text-red-400 print:text-red-700'}`}>
                                {result.realRate > 0 ? '+' : ''}{result.realRate.toFixed(2)}%
                            </p>
                            <p className="text-xs text-white/40 print:text-gray-500 mt-1">ao ano</p>
                        </div>
                    </div>

                    {/* Formula explanation */}
                    <div className="bg-white/5 rounded-xl p-4 border border-white/5 print:bg-gray-100 print:text-black">
                        <p className="text-xs text-white/40 print:text-gray-500 mb-2 font-medium">Fórmula de Fisher:</p>
                        <p className="text-sm text-white/70 print:text-gray-800 font-mono">
                            Taxa Real = [(1 + {(result.nominalRate / 100).toFixed(4)}) / (1 + {(result.inflationRate / 100).toFixed(4)})] - 1
                        </p>
                        <p className="text-sm text-amber-400 print:text-amber-700 font-mono mt-1">
                            Taxa Real = {result.realRate.toFixed(2)}% ao ano
                        </p>
                    </div>

                    {/* Interpretation */}
                    <div className={`rounded-xl p-4 border ${result.isPositive ? 'bg-emerald-500/5 border-emerald-500/10 print:bg-emerald-50 print:border-emerald-200' : 'bg-red-500/5 border-red-500/10 print:bg-red-50 print:border-red-200'}`}>
                        <p className={`text-sm ${result.isPositive ? 'text-white/80 print:text-emerald-800' : 'text-white/80 print:text-red-800'}`}>
                            {result.isPositive ? (
                                <>✅ <strong>Ganho real positivo!</strong> Seu investimento está crescendo acima da inflação. Para cada R$ 1.000 investidos, você ganha <strong>{formatCurrencySimple(1000 * result.realRate / 100)}</strong> em poder de compra real por ano.</>
                            ) : (
                                <>⚠️ <strong>Ganho real negativo!</strong> A inflação está corroendo o valor do seu investimento. Considere buscar investimentos com taxas acima da inflação.</>
                            )}
                        </p>
                    </div>

                    {/* Print Signature Footer (Only visible when printing) */}
                    <div className="hidden print:block mt-8 pt-4 border-t border-gray-200">
                        <div className="text-center text-sm text-gray-500">
                            <p className="font-semibold text-gray-800">Matheus Torrente</p>
                            <p>Economista e Educador Financeiro</p>
                            <p>CORECON RO/AC - Registro nº 782</p>
                        </div>
                    </div>
                </motion.div>
            )}
        </div>
    )
}

function formatCurrencySimple(value) {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}
