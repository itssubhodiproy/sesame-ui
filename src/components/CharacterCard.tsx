import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Phone, PhoneOff } from "lucide-react";

export type ConnectionState = 'idle' | 'connecting' | 'connected';

interface CharacterCardProps {
  name: string;
  description: string;
  avatar: string;
  connectionState: ConnectionState;
  onConnect: () => void;
  onDisconnect: () => void;
  disabled?: boolean;
}

export function CharacterCard({
  name,
  description,
  avatar,
  connectionState,
  onConnect,
  onDisconnect,
  disabled = false
}: CharacterCardProps) {
  const getStatusBadge = () => {
    switch (connectionState) {
      case 'connecting':
        return <Badge variant="secondary" className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Connecting...</Badge>;
      case 'connected':
        return <Badge variant="secondary" className="bg-green-500/20 text-green-400 border-green-500/30">Connected</Badge>;
      default:
        return <Badge variant="secondary" className="bg-gray-500/20 text-gray-400 border-gray-500/30">Available</Badge>;
    }
  };

  const getActionButton = () => {
    if (connectionState === 'connected') {
      return (
        <Button
          onClick={onDisconnect}
          variant="destructive"
          className="w-full bg-red-600 hover:bg-red-700 border-red-500"
        >
          <PhoneOff className="w-4 h-4 mr-2" />
          Disconnect
        </Button>
      );
    }

    if (connectionState === 'connecting') {
      return (
        <Button
          disabled
          variant="secondary"
          className="w-full"
        >
          <div className="w-4 h-4 mr-2 animate-spin rounded-full border-2 border-current border-t-transparent" />
          Connecting...
        </Button>
      );
    }

    return (
      <Button
        onClick={onConnect}
        disabled={disabled}
        className="w-full bg-cyan-600 hover:bg-cyan-700 border-cyan-500"
      >
        <Phone className="w-4 h-4 mr-2" />
        Connect with {name}
      </Button>
    );
  };

  return (
    <div className={`
      relative p-6 rounded-xl border bg-card transition-all duration-300
      ${connectionState === 'connected' 
        ? 'border-green-500/30 bg-green-500/5 shadow-lg shadow-green-500/10' 
        : connectionState === 'connecting'
        ? 'border-yellow-500/30 bg-yellow-500/5 shadow-lg shadow-yellow-500/10'
        : disabled 
        ? 'border-gray-700/50 bg-gray-800/30 opacity-60' 
        : 'border-gray-700/50 bg-gray-800/50 hover:border-gray-600/50 hover:bg-gray-800/70'
      }
    `}>
      {/* Connection indicator */}
      {connectionState === 'connected' && (
        <div className="absolute top-4 right-4">
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
        </div>
      )}
      
      {/* Avatar */}
      <div className="flex flex-col items-center space-y-4 mb-6">
        <div className={`
          relative w-20 h-20 rounded-full overflow-hidden border-2 transition-colors
          ${connectionState === 'connected' 
            ? 'border-green-400 shadow-lg shadow-green-400/20' 
            : 'border-gray-600'
          }
        `}>
          <ImageWithFallback
            src={avatar}
            alt={`${name} avatar`}
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="text-center space-y-2">
          <h3 className="text-xl text-white">{name}</h3>
          <p className="text-sm text-gray-400">{description}</p>
          {getStatusBadge()}
        </div>
      </div>

      {/* Action button */}
      {getActionButton()}
    </div>
  );
}