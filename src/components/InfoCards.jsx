import { motion } from 'framer-motion'
import { DollarSign, TrendingUp, Target } from 'lucide-react'

const cards = [
    {
        icon: DollarSign,
        title: 'Juros Compostos',
        color: '#D4A853',
        bgClass: 'bg-amber-500/5 border-amber-500/10',
        description: 'Os juros compostos são calculados sobre o valor inicial mais os juros acumulados dos períodos anteriores. É o principal mecanismo de crescimento patrimonial a longo prazo.',
    },
    {
        icon: TrendingUp,
        title: 'Inflação',
        color: '#3B82F6',
        bgClass: 'bg-blue-500/5 border-blue-500/10',
        description: 'A inflação reduz o poder de compra do dinheiro ao longo do tempo. É importante considerá-la em investimentos para garantir ganhos reais.',
    },
    {
        icon: Target,
        title: 'Juros Reais',
        color: '#22C55E',
        bgClass: 'bg-emerald-500/5 border-emerald-500/10',
        description: 'Os juros reais mostram o ganho efetivo após descontar a inflação do período. Na fórmula de Fisher: Taxa Real ≈ Taxa Nominal − Inflação.',
    },
]

export default function InfoCards() {
    return (
        <div className="glass-card p-6 md:p-8 mt-8">
            <h3 className="text-base font-semibold font-['Outfit'] mb-5 text-white/80">
                Informações Importantes
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
                {cards.map((card, i) => {
                    const Icon = card.icon
                    return (
                        <motion.div
                            key={i}
                            className={`glass-card-hover rounded-xl p-10 lg:p-12 border ${card.bgClass} flex flex-col`}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + i * 0.1 }}
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <div className="p-2 rounded-lg bg-white/5">
                                    <Icon className="w-6 h-6" style={{ color: card.color }} />
                                </div>
                                <h4 className="text-lg font-bold font-['Outfit']" style={{ color: card.color }}>{card.title}</h4>
                            </div>
                            <p className="text-sm text-white/70 leading-relaxed font-light flex-1">
                                {card.description}
                            </p>
                        </motion.div>
                    )
                })}
            </div>
        </div>
    )
}
