import type { JerseySize, RosterPlayer, TypographyConfig } from '../types/kit';

export const JERSEY_SIZES: JerseySize[] = ['XS', 'S', 'M', 'L', 'XL', '2XL', '3XL'];

export function createRosterPlayer(
  partial?: Partial<Omit<RosterPlayer, 'id'>>
): RosterPlayer {
  return {
    id: `player-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name: partial?.name ?? '',
    backNumber: partial?.backNumber ?? '',
    frontNumber: partial?.frontNumber ?? partial?.backNumber ?? '',
    shortsNumber: partial?.shortsNumber ?? partial?.backNumber ?? '',
    size: partial?.size ?? 'L',
  };
}

export function addRosterPlayer(
  roster: RosterPlayer[],
  partial?: Partial<Omit<RosterPlayer, 'id'>>
): RosterPlayer[] {
  return [...roster, createRosterPlayer(partial)];
}

export function updateRosterPlayer(
  roster: RosterPlayer[],
  id: string,
  patch: Partial<Omit<RosterPlayer, 'id'>>
): RosterPlayer[] {
  return roster.map((player) =>
    player.id === id ? { ...player, ...patch } : player
  );
}

export function removeRosterPlayer(
  roster: RosterPlayer[],
  id: string
): RosterPlayer[] {
  return roster.filter((player) => player.id !== id);
}

export function applyRosterPlayerToTypography(
  typography: TypographyConfig,
  player: RosterPlayer
): TypographyConfig {
  return {
    ...typography,
    playerName: player.name,
    backNumber: player.backNumber,
    frontNumber: player.frontNumber,
    shortsNumber: player.shortsNumber,
    showPlayerName: player.name.trim().length > 0 ? true : typography.showPlayerName,
    showBackNumber: player.backNumber.trim().length > 0 ? true : typography.showBackNumber,
  };
}
