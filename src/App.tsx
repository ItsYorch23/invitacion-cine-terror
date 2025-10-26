import React, { useState, useEffect, useRef } from 'react';
import { Eye, Heart, Film, Moon, Volume2, VolumeX, Sparkles, Crown, Music } from 'lucide-react';

const HorrorEscapeGame = () => {
  const [stage, setStage] = useState(0);
  const [input, setInput] = useState('');
  const [shake, setShake] = useState(false);
  const [hint, setHint] = useState('');
  const [attempts, setAttempts] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const romanticMusicRef = useRef<HTMLAudioElement | null>(null);

  const stages = [
    {
      title: "El Susurro del Corazón",
      description: "Una luz tenue ilumina un pergamino antiguo. Las letras brillan con un resplandor plateado formando dos nombres destinados a encontrarse...",
      question: "¿Cuántas letras tiene el nombre de quien te invita a esta aventura?",
      answer: "5",
      hint: "El nombre de quien te ama... Jorge tiene 5 letras 💫",
      icon: Heart,
      color: "from-slate-900 via-purple-900 to-indigo-950",
      accent: "text-purple-400",
      textColor: "text-purple-100",
      borderColor: "border-purple-400"
    },
    {
      title: "El Calendario Encantado",
      description: "Un calendario mágico aparece flotando ante ti. Una fecha específica brilla con luz dorada, marcando el inicio de nuestra historia...",
      question: "¿Qué día de enero comenzó nuestra aventura juntos? (solo el número)",
      answer: "24",
      hint: "El día más especial de enero... cuando nos cuadramos 💕",
      icon: Sparkles,
      color: "from-indigo-950 via-pink-900 to-rose-950",
      accent: "text-pink-400",
      textColor: "text-pink-100",
      borderColor: "border-pink-400"
    },
    {
      title: "La Montaña de los Secretos",
      description: "Entre la niebla aparece un lugar mágico donde todo comenzó. Un glamping rodeado de naturaleza, donde una pregunta cambió todo...",
      question: "¿Cómo se llama el refugio donde inició nuestra historia de amor? (dos palabras)",
      answer: "la montaña",
      hint: "Refugio __ ________ ... donde te pedí que fueras mía 🏔️",
      icon: Moon,
      color: "from-emerald-950 via-teal-900 to-cyan-950",
      accent: "text-emerald-300",
      textColor: "text-emerald-100",
      borderColor: "border-emerald-400"
    },
    {
      title: "El Espejo del Alma",
      description: "Un espejo de cristal refleja tu imagen, pero susurra un nombre especial. Es el apodo más tierno que solo yo te digo...",
      question: "¿Cómo te llamo cariñosamente, mi amor?",
      answer: "mi mona",
      hint: "Mi _____ ... el apodo más dulce 🐒💕",
      icon: Eye,
      color: "from-rose-950 via-orange-900 to-amber-950",
      accent: "text-orange-300",
      textColor: "text-orange-100",
      borderColor: "border-orange-400"
    },
    {
      title: "El Ogro de Nuestros Recuerdos",
      description: "Una pantalla emerge de la oscuridad. Una película animada que siempre nos hace reír juntos. Un ogro verde que encontró su verdadero amor...",
      question: "¿Cuál es tu película animada favorita que vimos juntos?",
      answer: "shrek",
      hint: "Un ogro verde con una princesa... 🟢👑",
      icon: Film,
      color: "from-lime-950 via-green-900 to-emerald-950",
      accent: "text-lime-300",
      textColor: "text-lime-100",
      borderColor: "border-lime-400"
    },
    {
      title: "Las Notas del Corazón",
      description: "Una guitarra española aparece flotando. Las cuerdas comienzan a sonar melodías que nos acompañan. Un cantante que siempre ponemos...",
      question: "¿Quién es tu cantante favorito que escuchamos juntos?",
      answer: "melendi",
      hint: "Un cantante español que canta al amor... 🎸🎵",
      icon: Volume2,
      color: "from-blue-950 via-indigo-900 to-violet-950",
      accent: "text-blue-300",
      textColor: "text-blue-100",
      borderColor: "border-blue-400"
    },
    {
      title: "El Símbolo de Nuestro Amor",
      description: "En el aire brilla un emoji especial. No es rojo, no es rosa... es único, como lo nuestro. Representa la pureza de nuestro amor...",
      question: "¿Qué emoji de corazón representa nuestra relación? (escribe el color)",
      answer: "gris",
      hint: "Un corazón único y especial... 🩶",
      icon: Crown,
      color: "from-gray-900 via-slate-800 to-zinc-900",
      accent: "text-gray-300",
      textColor: "text-gray-100",
      borderColor: "border-gray-400"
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
      const filter = ctx.createBiquadFilter();
      
      osc.type = 'sine';
      osc.frequency.value = 55 + Math.random() * 20;
      filter.type = 'lowpass';
      filter.frequency.value = 200;
      filter.Q.value = 10;
      oscGain.gain.value = 0;
      
      osc.connect(filter);
      filter.connect(oscGain);
      oscGain.connect(gainNode);
      
      oscGain.gain.linearRampToValueAtTime(0.03, ctx.currentTime + 1);
      oscGain.gain.linearRampToValueAtTime(0, ctx.currentTime + 6);
      
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 6);
      
      setTimeout(playDrone, 6000);
    };

    playDrone();
  };

  useEffect(() => {
    if (shake) {
      const timer = setTimeout(() => setShake(false), 600);
      return () => clearTimeout(timer);
    }
  }, [shake]);

  const handleCheck = () => {
    const currentStage = stages[stage];
    
    if (input.toLowerCase().trim() === currentStage.answer.toLowerCase()) {
      setIsCorrect(true);
      setShowSuccess(true);
      setInput('');
      setHint('');
      setAttempts(0);
      
      setTimeout(() => {
        setShowSuccess(false);
        setIsCorrect(false);
        if (stage < stages.length - 1) {
          setStage(stage + 1);
        } else {
          setStage(stage + 1);
        }
      }, 2000);
    } else {
      setShake(true);
      setAttempts(attempts + 1);
      setIsCorrect(false);
      
      if (attempts >= 1) {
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
      if (gainNodeRef.current) {
        gainNodeRef.current.gain.value = 0;
      }
      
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
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-purple-50 flex items-center justify-center p-4 relative overflow-hidden">
        {romanticMusicRef.current && romanticMusicRef.current.paused && (
          <button
            onClick={() => romanticMusicRef.current?.play()}
            className="absolute top-6 right-6 z-50 bg-gradient-to-r from-rose-400 to-pink-400 hover:from-rose-500 hover:to-pink-500 text-white px-8 py-4 rounded-full shadow-lg transition-all animate-pulse hover:scale-105 active:scale-95 flex items-center gap-3"
          >
            <Volume2 className="w-6 h-6" />
            <span className="font-semibold text-base">🎵 Reproducir Música</span>
          </button>
        )}
        
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-64 h-64 bg-rose-200 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-pink-200 rounded-full blur-3xl animate-float-delayed"></div>
          <div className="absolute top-1/3 right-1/3 w-72 h-72 bg-purple-200 rounded-full blur-3xl animate-pulse"></div>
        </div>

        <div className="max-w-2xl w-full relative z-10 animate-fade-in">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border-2 border-pink-100">
            
            {/* Header romántico */}
            <div className="bg-gradient-to-br from-rose-100 via-pink-100 to-purple-100 p-10 relative overflow-hidden">
              <div className="absolute inset-0 opacity-40">
                <div className="absolute top-0 left-0 w-full h-full" style={{
                  backgroundImage: `radial-gradient(circle, rgba(255,182,193,0.3) 1px, transparent 1px)`,
                  backgroundSize: '30px 30px'
                }}></div>
              </div>
              
              <div className="relative z-10 text-center">
                <div className="inline-block relative mb-4">
                  <Heart className="w-16 h-16 mx-auto text-rose-400 animate-heartbeat drop-shadow-lg" />
                  <div className="absolute -top-2 -right-2">
                    <Sparkles className="w-6 h-6 text-pink-400 animate-pulse" />
                  </div>
                </div>
                <h1 className="text-4xl font-bold text-rose-600 mb-2" style={{fontFamily: "'Playfair Display', serif"}}>
                  Para Mi Reina
                </h1>
                <div className="flex items-center justify-center gap-2 text-pink-500">
                  <span className="text-2xl">👑</span>
                  <span className="font-semibold text-lg">J 🩶 T</span>
                  <span className="text-2xl">👑</span>
                </div>
              </div>
            </div>

            {/* Contenido de la carta */}
            <div className="p-8">
              <div className="space-y-6">
                
                {/* Imagen de la pareja */}
                <div className="flex justify-center mb-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-rose-200 rounded-2xl blur-xl opacity-50"></div>
                    <img 
                      src="/Tatiana.jpeg" 
                      alt="Jorge y Tatiana" 
                      className="relative w-64 h-64 object-cover rounded-2xl border-4 border-white shadow-xl"
                    />
                    <div className="absolute -top-3 -right-3 bg-white rounded-full p-2 shadow-lg">
                      <Heart className="w-6 h-6 text-rose-400 animate-heartbeat" />
                    </div>
                    <div className="absolute -bottom-3 -left-3 bg-white rounded-full p-2 shadow-lg">
                      <Sparkles className="w-6 h-6 text-pink-400 animate-pulse" />
                    </div>
                  </div>
                </div>

                {/* Mensaje principal */}
                <div className="bg-gradient-to-br from-rose-50 to-pink-50 p-6 rounded-2xl border border-pink-200">
                  <div className="flex items-start gap-3">
                    <span className="text-4xl">💌</span>
                    <div className="text-gray-700 text-base leading-relaxed flex-1 space-y-3" style={{fontFamily: "'Georgia', serif"}}>
                      <p>
                        Mi amor, esta carta te la escribo con el corazón pensando plenamente en vos. Quiero invitarte a una noche de cine juntos. Sé que no todo ha sido fácil. Hemos pasado por días bajos, por momentos donde ambos hemos estado cansados, confundidos, o incluso heridos.
                      </p>
                      <p>
                        Pero aun así, aquí estoy, porque a pesar de todo, mi amor por vos sigue creciendo cada vez más y quiero que hoy dejemos las preocupaciones atrás, y recordemos lo bonito que es simplemente estar juntos disfrutando de una buena película de miedo jeje.
                      </p>
                      <p>
                        Quiero verte sonreír mi mona linda, quiero que te sientas tranquila, amada y si esta noche te lo puedo dar, estaré muy feliz porque siempre es lo que quiero mi amor, aunque sientas que no lo haga. Estos días estuve mal y quiero compensarlo aunque no esté en mi 100%.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Caja principal de la cita */}
                <div className="bg-white p-6 rounded-2xl shadow-md border-2 border-rose-200">
                  <div className="flex items-center justify-center gap-3 mb-4">
                  </div>
                  <p className="text-2xl font-bold text-center text-rose-600 leading-relaxed mb-2" style={{fontFamily: "'Playfair Display', serif"}}>
                    Nos vemos esta noche
                  </p>
                  <p className="text-center text-pink-500 text-lg font-semibold">
                    en nuestra cita especial
                  </p>
                  <div className="flex justify-center gap-2 mt-4 text-xl">
                    <span className="animate-bounce">🩶</span>
                    <span className="animate-bounce" style={{animationDelay: '0.1s'}}>💕</span>
                    <span className="animate-bounce" style={{animationDelay: '0.2s'}}>✨</span>
                  </div>
                </div>

                {/* Detalles del plan */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-rose-50 to-pink-50 p-4 rounded-xl text-center border border-pink-200">
                    <Film className="w-10 h-10 mx-auto text-rose-400 mb-2" />
                    <p className="text-sm font-semibold text-gray-700">Películas de</p>
                    <p className="text-base font-bold text-rose-600">Terror</p>
                  </div>
                  <div className="bg-gradient-to-br from-pink-50 to-purple-50 p-4 rounded-xl text-center border border-pink-200">
                    <span className="text-3xl block mb-1">🍿</span>
                    <p className="text-sm font-semibold text-gray-700">Muchos</p>
                    <p className="text-base font-bold text-pink-600">Snacks</p>
                  </div>
                </div>

                {/* Mensaje de amor */}
                <div className="text-center py-4">
                  <p className="text-3xl font-bold text-rose-500 mb-3" style={{fontFamily: "'Playfair Display', serif"}}>
                    Te amo mi amor
                  </p>
                  <p className="text-gray-600 text-sm italic">- Tu Choquito que te ama 🩶</p>
                </div>

                {/* Info adicional */}
                <div className="bg-gradient-to-r from-purple-50 via-pink-50 to-rose-50 p-4 rounded-xl">
                  <div className="flex items-center justify-center gap-6 flex-wrap text-sm">
                    <div className="flex items-center gap-2">
                      <Moon className="w-5 h-5 text-purple-400" />
                      <span className="text-gray-700 font-medium">Esta noche</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Music className="w-5 h-5 text-pink-400" />
                      <span className="text-gray-700 font-medium">Con Melendi</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Heart className="w-5 h-5 text-rose-400" />
                      <span className="text-gray-700 font-medium">Mucho amor</span>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  const currentStage = stages[stage];
  const CurrentIcon = currentStage.icon;

  return (
    <div className={`min-h-screen bg-gradient-to-b ${currentStage.color} flex items-center justify-center p-4 relative overflow-hidden`}>
      <button
        onClick={toggleAudio}
        className="absolute top-6 right-6 z-50 bg-gradient-to-br from-black/70 to-gray-900/70 hover:from-black/90 hover:to-gray-900/90 text-white p-4 rounded-2xl shadow-2xl transition-all backdrop-blur-md border-2 border-white/20 hover:scale-105 active:scale-95"
        title={audioEnabled ? "Silenciar" : "Activar Sonido"}
      >
        {audioEnabled ? (
          <Volume2 className="w-6 h-6 animate-pulse" />
        ) : (
          <VolumeX className="w-6 h-6" />
        )}
      </button>

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-black/30 to-black/50"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(236, 72, 153, 0.3) 0%, transparent 50%),
            radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.2) 0%, transparent 70%)
          `,
        }}></div>
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      {showSuccess && (
        <div className="absolute inset-0 flex items-center justify-center z-40 animate-fade-in backdrop-blur-sm">
          <div className="bg-gradient-to-br from-white via-green-50 to-emerald-50 backdrop-blur-xl rounded-3xl p-10 text-center shadow-2xl border-4 border-green-400 max-w-md mx-4">
            <div className="relative">
              <div className="absolute inset-0 bg-green-400 blur-3xl opacity-30 animate-pulse"></div>
              <Sparkles className="relative w-20 h-20 mx-auto text-green-500 mb-4 animate-bounce" strokeWidth={2} />
            </div>
            <h2 className="text-4xl font-bold text-green-600 mb-3" style={{fontFamily: "'Playfair Display', serif"}}>
              ¡Correcto! ✨
            </h2>
            <p className="text-gray-700 text-lg font-medium">Has descubierto el secreto...</p>
            <div className="flex justify-center gap-2 mt-4 text-2xl">
              <span className="animate-bounce">💚</span>
              <span className="animate-bounce" style={{animationDelay: '0.1s'}}>✨</span>
              <span className="animate-bounce" style={{animationDelay: '0.2s'}}>🎉</span>
            </div>
          </div>
        </div>
      )}

      <div className={`max-w-lg w-full bg-gradient-to-br from-gray-900/95 to-black/95 rounded-3xl shadow-2xl border-2 ${currentStage.borderColor} p-8 relative z-20 backdrop-blur-xl ${shake ? 'animate-shake' : ''} ${isCorrect ? 'animate-glow-correct' : ''}`}>
        <div className={`absolute inset-0 rounded-3xl opacity-30 ${currentStage.accent}`} style={{
          boxShadow: '0 0 60px currentColor',
          filter: 'blur(40px)'
        }}></div>
        
        <div className="relative z-10">
          <div className="text-center mb-8">
            <div className="relative inline-block">
              <div className={`absolute inset-0 ${currentStage.accent} blur-2xl opacity-50 animate-pulse`}></div>
              <CurrentIcon className={`relative w-24 h-24 ${currentStage.accent} animate-float drop-shadow-2xl`} strokeWidth={1.5} />
            </div>
            <div className="flex justify-center gap-2 mt-6">
              {stages.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    idx === stage 
                      ? `w-12 ${currentStage.accent.replace('text-', 'bg-')} shadow-lg` 
                      : idx < stage 
                        ? `w-8 ${currentStage.accent.replace('text-', 'bg-')} opacity-50` 
                        : 'w-2 bg-gray-700'
                  }`}
                />
              ))}
            </div>
          </div>

          <h2 className={`text-4xl font-bold ${currentStage.textColor} mb-4 text-center tracking-wide drop-shadow-lg`} style={{fontFamily: "'Playfair Display', serif"}}>
            {currentStage.title}
          </h2>

          <p className="text-gray-300 mb-8 text-center leading-relaxed text-base px-2">
            {currentStage.description}
          </p>

          <div className={`bg-gradient-to-br from-black/80 to-gray-900/80 p-6 rounded-2xl mb-8 border-2 ${currentStage.borderColor} shadow-2xl backdrop-blur-sm`}>
            <p className={`${currentStage.textColor} text-center font-semibold text-lg leading-relaxed`}>
              {currentStage.question}
            </p>
          </div>

          <div className="space-y-5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Escribe tu respuesta..."
              className={`w-full px-6 py-4 bg-black/50 text-white placeholder-gray-500 border-2 ${currentStage.borderColor} rounded-2xl focus:outline-none focus:ring-4 focus:ring-white/20 transition-all shadow-xl text-lg backdrop-blur-sm`}
              autoFocus
            />
            
            <button
              onClick={handleCheck}
              className={`w-full bg-gradient-to-r ${currentStage.accent.replace('text-', 'from-')} ${currentStage.accent.replace('text-', 'to-').replace('-300', '-500').replace('-400', '-600')} hover:shadow-2xl text-white font-bold py-4 rounded-2xl transition-all transform hover:scale-[1.02] active:scale-95 text-lg shadow-xl`}
            >
              <div className="flex items-center justify-center gap-3">
                <Sparkles className="w-5 h-5" />
                <span>Descifrar el Misterio</span>
                <Sparkles className="w-5 h-5" />
              </div>
            </button>
          </div>

          {hint && (
            <div className="mt-6 p-5 bg-gradient-to-r from-amber-900/40 to-yellow-900/40 border-2 border-yellow-500/50 rounded-2xl animate-fade-in backdrop-blur-md shadow-xl">
              <div className="flex items-start gap-3">
                <span className="text-2xl">💡</span>
                <p className="text-yellow-200 text-base font-medium flex-1 leading-relaxed">
                  {hint}
                </p>
              </div>
            </div>
          )}

          <div className="mt-8 pt-6 border-t border-gray-700/50 text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              <div className={`w-2 h-2 rounded-full ${currentStage.accent.replace('text-', 'bg-')} animate-pulse`}></div>
              <p className="text-gray-400 text-sm font-medium">
                Etapa {stage + 1} de {stages.length}
              </p>
              <div className={`w-2 h-2 rounded-full ${currentStage.accent.replace('text-', 'bg-')} animate-pulse`}></div>
            </div>
          </div>

          {!audioEnabled && (
            <div className="mt-4 text-center animate-pulse">
              <p className="text-yellow-400 text-xs font-medium flex items-center justify-center gap-2">
                <Volume2 className="w-4 h-4" />
                Activa el audio para una experiencia completa
              </p>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&display=swap');
        
        @keyframes shake {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          25% { transform: translateX(-10px) rotate(-2deg); }
          50% { transform: translateX(10px) rotate(2deg); }
          75% { transform: translateX(-8px) rotate(-1deg); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
        
        @keyframes fade-in {
          from { opacity: 0; transform: scale(0.95) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float-delayed {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          25% { transform: translate(30px, -30px) rotate(3deg); }
          50% { transform: translate(-20px, 20px) rotate(-2deg); }
          75% { transform: translate(15px, -15px) rotate(1deg); }
        }
        .animate-float-delayed {
          animation: float-delayed 20s ease-in-out infinite;
        }

        @keyframes heartbeat {
          0%, 100% { transform: scale(1); }
          10% { transform: scale(1.15); }
          20% { transform: scale(1); }
          30% { transform: scale(1.2); }
          40% { transform: scale(1); }
        }
        .animate-heartbeat {
          animation: heartbeat 2s ease-in-out infinite;
        }

        @keyframes glow-correct {
          0%, 100% { box-shadow: 0 0 30px rgba(34, 197, 94, 0.6), 0 0 60px rgba(34, 197, 94, 0.3); }
          50% { box-shadow: 0 0 50px rgba(34, 197, 94, 0.9), 0 0 100px rgba(34, 197, 94, 0.5); }
        }
        .animate-glow-correct {
          animation: glow-correct 0.8s ease-in-out 3;
        }
      `}</style>
    </div>
  );
};

export default HorrorEscapeGame;