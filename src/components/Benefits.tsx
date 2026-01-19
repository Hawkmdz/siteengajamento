import { Crown, Zap, Shield, Rocket } from 'lucide-react';

const benefits = [
  {
    icon: Crown,
    title: 'Controle Total',
    description: 'Você solicita o que precisa, quando precisa, sem depender de vendedores ou intermediários.',
    gradient: 'from-cyan-500 to-blue-500'
  },
  {
    icon: Zap,
    title: 'Preço de Custo',
    description: 'Elimine a margem de lucro de terceiros. Pague apenas pelo serviço, sem taxas escondidas.',
    gradient: 'from-emerald-500 to-green-500'
  },
  {
    icon: Rocket,
    title: 'Entrega Instantânea',
    description: 'Serviços 24/7, totalmente automatizados e com resultados rápidos. Sem espera, sem enrolação.',
    gradient: 'from-cyan-400 to-teal-500'
  },
  {
    icon: Shield,
    title: 'Exclusividade',
    description: 'Acesso à ferramenta profissional que antes era restrita apenas a grandes players do mercado.',
    gradient: 'from-blue-500 to-cyan-500'
  }
];

export default function Benefits() {
  return (
    <section className="py-20 px-4 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Por Que Ter Um Painel Assim?
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Transforme sua estratégia de redes sociais com controle total e resultados profissionais
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-emerald-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center mb-4 shadow-lg`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
