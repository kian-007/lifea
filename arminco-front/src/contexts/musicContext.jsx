import { createContext, useContext, useState } from "react";

const MusicContext = createContext(null);

export function MusicProvider({ children }) {
  const [current, setCurrent] = useState(null);

  return (
    <MusicContext.Provider value={{ current, setCurrent }}>
      {children}
    </MusicContext.Provider>
  );
}

export function useMusic() {
  return useContext(MusicContext);
}