import { TrendingDown, DollarSign } from 'lucide-react';

const comparisonData = [
  {
    service: '1.000 Seguidores',
    marketPrice: 'R$ 40,00',
    panelPrice: 'A Partir de R$ 4,50',
    savings: '88%'
  },
  {
    service: '1.000 Curtidas',
    marketPrice: 'R$ 15,00',
    panelPrice: 'A Partir de R$ 0,80',
    savings: '95%'
  },
  {
    service: '1.000 Visualizações',
    marketPrice: 'R$ 10,00',
    panelPrice: 'A Partir de R$ 0,50',
    savings: '95%'
  }
];

export default function PriceComparison() {
  return (
    <section className="py-16 md:py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-10 md:mb-12">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-4 md:px-6 py-2 mb-4">
            <TrendingDown className="w-5 h-5 text-emerald-400" />
            <span className="text-emerald-400 font-semibold text-xs md:text-sm">ECONOMIA COMPROVADA</span>
          </div>

          <h2 className="text-2xl md:text-5xl font-bold mb-3 md:mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              O Lucro Está na Diferença:
            </span>
            <br />
            <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Veja a Economia Real
            </span>
          </h2>

          <p className="text-gray-400 text-sm md:text-lg max-w-2xl mx-auto">
            Pare de enriquecer intermediários. Acesse a mesma fonte que os grandes players usam.
          </p>
        </div>

        <div className="hidden md:block overflow-x-auto">
          <div className="inline-block min-w-full align-middle">
            <div className="overflow-hidden rounded-2xl border-2 border-cyan-500/30 bg-gray-800/50 backdrop-blur-sm">
              <table className="min-w-full divide-y divide-gray-700">
                <thead className="bg-gradient-to-r from-gray-900 to-gray-800">
                  <tr>
                    <th className="px-6 py-5 text-left text-sm font-bold text-white uppercase tracking-wider">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-cyan-400" />
                        Serviço
                      </div>
                    </th>
                    <th className="px-6 py-5 text-center text-sm font-bold text-red-400 uppercase tracking-wider">
                      Preço Médio de Vendedores
                    </th>
                    <th className="px-6 py-5 text-center text-sm font-bold text-emerald-400 uppercase tracking-wider">
                      <div className="flex items-center justify-center gap-2">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </span>
                        Preço no Seu Painel
                      </div>
                    </th>
                    <th className="px-6 py-5 text-center text-sm font-bold text-yellow-400 uppercase tracking-wider">
                      Economia
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {comparisonData.map((row, index) => (
                    <tr
                      key={index}
                      className="hover:bg-cyan-500/5 transition-colors duration-200"
                    >
                      <td className="px-6 py-5 whitespace-nowrap">
                        <span className="text-white font-semibold text-lg">{row.service}</span>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-center">
                        <span className="text-red-400 font-bold text-lg line-through decoration-2">{row.marketPrice}</span>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-center">
                        <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 rounded-lg px-4 py-2">
                          <span className="text-emerald-400 font-bold text-xl">{row.panelPrice}</span>
                        </div>
                      </td>
                      <td className="px-6 py-5 whitespace-nowrap text-center">
                        <span className="inline-flex items-center bg-yellow-500/20 border border-yellow-500/30 rounded-full px-3 py-1 text-yellow-400 font-bold">
                          -{row.savings}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="md:hidden space-y-4">
          {comparisonData.map((row, index) => (
            <div key={index} className="bg-gray-800/50 backdrop-blur-sm border-2 border-cyan-500/30 rounded-xl p-4">
              <div className="mb-3">
                <div className="flex items-center gap-2 mb-2">
                  <DollarSign className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-white font-bold text-base">{row.service}</h3>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-wide mb-1">Preço Médio</p>
                  <p className="text-red-400 font-bold text-sm line-through">{row.marketPrice}</p>
                </div>

                <div className="bg-emerald-500/20 border border-emerald-500/30 rounded-lg p-3">
                  <p className="text-gray-300 text-xs uppercase tracking-wide mb-1">No Seu Painel</p>
                  <p className="text-emerald-400 font-bold text-lg">{row.panelPrice}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-gray-700">
                  <span className="text-gray-400 text-xs font-semibold">Economia</span>
                  <span className="bg-yellow-500/20 border border-yellow-500/30 rounded-full px-3 py-1 text-yellow-400 font-bold text-sm">
                    -{row.savings}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <div className="inline-block bg-gradient-to-r from-gray-800 to-gray-900 border border-cyan-500/30 rounded-2xl p-4 md:p-6 max-w-3xl">
            <p className="text-white text-base md:text-lg font-semibold mb-2">
              Não pague mais caro. Tenha o controle e o preço de custo que só os influenciadores conhecem.
            </p>
            <p className="text-cyan-400 text-xs md:text-sm">
              Com o acesso ao painel, você elimina a margem de lucro de intermediários e paga apenas pelo serviço real.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
