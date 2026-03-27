import { useHotkey } from "@tanstack/react-hotkeys";
import { useState, useRef, forwardRef } from "react";

export const BasicHotkeyDemoTwo = () => {
  const [log, setLog] = useState<string | null>(null);

  const escapeRef = useRef<HTMLButtonElement>(null);
  const enterRef = useRef<HTMLButtonElement>(null);

  const addLog = (message: string) => {
    setLog(`${Date.now()} - ${message}`);
  };

  useHotkey("Escape", () => addLog("Escape"), { target: escapeRef });
  useHotkey("Enter", () => addLog("Enter"), { target: enterRef });
  useHotkey("Mod+K", () => addLog("Ctrl+K"));

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', sans-serif",
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "24px",
        maxWidth: "400px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}
    >
      {/* Buttons */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        <HotkeyButton ref={escapeRef} label="Escape" />
        <HotkeyButton ref={enterRef} label="Enter" />
      </div>

      {/* Event log */}
      <div
        style={{
          background: "#f9fafb",
          border: "1px solid #f3f4f6",
          borderRadius: "8px",
          padding: "14px 16px",
        }}
      >
        <p
          style={{
            margin: "0 0 4px 0",
            fontSize: "13px",
            color: "#374151",
            fontWeight: 600,
          }}
        >
          Event Log:
        </p>
        <p
          style={{
            margin: 0,
            fontSize: "14px",
            color: log ? "#111827" : "#9ca3af",
            fontStyle: log ? "normal" : "italic",
          }}
        >
          {log ??
            "Focus a button and press its key, or press Ctrl+K anywhere..."}
        </p>
      </div>
    </div>
  );
};

const HotkeyButton = forwardRef<HTMLButtonElement, { label: string }>(
  ({ label }, ref) => (
    <button
      ref={ref}
      style={{
        padding: "6px 16px",
        borderRadius: "6px",
        background: "#fff",
        border: "1px solid #d1d5db",
        fontSize: "14px",
        fontWeight: 500,
        color: "#111827",
        cursor: "pointer",
        outline: "none",
        boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
        transition: "box-shadow 0.15s",
      }}
      onFocus={(e) => (e.currentTarget.style.boxShadow = "0 0 0 2px #6366f1")}
      onBlur={(e) =>
        (e.currentTarget.style.boxShadow = "0 1px 2px rgba(0,0,0,0.05)")
      }
    >
      {label}
    </button>
  ),
);
