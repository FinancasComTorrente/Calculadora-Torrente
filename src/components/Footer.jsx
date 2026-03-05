export default function Footer() {
    return (
        <footer className="w-full border-t border-white/5 mt-auto flex justify-center">
            <div className="w-full max-w-6xl px-4 py-8 sm:px-6 md:px-8 lg:px-12 text-center space-y-3">
                <p className="text-sm text-white/40">
                    Dados atuais: <span className="text-amber-400/60">Selic 15,00%</span> | <span className="text-blue-400/60">IPCA 4,44%</span> (últimos 12 meses)
                </p>
                <p className="text-xs text-white/30">
                    Fontes: Banco Central do Brasil (BCB) e Instituto Brasileiro de Geografia e Estatística (IBGE)
                </p>
                <p className="text-xs text-white/20 mt-2">
                    Todos direitos reservados Matheus Torrente © {new Date().getFullYear()}
                </p>
            </div>
        </footer>
    )
}
