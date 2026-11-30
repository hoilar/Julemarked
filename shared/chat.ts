// Chat mellom spillerne (konseptet 12.9, «Chat-appen»): én felles kanal for markedet og samtaler én til én.
// Ligger i Meldinger-appen på telefonen, sammen med SMS-tråden med Fyren. Ingen moderering i første omgang,
// men alt lagres i databasen (chat_messages), så admin kan se og slette.

/** Lengste melding (tegn). */
export const CHAT_MAX = 300;
/** En melding én til én er en SMS og koster så mye (kr, kontant fra boden). #Markedet er gratis. */
export const SMS_PRICE = 1;
/** Minste tid mellom to meldinger fra samme spiller (ekte millisekunder), mot spam. */
export const CHAT_GAP_MS = 1500;
/** Hvor mange meldinger fra felleskanalen og fra dine samtaler som sendes til nettleseren. */
export const CHAT_MARKET_LIMIT = 100;
export const CHAT_DM_LIMIT = 300;

/** Tråden en melding hører til, sett fra deg: «market» eller den andre spillerens id. */
export const MARKET_THREAD = 'market';
export const threadOf = (me: number, m: { from: number; to: number | null }) => (m.to === null ? MARKET_THREAD : String(m.from === me ? m.to : m.from));

export interface ChatMessage {
  id: number;
  from: number; // spiller-id
  to: number | null; // null = felleskanalen
  text: string;
  at: number; // spilltid
}

export interface ChatPerson {
  id: number;
  name: string;
  stall: string | null; // bodnavnet (den første boden), eller null
}

export interface ChatView {
  people: ChatPerson[]; // alle spillerne i markedet, også deg
  messages: ChatMessage[]; // eldste først
  read: Record<string, number>; // tråd → siste leste melding (id)
}

/** Uleste meldinger fra andre i en tråd (eller i alle trådene). */
export function chatUnread(view: ChatView, me: number, thread?: string): number {
  return view.messages.filter((m) => m.from !== me && (thread === undefined || threadOf(me, m) === thread) && m.id > (view.read[threadOf(me, m)] ?? 0)).length;
}
