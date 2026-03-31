export default function QuestionEditor({ question, onUpdate, onDelete }) {
  const handleChange = (field, value) => {
    onUpdate(question.id, { ...question, [field]: value });
  };

  const addOption = () => {
    handleChange("options", [...question.options, "Option"]);
  };

  const updateOption = (index, value) => {
    const newOptions = [...question.options];
    newOptions[index] = value;
    handleChange("options", newOptions);
  };

  return (
    <div className="card">
      <input
        value={question.label}
        onChange={(e) => handleChange("label", e.target.value)}
        placeholder="Question"
      />

      <select
        value={question.type}
        onChange={(e) => handleChange("type", e.target.value)}
      >
        <option value="text">Short Answer</option>
        <option value="radio">Multiple Choice</option>
        <option value="checkbox">Checkbox</option>
      </select>

      {(question.type === "radio" || question.type === "checkbox") && (
        <div>
          {question.options.map((opt, i) => (
            <input
              key={i}
              value={opt}
              onChange={(e) => updateOption(i, e.target.value)}
            />
          ))}
          <button onClick={addOption}>+ Add Option</button>
        </div>
      )}

      <button onClick={() => onDelete(question.id)}>Delete</button>
    </div>
  );
}