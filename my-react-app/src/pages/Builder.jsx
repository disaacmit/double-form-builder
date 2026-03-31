import { useState } from "react";
import { v4 as uuid } from "uuid";
import QuestionEditor from "../components/QuestionEditor";

export default function Builder() {
  const [questions, setQuestions] = useState([]);

  const addQuestion = () => {
    setQuestions([
      ...questions,
      {
        id: uuid(),
        label: "Untitled Question",
        type: "text",
        options: []
      }
    ]);
  };

  const updateQuestion = (id, updated) => {
    setQuestions(questions.map(q => (q.id === id ? updated : q)));
  };

  const deleteQuestion = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  const saveForm = () => {
    localStorage.setItem("form-data", JSON.stringify(questions));
    alert("Form saved!");
  };

  return (
    <div className="container">
      <h1>Form Builder</h1>

      <button onClick={addQuestion}>+ Add Question</button>
      <button onClick={saveForm}>Save Form</button>

      {questions.map(q => (
        <QuestionEditor
          key={q.id}
          question={q}
          onUpdate={updateQuestion}
          onDelete={deleteQuestion}
        />
      ))}
    </div>
  );
}