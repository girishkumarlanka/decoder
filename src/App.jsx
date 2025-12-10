import { useState } from "react";

export default function App() {
  const [input, setInput] = useState("");
  const [decodedName, setDecodedName] = useState("");

  const decodeName = () => {
    const letters = input
      .split("\n")
      .map(line => line.trim())
      .filter(line => line)
      .map(line => line[0])
      .join("")
      .toUpperCase();

    setDecodedName(letters);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto", fontFamily: "Arial" }}>
      <h3>Navya Couldnt Decode it :( </h3>

      <textarea
        rows={6}
        style={{ width: "100%", padding: "10px", fontSize: "14px" }}
        placeholder="Enter multiple lines..."
        value={input}
        onChange={e => setInput(e.target.value)}
      />

      <button
        onClick={decodeName}
        style={{
          marginTop: "10px",
          padding: "8px 14px",
          cursor: "pointer",
          fontSize: "14px"
        }}
      >
        Decode Name
      </button>

      {decodedName && (
        <div style={{ marginTop: "15px", fontSize: "16px" }}>
          <strong>Decoded Name:</strong> {decodedName}
        </div>
      )}
    </div>
  );
}
