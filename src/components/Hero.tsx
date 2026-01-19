import { Sparkles, TrendingUp, Play } from 'lucide-react';
import { useState } from 'react';

export default function Hero() {
  const [isPlaying, setIsPlaying] = useState(false);

  // Configure o link do YouTube aqui - Cole qualquer formato de URL do YouTube
  const videoUrl = 'https://www.youtube.com/watch?v=dolp-EyMcrI&list=RDdolp-EyMcrI&start_radio=1';

  // Função para extrair o ID do vídeo do YouTube de diferentes formatos
  const getYouTubeVideoId = (url: string): string | null => {
    if (!url) return null;

    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
      /^([a-zA-Z0-9_-]{11})$/
    ];

    for (const pattern of patterns) {
      const match = url.match(pattern);
      if (match && match[1]) {
        return match[1];
      }
    }

    return null;
  };

  const videoId = getYouTubeVideoId(videoUrl);

  return (
    <section className="relative overflow-hidden pt-20 pb-32 px-4">
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-emerald-500/10"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Sparkles className="w-5 h-5 text-cyan-400" />
          <span className="text-cyan-400 font-semibold tracking-wide uppercase text-sm">
            Mais de 5.000 clientes já destrancaram o acesso
          </span>
          <Sparkles className="w-5 h-5 text-cyan-400" />
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-center mb-6 leading-tight">
          <span className="bg-gradient-to-r from-white via-cyan-100 to-emerald-100 bg-clip-text text-transparent">
            Destrave o Poder dos Influenciadores:
          </span>
          <br />
          <span className="bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Garanta Seu Acesso Exclusivo
          </span>
        </h1>

        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-2 border-cyan-500/30 bg-gradient-to-br from-cyan-500/5 to-emerald-500/5 p-1">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-emerald-500/20 blur-xl"></div>
            <div className="relative aspect-video bg-gray-900 rounded-xl overflow-hidden">
              {videoId && isPlaying ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
                  title="Vídeo de Apresentação"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center cursor-pointer group"
                  onClick={() => setIsPlaying(true)}
                >
                  {videoId ? (
                    <div className="relative w-full h-full">
                      <img
                        src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                        alt="Thumbnail do vídeo"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                        }}
                      />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-cyan-500/50 group-hover:scale-110 transition-transform">
                          <Play className="w-10 h-10 text-white ml-1" fill="currentColor" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center p-8">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-cyan-500/50">
                        <Play className="w-10 h-10 text-white ml-1" fill="currentColor" />
                      </div>
                      <p className="text-gray-400 text-sm">Configure o link do vídeo</p>
                      <p className="text-cyan-400 text-xs mt-1">Edite a variável videoUrl no código</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <p className="text-gray-300 text-lg md:text-xl text-center max-w-4xl mx-auto mb-10 leading-relaxed">
          Chega de intermediários. Obtenha acesso direto à plataforma que permite solicitar
          <span className="text-cyan-400 font-semibold"> seguidores, curtidas e visualizações</span> com
          preços de custo e entrega instantânea. Seu bônus de
          <span className="text-emerald-400 font-bold"> R$ 10,00 para começar</span> está esperando!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-bold rounded-xl shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105 w-full sm:w-auto">
            <span className="relative z-10 flex items-center justify-center gap-2">
              Quero Meu Acesso e Bônus Agora
              <TrendingUp className="w-5 h-5" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-8 text-sm text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span>Entrega Instantânea</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse"></div>
            <span>Suporte 24/7</span>
          </div>
        </div>
      </div>
    </section>
  );
}
