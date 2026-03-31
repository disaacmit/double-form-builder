import { useState } from "react";

export default function FormPreview({ questions }) {
  const [answers, setAnswers] = useState({});

  const handleChange = (id, value) => {
    setAnswers({ ...answers, [id]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", answers);
    alert("Check console for answers");
  };

  return (
    <form onSubmit={handleSubmit}>
      {questions.map(q => (
        <div key={q.id} className="card">
          <p>{q.label}</p>

          {q.type === "text" && (
            <input onChange={(e) => handleChange(q.id, e.target.value)} />
          )}

          {q.type === "radio" &&
            q.options.map((opt, i) => (
              <label key={i}>
                <input
                  type="radio"
                  name={q.id}
                  onChange={() => handleChange(q.id, opt)}
                />
                {opt}
              </label>
            ))}

          {q.type === "checkbox" &&
            q.options.map((opt, i) => (
              <label key={i}>
                <input
                  type="checkbox"
                  onChange={(e) => {
                    const prev = answers[q.id] || [];
                    if (e.target.checked) {
                      handleChange(q.id, [...prev, opt]);
                    } else {
                      handleChange(
                        q.id,
                        prev.filter(o => o !== opt)
                      );
                    }
                  }}
                />
                {opt}
              </label>
            ))}
        </div>
      ))}

      <button type="submit">Submit</button>
    </form>
  );
}