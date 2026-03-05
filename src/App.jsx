import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import CompoundInterest from './components/CompoundInterest'
import InflationCalculator from './components/InflationCalculator'
import RealInterest from './components/RealInterest'
import RiskProfile from './components/RiskProfile'
import InfoCards from './components/InfoCards'
import Footer from './components/Footer'

const tabs = [
    { id: 'juros', label: 'Juros Compostos', icon: '💰', desc: 'Projete o crescimento do seu capital a longo prazo investindo com constância.' },
    { id: 'inflacao', label: 'Inflação', icon: '📈', desc: 'Entenda a perda do poder de compra do dinheiro ao longo do tempo.' },
    { id: 'reais', label: 'Juros Reais', icon: '🎯', desc: 'Descubra o verdadeiro rendimento cruzando a taxa com a inflação.' },
    { id: 'carteira', label: 'Carteira Sugerida', icon: '📊', desc: 'Receba uma recomendação de alocação de ativos por perfil.' },
]

function App() {
    const [activeTab, setActiveTab] = useState(null)
    const [calculationResults, setCalculationResults] = useState(null)
    const [portfolioData, setPortfolioData] = useState(null)

    const handleCalculationResult = (type, data) => {
        setCalculationResults(prev => ({ ...prev, [type]: data }))
    }

    const renderTabContent = () => {
        switch (activeTab) {
            case 'juros':
                return <CompoundInterest onResult={(data) => handleCalculationResult('juros', data)} />
            case 'inflacao':
                return <InflationCalculator onResult={(data) => handleCalculationResult('inflacao', data)} />
            case 'reais':
                return <RealInterest onResult={(data) => handleCalculationResult('reais', data)} />
            case 'carteira':
                return <RiskProfile onPortfolioChange={setPortfolioData} calculationResults={calculationResults} />
            default:
                return null
        }
    }

    return (
        <div className="min-h-screen flex flex-col items-center relative w-full overflow-x-hidden">
            <Header />

            <main className="flex-1 w-full max-w-6xl mx-auto flex flex-col px-4 py-6 sm:px-6 sm:py-8 md:px-8 md:py-10 lg:px-10 lg:py-12">
                <AnimatePresence mode="wait">
                    {!activeTab ? (
                        <motion.div
                            key="home"
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.4 }}
                            className="flex flex-col items-center justify-center w-full my-auto space-y-12"
                        >
                            <div className="text-center max-w-2xl mx-auto space-y-6">
                                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-['Outfit'] gold-shimmer leading-tight tracking-tight">
                                    Domine seus Investimentos
                                </h2>
                                <p className="text-base sm:text-lg text-white/70 leading-relaxed font-light">
                                    A Calculadora Torrente é a sua ferramenta definitiva para projetar rendimentos, entender o impacto financeiro da inflação e descobrir a alocação ideal para o seu perfil. <br className="hidden sm:block" /> Escolha uma ferramenta abaixo para começar.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6 w-full">
                                {tabs.map(tab => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className="btn-gold p-6 lg:p-8 rounded-2xl text-left flex flex-col gap-4 group cursor-pointer transition-all duration-300 relative overflow-hidden"
                                        style={{ background: 'linear-gradient(135deg, rgba(212, 168, 83, 0.1) 0%, rgba(212, 168, 83, 0.05) 100%)', border: '1px solid rgba(212, 168, 83, 0.3)', color: '#fff' }}
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#D4A853]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                                        <div className="w-12 h-12 rounded-xl bg-[#D4A853]/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(212,168,83,0.2)] relative z-10">
                                            {tab.icon}
                                        </div>
                                        <div className="relative z-10">
                                            <h3 className="text-lg lg:text-xl font-semibold font-['Outfit'] text-amber-400 mb-2">{tab.label}</h3>
                                            <p className="text-sm text-white/70 leading-relaxed">{tab.desc}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="calculator"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className="w-full"
                        >
                            <button
                                onClick={() => setActiveTab(null)}
                                className="mb-8 flex flex-wrap items-center gap-2 text-sm text-white/50 hover:text-white transition-colors cursor-pointer group no-print"
                            >
                                <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                </svg>
                                Voltar ao Menu Inicial
                            </button>

                            {renderTabContent()}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Always show InfoCards at the bottom for premium context */}
                <div className="w-full pt-8 mt-6 border-t border-white/5 no-print">
                    <InfoCards />
                </div>
            </main>

            <Footer />
        </div>
    )
}

export default App
