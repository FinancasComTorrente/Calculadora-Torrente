import { motion } from 'framer-motion'
import { TrendingUp, Clock } from 'lucide-react'

export default function Header() {
    return (
        <header className="w-full border-b border-white/5 flex justify-center">
            <div className="w-full max-w-6xl px-4 py-4 sm:px-6 md:px-8 lg:px-12 flex flex-wrap items-center justify-between gap-4">
                {/* Logo + Title */}
                <div className="flex items-center gap-3">
                    <div>
                        <h1 className="text-xl md:text-2xl font-bold font-['Outfit'] tracking-tight">
                            <span className="gold-shimmer">Calculadora Torrente</span>
                        </h1>
                        <p className="text-xs text-white/50 font-light tracking-wider">
                            Juros e Inflação · Brasil
                        </p>
                    </div>
                </div>

                {/* Badges */}
                <div className="flex items-center gap-2">
                    <motion.div
                        className="badge-pulse flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card text-xs font-medium"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Selic: 15,00%</span>
                    </motion.div>
                    <motion.div
                        className="badge-pulse flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card text-xs font-medium"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                    >
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-amber-400">IPCA: 4,44%</span>
                    </motion.div>
                    <motion.div
                        className="badge-pulse flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card text-xs font-medium cursor-help"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.7 }}
                        title="Projeção Anual: Baseada na regra de 0,5% a.m. + TR. Com a Selic acima de 8,5% a.a., o rendimento anual projetado fica em torno de 8,35%, variando conforme a TR acumulada."
                    >
                        <TrendingUp className="w-3.5 h-3.5 text-blue-400" />
                        <span className="text-blue-400">Poupança: 8,35% a.a.</span>
                    </motion.div>
                </div>
            </div>
        </header>
    )
}
