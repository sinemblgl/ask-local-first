import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { getCity, getPersona, type CityId, type PersonaId } from "./cities";

type Ctx = {
  cityId: CityId | null;
  personaId: PersonaId;
  setCity: (id: CityId) => void;
  setPersona: (id: PersonaId) => void;
  ready: boolean;
};

const CityCtx = createContext<Ctx | null>(null);

const CITY_KEY = "asklocal.city";
const PERSONA_KEY = "asklocal.persona";

export function CityProvider({ children }: { children: ReactNode }) {
  const [cityId, setCityId] = useState<CityId | null>(null);
  const [personaId, setPersonaId] = useState<PersonaId>("anyone");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const c = localStorage.getItem(CITY_KEY) as CityId | null;
      const p = localStorage.getItem(PERSONA_KEY) as PersonaId | null;
      if (c) setCityId(c);
      if (p) setPersonaId(p);
    } catch {
      // ignore
    }
    setReady(true);
  }, []);

  const setCity = useCallback((id: CityId) => {
    setCityId(id);
    try {
      localStorage.setItem(CITY_KEY, id);
    } catch {
      // ignore
    }
  }, []);

  const setPersona = useCallback((id: PersonaId) => {
    setPersonaId(id);
    try {
      localStorage.setItem(PERSONA_KEY, id);
    } catch {
      // ignore
    }
  }, []);

  return (
    <CityCtx.Provider value={{ cityId, personaId, setCity, setPersona, ready }}>
      {children}
    </CityCtx.Provider>
  );
}

export function useCity() {
  const ctx = useContext(CityCtx);
  if (!ctx) throw new Error("useCity must be used inside CityProvider");
  return ctx;
}

export function useResolvedCity() {
  const { cityId } = useCity();
  return getCity(cityId ?? "evora");
}

export function useResolvedPersona() {
  const { personaId } = useCity();
  return getPersona(personaId);
}
