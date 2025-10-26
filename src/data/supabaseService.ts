import { Chat, Match, Message, Profile, supabase } from '../utils/supabaseClient';

// Obtener todos los usuarios
export async function fetchAllUsers(): Promise<Profile[]> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
}

// Obtener un usuario por ID
export async function fetchUserById(userId: string): Promise<Profile | null> {
  try {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  }
}

// Crear un nuevo chat
export async function createChat(user1Id: string, user2Id: string): Promise<Chat | null> {
  try {
    const { data, error } = await supabase
      .from('chats')
      .insert([
        {
          user1_id: user1Id,
          user2_id: user2Id,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error creating chat:', error);
    return null;
  }
}

// Obtener chat entre dos usuarios
export async function getChatBetweenUsers(user1Id: string, user2Id: string): Promise<Chat | null> {
  try {
    const { data, error } = await supabase
      .from('chats')
      .select('*')
      .or(`and(user1_id.eq.${user1Id},user2_id.eq.${user2Id}),and(user1_id.eq.${user2Id},user2_id.eq.${user1Id})`)
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching chat:', error);
    return null;
  }
}

// Enviar mensaje
export async function sendMessage(
  chatId: string,
  senderId: string,
  content: string
): Promise<Message | null> {
  try {
    const { data, error } = await supabase
      .from('messages')
      .insert([
        {
          chat_id: chatId,
          sender_id: senderId,
          content,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error sending message:', error);
    return null;
  }
}

// Obtener mensajes de un chat
export async function fetchChatMessages(chatId: string): Promise<Message[]> {
  try {
    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .eq('chat_id', chatId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  } catch (error) {
    console.error('Error fetching messages:', error);
    return [];
  }
}

// Marcar mensajes como leídos
export async function markMessagesAsRead(chatId: string, userId: string): Promise<void> {
  try {
    const { error } = await supabase
      .from('messages')
      .update({ is_read: true })
      .eq('chat_id', chatId)
      .neq('sender_id', userId);

    if (error) throw error;
  } catch (error) {
    console.error('Error marking messages as read:', error);
  }
}

// Crear una nueva partida
export async function createMatch(player1Id: string, player2Id: string): Promise<Match | null> {
  try {
    const { data, error } = await supabase
      .from('matches')
      .insert([
        {
          player1_id: player1Id,
          player2_id: player2Id,
          rounds_played: 0,
          player1_points: 0,
          player2_points: 0,
          status: 'in_progress'
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error creating match:', error);
    return null;
  }
}

// Actualizar puntos de una partida
export async function updateMatchPoints(
  matchId: string, 
  roundsPlayed: number, 
  player1Points: number, 
  player2Points: number
): Promise<Match | null> {
  try {
    const { data, error } = await supabase
      .from('matches')
      .update({
        rounds_played: roundsPlayed,
        player1_points: player1Points,
        player2_points: player2Points,
        updated_at: new Date().toISOString()
      })
      .eq('id', matchId)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating match points:', error);
    return null;
  }
}

// Finalizar partida
export async function finishMatch(matchId: string, winnerId: string): Promise<Match | null> {
  try {
    const { data, error } = await supabase
      .from('matches')
      .update({
        winner_id: winnerId,
        status: 'finished',
        updated_at: new Date().toISOString()
      })
      .eq('id', matchId)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error finishing match:', error);
    return null;
  }
}

// Actualizar puntos globales de un usuario
export async function updateGlobalPoints(userId: string, pointsChange: number): Promise<Profile | null> {
  try {
    // Primero obtener los puntos actuales
    const { data: currentProfile, error: fetchError } = await supabase
      .from('profiles')
      .select('points')
      .eq('id', userId)
      .single();

    if (fetchError) throw fetchError;

    const currentPoints = currentProfile?.points || 0;
    const newPoints = Math.max(0, currentPoints + pointsChange); // No permitir puntos negativos

    const { data, error } = await supabase
      .from('profiles')
      .update({
        points: newPoints,
        updated_at: new Date().toISOString()
      })
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error updating global points:', error);
    return null;
  }
}

// Obtener estadísticas de un usuario
export async function getUserStats(userId: string): Promise<{
  totalMatches: number;
  wins: number;
  losses: number;
  globalPoints: number;
} | null> {
  try {
    // Obtener perfil del usuario
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('points')
      .eq('id', userId)
      .single();

    if (profileError) throw profileError;

    // Obtener estadísticas de partidas
    const { data: matches, error: matchesError } = await supabase
      .from('matches')
      .select('winner_id, player1_id, player2_id')
      .or(`player1_id.eq.${userId},player2_id.eq.${userId}`)
      .eq('status', 'finished');

    if (matchesError) throw matchesError;

    const totalMatches = matches?.length || 0;
    const wins = matches?.filter(match => match.winner_id === userId).length || 0;
    const losses = totalMatches - wins;

    return {
      totalMatches,
      wins,
      losses,
      globalPoints: profile?.points || 0
    };
  } catch (error) {
    console.error('Error fetching user stats:', error);
    return null;
  }
}
