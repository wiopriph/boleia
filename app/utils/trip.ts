import type { TripRow } from '~/composables/useSearch';
import type { Enums } from '~~/types/rpc';


export type TimeOfDay = 'manha' | 'tarde' | 'noite';

export const TIME_OF_DAY_OPTIONS: { value: TimeOfDay, label: string, hint: string }[] = [
  { value: 'manha', label: 'Manhã', hint: '05:00 - 12:00' },
  { value: 'tarde', label: 'Tarde', hint: '12:00 - 18:00' },
  { value: 'noite', label: 'Noite', hint: '18:00 - 05:00' },
];

export function timeOfDay(departureAt: string): TimeOfDay {
  const hour = getLuandaHour(departureAt);

  if (hour >= 5 && hour < 12) {
    return 'manha';
  }

  if (hour >= 12 && hour < 18) {
    return 'tarde';
  }

  return 'noite';
}

export function arrivalAt(departureAt: string, durationMinutes: number | null): Date | null {
  if (!durationMinutes) {
    return null;
  }

  return new Date(new Date(departureAt).getTime() + durationMinutes * 60_000);
}

export function bookingModeLabel(mode: Enums<'booking_mode'>): string {
  return mode === 'instant' ? 'Reserva imediata' : 'Confirmação do condutor';
}

export function seatsLabel(seats: number): string {
  if (seats <= 0) {
    return 'Cheio';
  }

  return seats === 1 ? '1 lugar' : `${seats} lugares`;
}

export function ratingLabel(average: number | null, count: number | null): string {
  if (!count) {
    return 'Sem avaliações';
  }

  return `${Number(average ?? 0).toFixed(1)
    .replace('.', ',')} (${count})`;
}

export function luggageLabel(size: Enums<'luggage_size'>): string {
  const labels: Record<Enums<'luggage_size'>, string> = {
    small: 'Bagagem pequena (mochila)',
    medium: 'Bagagem média (mala de cabine)',
    large: 'Bagagem grande',
  };

  return labels[size];
}

export function bookingModeHint(mode: Enums<'booking_mode'>): string {
  return mode === 'instant' ?
    'O lugar fica confirmado assim que o pagamento é aprovado.' :
    'Depois de pagar, o condutor tem 24 horas para aceitar. Se recusar, o valor é devolvido na totalidade.';
}

export function tripsCountLabel(count: number | null | undefined): string {
  const total = count ?? 0;

  return total === 1 ? '1 viagem' : `${total} viagens`;
}

// trips of several days in one list: grouped by Luanda day
export function groupTripsByDay(trips: TripRow[]) {
  const groups: { day: string, items: TripRow[] }[] = [];

  for (const trip of trips) {
    const day = toLuandaDateString(trip.departure_at);
    const last = groups.at(-1);

    if (last?.day === day) {
      last.items.push(trip);
    } else {
      groups.push({ day, items: [trip] });
    }
  }

  return groups;
}
