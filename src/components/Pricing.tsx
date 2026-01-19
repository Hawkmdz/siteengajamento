import { Check, Sparkles, Crown, Rocket } from 'lucide-react';

const plans = [
  {
    name: 'Acesso Básico',
    subtitle: 'Comece a Testar',
    price: '10,00',
    icon: Rocket,
    features: [
      'Acesso completo ao painel',
      'Todos os serviços disponíveis',
      'Entrega instantânea 24/7',
      'Suporte por ticket'
    ],
    highlighted: false,
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    name: 'Acesso Profissional',
    subtitle: 'O Mais Vendido',
    price: '20,00',
    icon: Crown,
    features: [
      'Acesso completo ao painel',
      'Todos os serviços disponíveis',
      'Entrega instantânea 24/7',
      'Suporte prioritário',
      'Descontos exclusivos',
      'Atualizações gratuitas'
    ],
    highlighted: true,
    gradient: 'from-cyan-500 to-emerald-500',
    badge: 'MAIS POPULAR'
  },
  {
    name: 'Acesso Ilimitado',
    subtitle: 'Máximo Poder',
    price: '50,00',
    icon: Sparkles,
    features: [
      'Acesso completo ao painel',
      'Todos os serviços disponíveis',
      'Entrega instantânea 24/7',
      'Suporte VIP prioritário',
      'Descontos de até 30%',
      'Atualizações gratuitas',
      'Acesso antecipado a novidades'
    ],
    highlighted: false,
    gradient: 'from-emerald-500 to-teal-500'
  }
];

export default function Pricing() {
  return (
    <section className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Escolha Seu Plano de Acesso
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Garantia de 7 dias ou seu dinheiro de volta. Comece hoje com seu bônus!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <div
                key={index}
                className={`relative rounded-2xl p-8 transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-cyan-500 shadow-2xl shadow-cyan-500/20 scale-105'
                    : 'bg-gray-800/50 border border-gray-700/50 hover:border-cyan-500/30'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-cyan-500 to-emerald-500 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                      {plan.badge}
                    </span>
                  </div>
                )}

                <div className="text-center mb-8">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-1">{plan.name}</h3>
                  <p className="text-cyan-400 text-sm">{plan.subtitle}</p>

                  <div className="mt-6 mb-4">
                    <span className="text-5xl font-bold text-white">R$ {plan.price}</span>
                    <span className="text-gray-400 text-sm ml-2">pagamento único</span>
                  </div>

                  <div className={`inline-block px-4 py-2 rounded-lg bg-gradient-to-r ${plan.gradient} bg-opacity-10`}>
                    <span className="text-cyan-300 font-semibold text-sm">
                      Convertido em crédito para usar
                    </span>
                  </div>
                </div>

                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-4 rounded-xl font-bold transition-all duration-300 ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-cyan-500 to-emerald-500 text-white shadow-lg hover:shadow-cyan-500/50 hover:scale-105'
                      : 'bg-gray-700 text-white hover:bg-gray-600'
                  }`}
                >
                  Garantir Acesso
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-400 text-sm">
            Pagamento único. Sem mensalidades. Acesso vitalício ao painel.
          </p>
        </div>
      </div>
    </section>
  );
}
