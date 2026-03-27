import { useHeldKeys, useKeyHold } from "@tanstack/react-hotkeys";

export function KeyStateDemo() {
  const heldKeys = useHeldKeys();
  const isShiftHeld = useKeyHold("Shift");
  const isCtrlHeld = useKeyHold("Control");
  const isAltHeld = useKeyHold("Alt");

  const modifiers = [
    { label: "Ctrl", held: isCtrlHeld },
    { label: "Shift", held: isShiftHeld },
    { label: "Alt", held: isAltHeld },
  ];

  return (
    <div
      style={{
        fontFamily: "'Segoe UI', sans-serif",
        background: "#fff",
        border: "1px solid #e5e7eb",
        borderRadius: "12px",
        padding: "28px",
        maxWidth: "420px",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}
    >
      {/* Modifier Keys */}
      <section style={{ marginBottom: "28px" }}>
        <h2
          style={{
            fontSize: "15px",
            fontWeight: 600,
            color: "#111827",
            margin: "0 0 14px 0",
          }}
        >
          Modifier Keys{" "}
          <span style={{ color: "#6b7280", fontWeight: 400 }}>
            (useKeyHold)
          </span>
        </h2>
        <div style={{ display: "flex", gap: "10px" }}>
          {modifiers.map(({ label, held }) => (
            <ModifierBadge key={label} label={label} held={held} />
          ))}
        </div>
      </section>

      {/* All Held Keys */}
      <section>
        <h2
          style={{
            fontSize: "15px",
            fontWeight: 600,
            color: "#111827",
            margin: "0 0 14px 0",
          }}
        >
          All Held Keys{" "}
          <span style={{ color: "#6b7280", fontWeight: 400 }}>
            (useHeldKeys)
          </span>
        </h2>
        <div
          style={{
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            minHeight: "44px",
          }}
        >
          {heldKeys?.size === 0 ? (
            <span
              style={{
                color: "#9ca3af",
                fontSize: "14px",
                fontStyle: "italic",
              }}
            >
              Hold any key...
            </span>
          ) : (
            [...heldKeys].map((key) => <HeldKeyBadge key={key} label={key} />)
          )}
        </div>
      </section>
    </div>
  );
}

const ModifierBadge = ({ label, held }: { label: string; held: boolean }) => (
  <div
    style={{
      padding: "8px 20px",
      borderRadius: "8px",
      border: `1px solid ${held ? "#111827" : "#d1d5db"}`,
      background: held ? "#111827" : "#fff",
      color: held ? "#fff" : "#374151",
      fontSize: "14px",
      fontWeight: 600,
      transition: "all 0.1s ease",
      userSelect: "none",
    }}
  >
    {label}
  </div>
);

const HeldKeyBadge = ({ label }: { label: string }) => (
  <div
    style={{
      width: "44px",
      height: "44px",
      borderRadius: "8px",
      background: "#111827",
      color: "#fff",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "14px",
      fontWeight: 700,
      textTransform: "uppercase",
      userSelect: "none",
    }}
  >
    {label.length === 1 ? label.toUpperCase() : label.slice(0, 3)}
  </div>
);
