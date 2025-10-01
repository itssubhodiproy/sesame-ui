interface ConversationPromptsProps {
  activeCharacter: string | null;
}

export function ConversationPrompts({ activeCharacter }: ConversationPromptsProps) {
  const mayaPrompts = [
    "Help me brainstorm creative marketing ideas",
    "What's your take on workplace productivity?",
    "Tell me about the latest design trends",
    "Can you review my presentation strategy?",
    "Share insights on customer engagement"
  ];

  const milesPrompts = [
    "Analyze this data pattern for me",
    "What's the best approach for this technical challenge?",
    "Help me optimize our development workflow",
    "Explain complex algorithms simply",
    "Review my code architecture"
  ];

  const defaultPrompts = [
    "Give me some unconventional advice",
    "What's your hot take on pineapple on pizza?",
    "Debate me: are cats better than dogs?",
    "What is the meaning of life?",
    "Can you share a fun fact?",
    "Tell me something that will surprise me"
  ];

  const getPrompts = () => {
    if (activeCharacter === 'Maya') return mayaPrompts;
    if (activeCharacter === 'Miles') return milesPrompts;
    return defaultPrompts;
  };

  const getTitle = () => {
    if (activeCharacter === 'Maya') return "Try asking Maya...";
    if (activeCharacter === 'Miles') return "Try asking Miles...";
    return "Try asking...";
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg text-gray-300">{getTitle()}</h3>
      <div className="space-y-3">
        {getPrompts().map((prompt, index) => (
          <div
            key={index}
            className="p-3 rounded-lg bg-gray-800/60 border border-gray-700/50 text-sm text-gray-300 hover:bg-gray-800/80 hover:border-gray-600/50 transition-colors cursor-pointer"
          >
            "{prompt}"
          </div>
        ))}
      </div>
    </div>
  );
}