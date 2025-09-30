export type ReservationStatus = "pending" | "validated";

export interface ReservationRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateISO: string;
  time: string;
  status: ReservationStatus;
  createdAtISO: string;
}

const STORAGE_KEY = "reservations";

function readAll(): ReservationRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as ReservationRecord[]) : [];
  } catch {
    return [];
  }
}

function writeAll(reservations: ReservationRecord[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reservations));
}

export function createReservation(input: Omit<ReservationRecord, "id" | "status" | "createdAtISO">): ReservationRecord {
  const reservation: ReservationRecord = {
    id: crypto.randomUUID(),
    name: input.name,
    email: input.email,
    phone: input.phone,
    dateISO: input.dateISO,
    time: input.time,
    status: "pending",
    createdAtISO: new Date().toISOString(),
  };

  const all = readAll();
  all.push(reservation);
  writeAll(all);
  return reservation;
}

export function listReservations(): ReservationRecord[] {
  return readAll().sort((a, b) => b.createdAtISO.localeCompare(a.createdAtISO));
}

export function validateReservation(id: string): ReservationRecord | undefined {
  const all = readAll();
  const idx = all.findIndex(r => r.id === id);
  if (idx === -1) return undefined;
  all[idx] = { ...all[idx], status: "validated" };
  writeAll(all);
  return all[idx];
}

export function removeReservation(id: string) {
  const all = readAll();
  writeAll(all.filter(r => r.id !== id));
}


