const BodyMap = ({ view, onSelect }) => {
  const bodyParts =
    view === "front"
      ? [
          "Head",
          "Chest",
          "Abdomen",
          "Left Arm",
          "Right Arm",
          "Left Leg",
          "Right Leg",
        ]
      : [
          "Upper Back",
          "Lower Back",
          "Left Shoulder",
          "Right Shoulder",
        ];

  const handleSelect = (part) => {
    // normalize for backend
    const normalized = part.toLowerCase().trim();
    onSelect(normalized);
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>{view === "front" ? "Front Body" : "Back Body"}</h3>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {bodyParts.map((part) => (
          <button
            key={part}
            onClick={() => handleSelect(part)}
          >
            {part}
          </button>
        ))}
      </div>
    </div>
  );
};

export default BodyMap;
