import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { QuizResult } from "@/data/quiz";

export interface MargUser {
  name: string;
  email: string;
  provider: "email" | "google-demo";
  createdAt: string;
}

export interface SavedItem {
  key: string;
  type: "career" | "business" | "roadmap" | "opportunity";
  id: string;
  title: string;
  href: string;
  note?: string;
  addedAt: string;
}

interface StoredAccount extends MargUser {
  passwordHash: string;
}

interface MargState {
  user: MargUser | null;
  saved: SavedItem[];
  quizResult: QuizResult | null;
  signUp: (name: string, email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signInDemoGoogle: () => void;
  signOut: () => void;
  toggleSave: (item: Omit<SavedItem, "addedAt">) => void;
  isSaved: (key: string) => boolean;
  setQuizResult: (r: QuizResult | null) => void;
  clearSaved: () => void;
}

const ACCOUNTS_KEY = "marg.accounts.v1";
const SESSION_KEY = "marg.session.v1";
const SAVED_KEY = "marg.saved.v2";
const LEGACY_SAVED_KEY = "marg.saved.v1";
const QUIZ_KEY = "marg.quiz.v1";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage may be unavailable */
  }
}

async function hash(text: string): Promise<string> {
  try {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  } catch {
    // deterministic fallback for environments without WebCrypto
    let h = 0;
    for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) | 0;
    return `fallback-${h}`;
  }
}

const MargContext = createContext<MargState | null>(null);

export function MargProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MargUser | null>(() => read<MargUser | null>(SESSION_KEY, null));
  const [saved, setSaved] = useState<SavedItem[]>(() => {
    try {
      localStorage.removeItem(LEGACY_SAVED_KEY);
    } catch {
      /* ignore */
    }
    return read<SavedItem[]>(SAVED_KEY, []);
  });
  const [quizResult, setQuizResultState] = useState<QuizResult | null>(() =>
    read<QuizResult | null>(QUIZ_KEY, null)
  );

  useEffect(() => {
    write(SESSION_KEY, user);
  }, [user]);
  useEffect(() => {
    write(SAVED_KEY, saved);
  }, [saved]);
  useEffect(() => {
    write(QUIZ_KEY, quizResult);
  }, [quizResult]);

  const signUp = useCallback(async (name: string, email: string, password: string) => {
    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    if (cleanName.length < 2) return { ok: false, error: "Please enter your name." };
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail))
      return { ok: false, error: "Please enter a valid email address." };
    if (password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };
    const accounts = read<StoredAccount[]>(ACCOUNTS_KEY, []);
    if (accounts.some((a) => a.email === cleanEmail))
      return { ok: false, error: "An account with this email already exists. Please sign in." };
    const account: StoredAccount = {
      name: cleanName,
      email: cleanEmail,
      provider: "email",
      createdAt: new Date().toISOString(),
      passwordHash: await hash(password),
    };
    write(ACCOUNTS_KEY, [...accounts, account]);
    setUser({ name: account.name, email: account.email, provider: "email", createdAt: account.createdAt });
    return { ok: true };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const accounts = read<StoredAccount[]>(ACCOUNTS_KEY, []);
    const account = accounts.find((a) => a.email === cleanEmail);
    if (!account) return { ok: false, error: "No account found with this email. Please sign up." };
    if (account.passwordHash !== (await hash(password)))
      return { ok: false, error: "Incorrect password. Please try again." };
    setUser({ name: account.name, email: account.email, provider: "email", createdAt: account.createdAt });
    return { ok: true };
  }, []);

  const signInDemoGoogle = useCallback(() => {
    setUser({
      name: "Demo Student",
      email: "demo.student@marg.example",
      provider: "google-demo",
      createdAt: new Date().toISOString(),
    });
  }, []);

  const signOut = useCallback(() => setUser(null), []);

  const toggleSave = useCallback((item: Omit<SavedItem, "addedAt">) => {
    setSaved((prev) => {
      if (prev.some((s) => s.key === item.key)) return prev.filter((s) => s.key !== item.key);
      return [{ ...item, addedAt: new Date().toISOString() }, ...prev];
    });
  }, []);

  const isSaved = useCallback((key: string) => saved.some((s) => s.key === key), [saved]);

  const setQuizResult = useCallback((r: QuizResult | null) => setQuizResultState(r), []);
  const clearSaved = useCallback(() => setSaved([]), []);

  const value = useMemo<MargState>(
    () => ({
      user,
      saved,
      quizResult,
      signUp,
      signIn,
      signInDemoGoogle,
      signOut,
      toggleSave,
      isSaved,
      setQuizResult,
      clearSaved,
    }),
    [user, saved, quizResult, signUp, signIn, signInDemoGoogle, signOut, toggleSave, isSaved, setQuizResult, clearSaved]
  );

  return <MargContext.Provider value={value}>{children}</MargContext.Provider>;
}

export function useMarg() {
  const ctx = useContext(MargContext);
  if (!ctx) throw new Error("useMarg must be used inside MargProvider");
  return ctx;
}
