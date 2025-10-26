export const GAME_CATEGORIES = [
  { id: 'sumas', name: 'Sumas', emoji: '➕', color: '#4CAF50' },
  { id: 'restas', name: 'Restas', emoji: '➖', color: '#F44336' },
  { id: 'multiplicacion', name: 'Multiplicación', emoji: '✖️', color: '#FF9800' },
  { id: 'division', name: 'División', emoji: '➗', color: '#9C27B0' },
  { id: 'fracciones', name: 'Fracciones', emoji: '🔢', color: '#2196F3' },
  { id: 'totalin', name: 'TotalIn', emoji: '🎯', color: '#E91E63' }
];

export const getRandomCategory = () => {
  const randomIndex = Math.floor(Math.random() * GAME_CATEGORIES.length);
  return GAME_CATEGORIES[randomIndex];
};
