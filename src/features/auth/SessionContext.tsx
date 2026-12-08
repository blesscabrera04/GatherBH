import { createContext, useContext } from "react";
import type { DemoSession } from "../../types";
export const SessionContext = createContext<{ session: DemoSession | null; logout: () => void }>({ session: null, logout: () => {} });
export const useDemoSession = () => useContext(SessionContext);
