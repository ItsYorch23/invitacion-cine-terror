import React, { useState, useEffect, useRef } from 'react';
import { Ghost, Skull, Lock, Eye, Heart, Film, Moon, Volume2, VolumeX } from 'lucide-react';

const HorrorEscapeGame = () => {
  const [stage, setStage] = useState(0);
  const [input, setInput] = useState('');
  const [shake, setShake] = useState(false);
  const [hint, setHint] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const romanticMusicRef = useRef<HTMLAudioElement | null>(null);

  const stages = [
    {
      title: "La Habitación Oscura",
      description: "Has despertado en una habitación oscura. Una voz susurra: 'Para salir, debes descifrar el código...'",
      question: "¿Cuántas letras tiene la palabra que representa nuestro sentimiento más fuerte?",
      answer: "4",
      hint: "Piensa en lo que sientes por mí... 💕",
      icon: Ghost
    },
    {
      title: "El Espejo Maldito",
      description: "Frente a ti aparece un espejo antiguo. Las letras flotan formando una palabra invertida: 'ROMA'",
      question: "¿Qué palabra ves realmente en el espejo?",
      answer: "amor",
      hint: "Lee al revés... como en un espejo 🪞",
      icon: Eye
    },
    {
      title: "La Caja de los Susurros",
      description: "Una caja cerrada tiene un candado con letras. Escuchas: 'Somos dos letras que se unen como ustedes dos...'",
      question: "¿Qué dos letras representan nuestras iniciales juntas?",
      answer: "jt",
      hint: "Nuestras iniciales unidas, sin espacio ni símbolos",
      icon: Lock
    },
    {
      title: "El Portal del Cine",
      description: "Una puerta se abre mostrando sillas de cine. Una pregunta final aparece en la pantalla...",
      question: "¿Qué tipo de películas vamos a ver esta noche?",
      answer: "terror",
      hint: "Como este juego... 🎬👻",
      icon: Film
    }
  ];

  const initAudio = () => {
    if (!audioContextRef.current) {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      audioContextRef.current = new AudioContext();
    }
    setAudioEnabled(true);
    startBackgroundMusic();
  };

  const startBackgroundMusic = () => {
    if (!audioContextRef.current) return;
    
    const ctx = audioContextRef.current;
    const gainNode = ctx.createGain();
    gainNode.gain.value = 0.1;
    gainNode.connect(ctx.destination);
    gainNodeRef.current = gainNode;

    const playDrone = () => {
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.value = 55;
      oscGain.gain.value = 0;
      
      osc.connect(oscGain);
      oscGain.connect(gainNode);
      
      oscGain.gain.linearRampToValueAtTime(0.05, ctx.currentTime + 0.5);
      oscGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 4);
      
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 4);
      
      setTimeout(playDrone, 4000);
    };

    playDrone();
  };

  useEffect(() => {
    if (shake) {
      const timer = setTimeout(() => setShake(false), 500);
      return () => clearTimeout(timer);
    }
  }, [shake]);

  const handleCheck = () => {
    const currentStage = stages[stage];
    
    if (input.toLowerCase().trim() === currentStage.answer.toLowerCase()) {
      setInput('');
      setHint('');
      setAttempts(0);
      
      setTimeout(() => {
        if (stage < stages.length - 1) {
          setStage(stage + 1);
        } else {
          setStage(stage + 1);
        }
      }, 500);
    } else {
      setShake(true);
      setAttempts(attempts + 1);
      
      if (attempts >= 2) {
        setHint(currentStage.hint);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCheck();
    }
  };

  const toggleAudio = () => {
    if (!audioEnabled) {
      initAudio();
    } else {
      if (gainNodeRef.current) {
        gainNodeRef.current.gain.value = 0;
      }
      setAudioEnabled(false);
    }
  };

  useEffect(() => {
    if (stage >= stages.length) {
      // Detener música de terror
      if (gainNodeRef.current) {
        gainNodeRef.current.gain.value = 0;
      }
      
      // Reproducir Chica Perfecta
      if (!romanticMusicRef.current) {
        const audio = new Audio('/ChicaPerfecta.mp3');
        audio.loop = true;
        audio.volume = 0.6;
        audio.play().catch(err => console.log('Click para reproducir:', err));
        romanticMusicRef.current = audio;
      }

      return () => {
        if (romanticMusicRef.current) {
          romanticMusicRef.current.pause();
          romanticMusicRef.current.currentTime = 0;
        }
      };
    }
  }, [stage]);

  if (stage >= stages.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-100 via-pink-50 to-purple-100 flex items-center justify-center p-4 relative overflow-hidden">
        {romanticMusicRef.current && romanticMusicRef.current.paused && (
          <button
            onClick={() => romanticMusicRef.current?.play()}
            className="absolute top-4 right-4 z-50 bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full shadow-lg transition-all animate-pulse flex items-center gap-2"
          >
            <Volume2 className="w-5 h-5" />
            <span className="font-semibold">🎵 Reproducir "Chica Perfecta"</span>
          </button>
        )}
        
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-pink-300 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-300 rounded-full blur-3xl animate-float-delayed"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-rose-300 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="max-w-3xl w-full relative z-10 animate-fade-in">
          <div className="bg-white bg-opacity-90 backdrop-blur-lg rounded-3xl shadow-2xl overflow-hidden border border-pink-200">
            <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-purple-500 p-8 relative overflow-hidden">
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 left-0 w-full h-full" style={{
                  backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
                  backgroundSize: '50px 50px'
                }}></div>
              </div>
              
              <div className="relative z-10 text-center">
                <Heart className="w-20 h-20 mx-auto text-white mb-4 animate-heartbeat" />
                <h1 className="text-5xl font-bold text-white mb-2" style={{fontFamily: "'Playfair Display', serif"}}>
                  Para Mi Reina
                </h1>
                <div className="flex items-center justify-center gap-2 text-white text-lg">
                  <span className="opacity-90">👑</span>
                  <span className="opacity-90">J & T</span>
                  <span className="opacity-90">👑</span>
                </div>
              </div>
            </div>

            <div className="p-10">
              <div className="space-y-6 text-gray-700 text-lg leading-relaxed" style={{fontFamily: "'Georgia', serif"}}>
                <div className="relative">
                  <div className="absolute -left-4 top-0 text-6xl text-pink-300 opacity-50">"</div>
                  <p className="relative z-10 pl-4">
                    Hoy te escribo esta carta con el corazón mi reina, para invitarte a una noche de cine juntos. Sé que hemos tenido muchos altibajos, porque ambos no hemos estado al 100, pero hoy quiero que recuerdes lo mucho que te amo y quiero que también te sientas feliz y estés fuera de las obligaciones.
                  </p>
                </div>

                <div className="bg-gradient-to-r from-pink-50 to-purple-50 p-6 rounded-2xl border-l-4 border-pink-400 shadow-sm">
                  <p className="text-2xl font-semibold text-center bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    Nos vemos esta noche en nuestra cita J&T
                  </p>
                </div>

                <div className="text-center py-4">
                  <p className="text-3xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent mb-2">
                    Te amo mi amor
                  </p>
                  <div className="flex justify-center gap-2 text-2xl">
                    <span className="animate-bounce">🩶</span>
                    <span className="animate-bounce" style={{animationDelay: '0.1s'}}>💕</span>
                    <span className="animate-bounce" style={{animationDelay: '0.2s'}}>✨</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-pink-200">
                <div className="flex items-center justify-center gap-4 text-purple-600">
                  <Film className="w-10 h-10 animate-bounce" />
                  <span className="text-xl font-semibold">¡Nos vemos en el cine!</span>
                  <span className="text-2xl animate-bounce" style={{animationDelay: '0.15s'}}>🍿</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-pink-100 to-purple-100 px-10 py-6 flex items-center justify-center gap-8">
              <div className="text-center">
                <Moon className="w-6 h-6 mx-auto text-purple-500 mb-1" />
                <p className="text-sm text-gray-600">Esta noche</p>
              </div>
              <div className="text-center">
                <Heart className="w-6 h-6 mx-auto text-pink-500 mb-1" />
                <p className="text-sm text-gray-600">Con amor</p>
              </div>
              <div className="text-center">
                <Film className="w-6 h-6 mx-auto text-rose-500 mb-1" />
                <p className="text-sm text-gray-600">Cine de terror</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const CurrentIcon = stages[stage].icon;

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-red-950 to-black flex items-center justify-center p-4 relative overflow-hidden">
      <button
        onClick={toggleAudio}
        className="absolute top-4 right-4 z-50 bg-red-900 hover:bg-red-800 text-white p-3 rounded-full shadow-lg transition-all"
        title={audioEnabled ? "Silenciar" : "Activar Sonido"}
      >
        {audioEnabled ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
      </button>

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-red-900/20 to-black/20"></div>
      </div>

      <div className={`max-w-md w-full bg-gray-900 bg-opacity-95 rounded-lg shadow-2xl border-2 border-red-900 p-8 relative z-20 backdrop-blur-sm ${shake ? 'animate-shake' : ''}`}>
        <div className="absolute inset-0 rounded-lg shadow-glow animate-pulse-glow"></div>
        
        <div className="relative z-10">
          <div className="text-center mb-6">
            <CurrentIcon className="w-16 h-16 mx-auto text-red-600 animate-pulse-intense" />
            <div className="flex justify-center gap-2 mt-4">
              {stages.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-3 h-3 rounded-full transition-all ${
                    idx === stage ? 'bg-red-600 animate-pulse scale-125' : idx < stage ? 'bg-red-800' : 'bg-gray-700'
                  }`}
                />
              ))}
            </div>
          </div>

          <h2 className="text-2xl font-bold text-red-500 mb-4 text-center tracking-wide">
            {stages[stage].title}
          </h2>

          <p className="text-gray-300 mb-6 text-center leading-relaxed">
            {stages[stage].description}
          </p>

          <div className="bg-black bg-opacity-70 p-4 rounded-lg mb-6 border border-red-900">
            <p className="text-red-400 text-center font-semibold">
              {stages[stage].question}
            </p>
          </div>

          <div className="space-y-4">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Escribe tu respuesta..."
              className="w-full px-4 py-3 bg-gray-800 text-white border-2 border-red-900 rounded-lg focus:outline-none focus:border-red-600 transition-all"
              autoFocus
            />
            
            <button
              onClick={handleCheck}
              className="w-full bg-gradient-to-r from-red-700 to-red-900 hover:from-red-600 hover:to-red-800 text-white font-bold py-3 rounded-lg transition-all shadow-lg transform hover:scale-105"
            >
              Descifrar
            </button>
          </div>

          {hint && (
            <div className="mt-4 p-3 bg-yellow-900 bg-opacity-40 border border-yellow-700 rounded-lg animate-fade-in">
              <p className="text-yellow-400 text-sm text-center">
                💡 Pista: {hint}
              </p>
            </div>
          )}

          <div className="mt-6 text-center">
            <Skull className="w-6 h-6 mx-auto text-gray-600" />
            <p className="text-gray-500 text-xs mt-2">
              Etapa {stage + 1} de {stages.length}
            </p>
          </div>

          {!audioEnabled && (
            <div className="mt-4 text-center">
              <p className="text-yellow-500 text-xs animate-pulse">
                🔊 Haz clic en el icono superior para activar el audio
              </p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          25% { transform: translateX(-10px) rotate(-2deg); }
          50% { transform: translateX(10px) rotate(2deg); }
          75% { transform: translateX(-10px) rotate(-1deg); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        @keyframes float-delayed {
          0%, 100% { transform: translate(0, 0); }
          33% { transform: translate(30px, -30px); }
          66% { transform: translate(-20px, 20px); }
        }
        .animate-float-delayed {
          animation: float-delayed 20s ease-in-out infinite;
        }

        @keyframes pulse-intense {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }
        .animate-pulse-intense {
          animation: pulse-intense 1.5s ease-in-out infinite;
        }

        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(220, 38, 38, 0.3); }
          50% { box-shadow: 0 0 40px rgba(220, 38, 38, 0.6); }
        }
        .animate-pulse-glow {
          animation: pulse-glow 2s ease-in-out infinite;
        }

        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          10% { transform: scale(1.1); }
          20% { transform: scale(1); }
          30% { transform: scale(1.15); }
          40% { transform: scale(1); }
        }
        .animate-heartbeat {
          animation: heartbeat 2s ease-in-out infinite;
        }

        .shadow-glow {
          box-shadow: 0 0 20px rgba(220, 38, 38, 0.5);
        }
      `}</style>
    </div>
  );
};

export default HorrorEscapeGame;