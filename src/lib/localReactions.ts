export interface StoredReaction {
  id: string;
  preset: string | null;
  message: string | null;
  created_at: string;
}

const recent: StoredReaction[] = [];

export function addLocalReaction(preset: string | null, message: string | null) {
  recent.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    preset,
    message,
    created_at: new Date().toISOString(),
  });
  if (recent.length > 50) recent.length = 50;
}

export function getLocalReactions(): StoredReaction[] {
  return [...recent];
}
