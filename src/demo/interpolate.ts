export const NARRATOR_DISPLAY_NAME = 'Narratore';

export function interpolate(text: string, tokens: Record<string, string>): string {
  return text.replace(/\{\{(\w+)\}\}/g, (match, key) => tokens[key] ?? match);
}
