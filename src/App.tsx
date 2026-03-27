import { BasicHotkeyDemo } from "./BasicHotkeyDemo";
import { BasicHotkeyDemoTwo } from "./BasicHotkeyDemoTwo";
import { KeyStateDemo } from "./KeyStateDemo";
import { RecorderDemo } from "./Recorderdemo";
import { SequenceDemo } from "./SequenceDemo";

function App() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        margin: 4,
      }}
    >
      {/* <BasicHotkeyDemo /> */}
      {/* <BasicHotkeyDemoTwo /> */}
      {/* <KeyStateDemo /> */}
      {/* <SequenceDemo /> */}
      <RecorderDemo />
    </div>
  );
}

export default App;
