import { useState } from "react";
import { useHotkeySequence } from "@tanstack/react-hotkeys";

export function SequenceDemo() {
  const [ggTriggered, setGgTriggered] = useState(false);
  const [ddTriggered, setDdTriggered] = useState(false);
  const [konamiTriggered, setKonamiTriggered] = useState(false);

  // Vim-style: g g → go to top
  useHotkeySequence(["G", "G"], () => {
    setGgTriggered(true);
    setTimeout(() => setGgTriggered(false), 1500);
  });

  // Vim-style: d d → delete line
  useHotkeySequence(["D", "D"], () => {
    setDdTriggered(true);
    setTimeout(() => setDdTriggered(false), 1500);
  });

  // Konami code
  useHotkeySequence(
    [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "B",
      "A",
    ],
    () => {
      setKonamiTriggered(true);
      setTimeout(() => setKonamiTriggered(false), 1500);
    },
  );

  const sequences = [
    {
      keys: "G → G",
      label: "Go to top (Vim-style)",
      triggered: ggTriggered,
    },
    {
      keys: "D → D",
      label: "Delete line (Vim-style)",
      triggered: ddTriggered,
    },
    {
      keys: "↑↑↓↓←→←→BA",
      label: "Konami Code",
      triggered: konamiTriggered,
    },
  ];

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', sans-serif",
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        maxWidth: "480px",
        padding: "16px",
      }}
    >
      {sequences.map(({ keys, label, triggered }) => (
        <div
          key={keys}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            padding: "18px 20px",
            borderRadius: "10px",
            border: `1px solid ${triggered ? "#111827" : "#e5e7eb"}`,
            background: triggered ? "#111827" : "#fff",
            boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            transition: "all 0.15s ease",
          }}
        >
          <kbd
            style={{
              padding: "5px 10px",
              borderRadius: "6px",
              background: triggered ? "#fff" : "#f3f4f6",
              border: `1px solid ${triggered ? "#fff" : "#e5e7eb"}`,
              fontSize: "13px",
              fontFamily: "monospace",
              fontWeight: 700,
              color: "#111827",
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {keys}
          </kbd>
          <span
            style={{
              fontSize: "15px",
              color: triggered ? "#fff" : "#374151",
              fontWeight: triggered ? 600 : 400,
              transition: "color 0.15s ease",
            }}
          >
            {triggered ? "✓ Triggered!" : label}
          </span>
        </div>
      ))}
    </div>
  );
}
