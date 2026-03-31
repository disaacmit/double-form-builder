import { useEffect, useState } from "react";
import FormPreview from "../components/FormPreview";

export default function Preview() {
  const [questions, setQuestions] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("form-data")) || [];
    setQuestions(data);
  }, []);

  return (
    <div className="container">
      <h1>Form Preview</h1>
      <FormPreview questions={questions} />
    </div>
  );
}