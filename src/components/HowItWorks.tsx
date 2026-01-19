import { ShoppingCart, Key, Gift, TrendingUp } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: ShoppingCart,
    title: 'Escolha Seu Plano',
    description: 'Selecione o plano que melhor se adequa às suas necessidades e complete o pagamento seguro.'
  },
  {
    number: '02',
    icon: Key,
    title: 'Receba Acesso Imediato',
    description: 'Em segundos, você receberá seu login e senha por email para acessar o painel completo.'
  },
  {
    number: '03',
    icon: Gift,
    title: 'Use Seu Bônus',
    description: 'Seu saldo bônus já estará disponível. Faça seu primeiro pedido e teste o poder da plataforma.'
  },
  {
    number: '04',
    icon: TrendingUp,
    title: 'Domine as Redes',
    description: 'Recarregue quando quiser, peça o que precisar e veja seu engajamento explodir!'
  }
];

export default function HowItWorks() {
  return (
    <section className="py-20 px-4 bg-gray-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Como Funciona?
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Em 4 passos simples você estará pronto para dominar suas redes sociais
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
                )}

                <div className="text-center">
                  <div className="relative inline-block mb-6">
                    <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shadow-xl shadow-cyan-500/30">
                      <Icon className="w-10 h-10 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gray-900 border-2 border-cyan-500 flex items-center justify-center">
                      <span className="text-cyan-400 font-bold text-sm">{step.number}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-bold rounded-xl shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105">
            Começar Agora
          </button>
        </div>
      </div>
    </section>
  );
}
