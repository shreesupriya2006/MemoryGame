export interface Theme {
  name: string;
  icon: string;
  items: string[];
}

export const themes: Record<string, Theme> = {
  emojis: {
    name: 'Gaming & Fun',
    icon: '🎮',
    items: ['🎮', '🕹️', '👾', '🎲', '🧩', '🎯', '🎳', '🎨', '🎪', '🎭', '🎫', '🎬', '🎧', '🎸', '🎹', '🎺', '🎻', '🎤']
  },
  animals: {
    name: 'Cute Animals',
    icon: '🐼',
    items: ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮', '🐷', '🐸', '🐵', '🐔', '🐧', '🦆']
  },
  tech: {
    name: 'Tech & Coding',
    icon: '💻',
    items: ['💻', '🖥️', '⌨️', '🖱️', '🔌', '📡', '💾', '💿', '📱', '📷', '📁', '💡', '🔋', '⚙️', '🔍', '🔒', '🔑', '🚀']
  },
  numbers: {
    name: 'Symbols & Numbers',
    icon: '🔢',
    items: ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣', '6️⃣', '7️⃣', '8️⃣', '9️⃣', '🔟', '➕', '➖', '✖️', '➗', '💯', '🔥', '💎', '👑']
  }
};
