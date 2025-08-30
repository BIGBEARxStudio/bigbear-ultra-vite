import { createContext, useContext, useState } from "react";

type MusicUIState = {
  playing: boolean;
  setPlaying: (b: boolean) => void;
  visible: boolean;
  setVisible: (b: boolean) => void;
};

const MusicUIContext = createContext<MusicUIState | null>(null);

export function MusicUIProvider({ children }: { children: React.ReactNode }) {
  const [playing, setPlaying] = useState(false);
  const [visible, setVisible] = useState(true);
  return (
    <MusicUIContext.Provider
      value={{ playing, setPlaying, visible, setVisible }}
    >
      {children}
    </MusicUIContext.Provider>
  );
}

export function useMusicUI() {
  const ctx = useContext(MusicUIContext);
  if (!ctx) throw new Error("useMusicUI must be used within MusicUIProvider");
  return ctx;
}
