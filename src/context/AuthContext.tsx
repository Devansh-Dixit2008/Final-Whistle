// Who is logged in, shared with the whole app through React Context.
// Any component can call useAuth() to read `user` or call login/logout.
//
// RIGHT NOW THIS IS A MOCK: any email + password "logs in", and nothing is
// saved, so you're logged out when the app restarts.
// On 26 Dec, replace the TODOs with your Warm-up Firebase code:
//   - login  -> signInWithEmailAndPassword(auth, email, password)
//   - signUp -> createUserWithEmailAndPassword(auth, email, password)
//   - logout -> signOut(auth)
//   - in useEffect: onAuthStateChanged(auth, (u) => { setUser(...); setIsLoading(false) })
//   - keep the session across restarts (Firebase persistence / SecureStore)

import { createContext, useContext, useState, type ReactNode } from "react";

export type User = {
  email: string;
};

type AuthContextValue = {
  user: User | null; // null = logged out
  isLoading: boolean; // true while we check for a saved session
  login: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading] = useState(false); // TODO: start as true and restore the saved session

  async function login(email: string, password: string) {
    // TODO: replace with Firebase signInWithEmailAndPassword
    if (!email || !password) throw new Error("Enter your email and password.");
    setUser({ email });
  }

  async function signUp(email: string, password: string) {
    // TODO: replace with Firebase createUserWithEmailAndPassword
    if (password.length < 6) throw new Error("Password must be at least 6 characters.");
    setUser({ email });
  }

  async function logout() {
    // TODO: replace with Firebase signOut
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signUp, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook: a nicer way to read the context, with a clear error if
// someone forgets to wrap the app in <AuthProvider>.
export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside <AuthProvider>");
  return value;
}
