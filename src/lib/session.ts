import { useSyncExternalStore } from "react";
import { IUser } from "@/interfaces";

interface Session {
  jwt: string;
  user: IUser;
}

const KEY = "tenue-session";
const listeners = new Set<() => void>();

const read = (): Session | null => {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Session) : null;
  } catch {
    return null;
  }
};

let current = read();

const emit = () => listeners.forEach((l) => l());

export const setSession = (session: Session) => {
  current = session;
  localStorage.setItem(KEY, JSON.stringify(session));
  emit();
};

export const clearSession = () => {
  current = null;
  localStorage.removeItem(KEY);
  emit();
};

export const getToken = () => current?.jwt ?? null;

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};

export const useSession = () => {
  const session = useSyncExternalStore(subscribe, () => current);
  return {
    user: session?.user ?? null,
    isLoggedIn: !!session,
    isAdmin: !!session?.user.admin,
  };
};

export const initials = (name = "") =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
