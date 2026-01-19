import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Mariana Silva',
    role: 'Influencer de Moda',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'Esse painel mudou completamente minha estratégia. Antes eu gastava uma fortuna com agências. Agora tenho controle total e pago muito menos. Já conquistei mais de 50 mil seguidores!',
    rating: 5
  },
  {
    name: 'Ricardo Almeida',
    role: 'Empreendedor Digital',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'A entrega é realmente instantânea. Faço meus pedidos e em minutos já vejo os resultados. O bônus inicial me permitiu testar sem risco. Hoje não vivo sem esse painel!',
    rating: 5
  },
  {
    name: 'Camila Rodrigues',
    role: 'Agência de Marketing',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'Como agência, precisamos de preços competitivos e qualidade. Esse painel nos deu a vantagem que faltava. Aumentamos nossa margem e nossos clientes adoram os resultados.',
    rating: 5
  },
  {
    name: 'Lucas Mendes',
    role: 'Creator de Conteúdo',
    avatar: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=200',
    content: 'Testei o plano básico com o bônus de R$ 10 e fiquei impressionado. Agora uso o plano profissional e meus vídeos explodem em views. Vale cada centavo!',
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section className="py-20 px-4 bg-gray-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              O Que Nossos Clientes Dizem
            </span>
          </h2>
          <p className="text-gray-400 text-lg">
            Junte-se a milhares de profissionais que já transformaram suas redes sociais
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="relative bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-cyan-500/30 transition-all duration-300"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-cyan-500/20" />

              <div className="flex items-center gap-4 mb-6">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-cyan-500/30"
                />
                <div>
                  <h4 className="text-white font-bold text-lg">{testimonial.name}</h4>
                  <p className="text-cyan-400 text-sm">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed italic">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
