import { AlertCircle, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function ScarcityAlert() {
  const [timeLeft, setTimeLeft] = useState({
    minutes: 5,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds === 0) {
          if (prev.minutes === 0) {
            return { minutes: 4, seconds: 59 };
          }
          return { minutes: prev.minutes - 1, seconds: 59 };
        }
        return { ...prev, seconds: prev.seconds - 1 };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="py-4 px-4 bg-gradient-to-r from-red-600 via-orange-600 to-red-600 animate-pulse-slow">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-white animate-bounce" />
            <span className="text-white font-bold text-lg md:text-xl">
              ATENÇÃO: Apenas <span className="text-yellow-300 text-2xl">12 Acessos Restantes</span> com Bônus de Saldo Grátis!
            </span>
          </div>

          <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-lg">
            <Clock className="w-5 h-5 text-yellow-300" />
            <span className="text-white font-mono font-bold text-lg">
              {String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}
            </span>
          </div>
        </div>

        <p className="text-center text-yellow-100 text-sm mt-2 font-semibold">
          Garanta o Seu Antes que Acabe!
        </p>
      </div>
    </div>
  );
}
