import { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { TrendingDown, AlertTriangle, Download } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList
} from 'recharts'

export default function InflationCalculator({ onResult }) {
    const [currentValue, setCurrentValue] = useState('1000')
    const [inflationRate, setInflationRate] = useState('4,44')
    const [years, setYears] = useState('5')
    const [result, setResult] = useState(null)
    const reportRef = useRef(null)

    const parseNumber = (val) => parseFloat(val.replace(/\./g, '').replace(',', '.'))

    const calculate = () => {
        const v = parseNumber(currentValue)
        const r = parseNumber(inflationRate) / 100
        const t = parseInt(years)

        if (isNaN(v) || isNaN(r) || isNaN(t)) return

        const chartData = []
        for (let i = 0; i <= t; i++) {
            const adjustedValue = v / Math.pow(1 + r, i)
            const loss = v - adjustedValue
            chartData.push({
                ano: `Ano ${i}`,
                poderCompra: Math.round(adjustedValue * 100) / 100,
                perda: Math.round(loss * 100) / 100,
            })
        }

        const finalValue = v / Math.pow(1 + r, t)
        const totalLoss = v - finalValue
        const lossPercent = (totalLoss / v) * 100

        const data = {
            currentValue: v,
            inflationRate: parseNumber(inflationRate),
            years: t,
            finalValue,
            totalLoss,
            lossPercent,
            chartData,
        }
        setResult(data)
        onResult && onResult(data)
    }

    const exportPDF = () => {
        if (!reportRef.current) return
        window.print()
    }

    const CustomTooltip = ({ active, payload, label }) => {
        if (active && payload && payload.length) {
            return (
                <div className="glass-card p-3 text-xs">
                    <p className="font-semibold text-amber-400 mb-1">{label}</p>
                    <p className="text-white/80">Poder de compra: {formatCurrency(payload[0].value)}</p>
                </div>
            )
        }
        return null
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
                        <p className="text-gray-600 mt-1">Relatório de Impacto da Inflação</p>
                    </div>
                    <div className="text-right text-sm text-gray-500">
                        <p>Gerado em: {new Date().toLocaleDateString('pt-BR')}</p>
                    </div>
                </div>
            </div>

            <div className="glass-card p-6 sm:p-8 md:p-10 lg:p-12 no-print">
                <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                        <TrendingDown className="w-6 h-6 text-red-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold font-['Outfit'] text-white">Calculadora de Inflação</h2>
                        <p className="text-sm text-white/50">Veja como a inflação afeta o poder de compra do seu dinheiro</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-10">
                    <div>
                        <label className="block text-sm text-white/60 mb-3 font-medium">Valor Atual (R$)</label>
                        <input
                            type="text"
                            value={currentValue}
                            onChange={(e) => setCurrentValue(e.target.value)}
                            className="input-torrente"
                            placeholder="1.000"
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
                    <div>
                        <label className="block text-sm text-white/60 mb-3 font-medium">Período (anos)</label>
                        <input
                            type="text"
                            value={years}
                            onChange={(e) => setYears(e.target.value)}
                            className="input-torrente"
                            placeholder="5"
                        />
                    </div>
                </div>

                <button onClick={calculate} className="btn-gold w-full mt-10 text-base py-4 font-medium tracking-wide">
                    Calcular Impacto da Inflação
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
                            <AlertTriangle className="w-5 h-5 text-amber-400" />
                            Impacto da Inflação
                        </h3>
                        <button
                            onClick={exportPDF}
                            className="btn-gold flex items-center gap-2 text-sm py-2.5 px-5 no-print"
                        >
                            <Download className="w-4 h-4" />
                            Exportar PDF
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white/5 rounded-xl p-4 border border-white/5 print:bg-gray-100 print:text-black">
                            <p className="text-xs text-white/50 print:text-gray-500 mb-1">Valor Atual</p>
                            <p className="text-xl font-bold font-['Outfit'] text-white print:text-black">{formatCurrency(result.currentValue)}</p>
                        </div>
                        <div className="bg-red-500/10 rounded-xl p-4 border border-red-500/10 print:bg-red-50 print:border-red-200 print:text-red-900">
                            <p className="text-xs text-red-400/70 print:text-red-600 mb-1">Perda do Poder de Compra</p>
                            <p className="text-xl font-bold font-['Outfit'] text-red-400 print:text-red-700">-{formatCurrency(result.totalLoss)}</p>
                            <p className="text-xs text-red-400/60 print:text-red-500 mt-1">-{result.lossPercent.toFixed(1)}%</p>
                        </div>
                        <div className="bg-amber-500/10 rounded-xl p-4 border border-amber-500/10 print:bg-amber-50 print:border-amber-200 print:text-amber-900">
                            <p className="text-xs text-amber-400/70 print:text-amber-600 mb-1">Poder de Compra em {result.years} anos</p>
                            <p className="text-xl font-bold font-['Outfit'] text-amber-400 print:text-amber-700">{formatCurrency(result.finalValue)}</p>
                        </div>
                    </div>

                    {/* Chart */}
                    <div className="h-64 mt-4 print:h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={result.chartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" className="print:stroke-gray-200" />
                                <XAxis dataKey="ano" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} className="print:text-gray-600" />
                                <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `R$${v.toFixed(0)}`} className="print:text-gray-600" />
                                <Tooltip content={<CustomTooltip />} />
                                <Bar dataKey="poderCompra" fill="#D4A853" radius={[6, 6, 0, 0]} opacity={0.8} className="chart-area-fill">
                                    <LabelList
                                        dataKey="poderCompra"
                                        position="top"
                                        fill="#6B7280"
                                        fontSize={10}
                                        formatter={(v) => `R$ ${v.toFixed(0)}`}
                                        className="hidden print:block"
                                    />
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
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
