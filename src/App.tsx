import { useState, useEffect } from 'react';
import { Phone, Mic, MicOff } from 'lucide-react';
import { motion } from 'motion/react';

type Character = 'Maya' | 'Miles';
type AppState = 'selection' | 'connecting' | 'connected';

export default function App() {
  const [appState, setAppState] = useState<AppState>('selection');
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  // Timer for call duration
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (appState === 'connected') {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      setCallDuration(0);
    }
    return () => clearInterval(interval);
  }, [appState]);

  const handleCharacterSelect = (character: Character) => {
    setSelectedCharacter(character);
    setAppState('connecting');
    
    // Simulate connection delay
    setTimeout(() => {
      setAppState('connected');
    }, 1500);
  };

  const handleEndCall = () => {
    setAppState('selection');
    setSelectedCharacter(null);
    setCallDuration(0);
    setIsMuted(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const isConnected = appState === 'connected';
  const isConnecting = appState === 'connecting';

  return (
    <div className="h-screen bg-black flex flex-col overflow-hidden">
      {/* Header */}
      <header className="p-6 text-center shrink-0">
        <h1 className="text-white text-lg mb-2">Evening, subhodip</h1>
        {isConnected && selectedCharacter && (
          <div className="text-cyan-400">
            {selectedCharacter} {formatTime(callDuration)}
          </div>
        )}
      </header>

      {/* Main Interface */}
      <div className="flex-1 flex items-center justify-center px-6 min-h-0">
        <motion.div
          className="relative bg-cyan-200/20 border border-cyan-200/30 overflow-hidden cursor-pointer"
          animate={{
            width: isConnected ? '200px' : '400px', // Only resize when connected
            height: isConnected ? '200px' : '400px', // Only resize when connected
            borderRadius: isConnected ? '50%' : '12px', // Only sphere when connected
          }}
          transition={{
            duration: 0.8,
            ease: [0.4, 0, 0.2, 1]
          }}
        >
          {/* Selection State */}
          {appState === 'selection' && (
            <motion.div
              className="w-full h-full"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Maya Section */}
              <div
                className="w-full h-1/2 flex items-center justify-center border-b border-cyan-200/30 hover:bg-cyan-200/10 transition-colors"
                onClick={() => handleCharacterSelect('Maya')}
              >
                <div className="flex items-center space-x-3 text-cyan-100">
                  <Phone className="w-5 h-5" />
                  <span>Maya</span>
                </div>
              </div>
              
              {/* Miles Section */}
              <div
                className="w-full h-1/2 flex items-center justify-center hover:bg-cyan-200/10 transition-colors"
                onClick={() => handleCharacterSelect('Miles')}
              >
                <div className="flex items-center space-x-3 text-cyan-100">
                  <Phone className="w-5 h-5" />
                  <span>Miles</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Connecting State */}
          {isConnecting && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {/* Subtle pulsing background overlay */}
              <motion.div
                className="absolute inset-0 bg-cyan-400/5 rounded-xl"
                animate={{ opacity: [0.3, 0.6, 0.3] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              {/* Centered content */}
              <div className="relative text-cyan-100 text-center">
                <div className="text-sm">Connecting to {selectedCharacter}...</div>
                <div className="flex justify-center mt-2">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse mx-1"></div>
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse mx-1" style={{animationDelay: '0.2s'}}></div>
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse mx-1" style={{animationDelay: '0.4s'}}></div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Connected State */}
          {isConnected && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.5 }}
            >
              {/* Breathing animation for the sphere */}
              <motion.div
                className="w-full h-full bg-gradient-to-br from-cyan-400/20 to-cyan-600/30 rounded-full"
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Controls */}
      {isConnected && (
        <motion.div
          className="p-6 flex justify-center space-x-6 shrink-0"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          {/* Mute Button */}
          <button
            onClick={() => setIsMuted(!isMuted)}
            className={`
              w-12 h-12 rounded-full border-2 flex items-center justify-center transition-colors
              ${isMuted 
                ? 'bg-cyan-400/20 border-cyan-400 text-cyan-400' 
                : 'bg-gray-700/50 border-gray-600 text-gray-300 hover:border-gray-500'
              }
            `}
          >
            {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
          </button>

          {/* End Call Button */}
          <button
            onClick={handleEndCall}
            className="w-12 h-12 rounded-full bg-red-600 hover:bg-red-700 flex items-center justify-center transition-colors"
          >
            <div className="w-4 h-4 bg-white rounded-sm" />
          </button>
        </motion.div>
      )}
    </div>
  );
}