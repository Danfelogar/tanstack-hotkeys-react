import { formatForDisplay, useHotkey } from "@tanstack/react-hotkeys";
import { useState, useCallback, type FC } from "react";

const arr = ["Ctrl+S", "Ctrl+Z", "Ctrl+Shift+Z"];

export const BasicHotkeyDemo = () => {
  const [log, setLog] = useState<string | null>(null);

  const addLog = useCallback((message: string) => {
    const timestamp = Date.now();
    setLog(`${timestamp} - ${message}`);
  }, []);

  useHotkey("Mod+S", () => addLog(arr[0]));
  useHotkey("Mod+Z", () => addLog(arr[1]));
  useHotkey("Mod+Shift+Z", () => addLog(arr[2]));

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', sans-serif",
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "24px",
        maxWidth: "360px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}
    >
      {/* Hotkey badges */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "24px" }}>
        <ItemContainer title={formatForDisplay("Mod+S")} />
        <ItemContainer title={formatForDisplay("Mod+Z")} />
        <ItemContainer title={formatForDisplay("Mod+Shift+Z")} />
      </div>

      {/* Event log */}
      <div>
        <p
          style={{
            margin: "0 0 8px 0",
            fontSize: "13px",
            color: "#9ca3af",
            fontWeight: 500,
          }}
        >
          Event Log:
        </p>
        <p
          style={{
            margin: 0,
            fontSize: "22px",
            fontWeight: 600,
            color: "#111827",
            minHeight: "32px",
          }}
        >
          {log ?? (
            <span
              style={{ color: "#d1d5db", fontWeight: 400, fontSize: "16px" }}
            >
              Press a hotkey...
            </span>
          )}
        </p>
      </div>
    </div>
  );
};

const ItemContainer: FC<{ title: string }> = ({ title }) => {
  return (
    <kbd
      style={{
        display: "inline-block",
        padding: "4px 10px",
        borderRadius: "6px",
        background: "#f3f4f6",
        border: "1px solid #e5e7eb",
        fontSize: "13px",
        fontFamily: "monospace",
        color: "#374151",
        fontWeight: 500,
      }}
    >
      {title}
    </kbd>
  );
};
