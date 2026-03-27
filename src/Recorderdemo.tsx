import { useState } from "react";
import {
  useHotkeyRecorder,
  useHotkey,
  formatForDisplay,
  type Hotkey,
} from "@tanstack/react-hotkeys";

interface ShortcutEntry {
  label: string;
  hotkey: Hotkey;
}

export function RecorderDemo() {
  const [shortcuts, setShortcuts] = useState<Record<string, ShortcutEntry>>({
    save: { label: "Save Document", hotkey: "Mod+S" },
    search: { label: "Search", hotkey: "Mod+K" },
    toggleSidebar: { label: "Toggle Sidebar", hotkey: "Mod+B" },
    format: { label: "Format Code", hotkey: "Mod+Shift+F" },
  });

  const [editingAction, setEditingAction] = useState<string | null>(null);
  const [lastTriggered, setLastTriggered] = useState<string | null>(null);

  const recorder = useHotkeyRecorder({
    onRecord: (hotkey) => {
      if (editingAction) {
        setShortcuts((prev) => ({
          ...prev,
          [editingAction]: { ...prev[editingAction], hotkey },
        }));
        setEditingAction(null);
      }
    },
  });

  // Register each hotkey dynamically
  Object.entries(shortcuts).forEach(([action, { hotkey }]) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    useHotkey(
      hotkey,
      () => {
        setLastTriggered(action);
        setTimeout(() => setLastTriggered(null), 1500);
      },
      { conflictBehavior: "replace" },
    );
  });

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', sans-serif",
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        maxWidth: "520px",
        padding: "16px",
      }}
    >
      {Object.entries(shortcuts).map(([action, { label, hotkey }]) => {
        const isEditing = editingAction === action;
        const isTriggered = lastTriggered === action;

        return (
          <div
            key={action}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "16px 20px",
              borderRadius: "10px",
              border: `1px solid ${isTriggered ? "#86efac" : "#e5e7eb"}`,
              background: isTriggered ? "#f0fdf4" : "#fff",
              boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
              transition: "all 0.15s ease",
            }}
          >
            {/* Label */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span
                style={{
                  fontSize: "15px",
                  fontWeight: 500,
                  color: "#111827",
                }}
              >
                {label}
              </span>
              {isTriggered && (
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "#16a34a",
                    background: "#dcfce7",
                    padding: "2px 8px",
                    borderRadius: "999px",
                  }}
                >
                  Fired!
                </span>
              )}
            </div>

            {/* Hotkey badge / recorder */}
            <button
              onClick={() => {
                if (isEditing) {
                  setEditingAction(null);
                  recorder.stop();
                } else {
                  setEditingAction(action);
                  recorder.start();
                }
              }}
              style={{
                padding: "6px 14px",
                borderRadius: "6px",
                background: isEditing ? "#eff6ff" : "#f3f4f6",
                border: `1px solid ${isEditing ? "#93c5fd" : "#e5e7eb"}`,
                fontSize: "13px",
                fontFamily: "monospace",
                fontWeight: 600,
                color: isEditing ? "#2563eb" : "#374151",
                cursor: "pointer",
                minWidth: "110px",
                textAlign: "center",
                transition: "all 0.15s ease",
                outline: "none",
              }}
            >
              {isEditing ? "Press keys..." : formatForDisplay(hotkey)}
            </button>
          </div>
        );
      })}
    </div>
  );
}
