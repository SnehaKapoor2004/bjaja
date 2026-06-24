import { useState } from "react";
import axios from "axios";
import ResultCard from "./ResultCard";

function InputForm() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    try {
      setLoading(true);

      let payload;

      if (input.trim().startsWith("{")) {
        payload = JSON.parse(input);
      } else {
        payload = {
          data: input
            .split("\n")
            .map((item) => item.trim())
            .filter(Boolean),
        };
      }

      const res = await axios.post(
        "http://localhost:5000/bfhl",
        payload
      );

      setResult(res.data);
    } catch (error) {
      console.log(error);
      alert("Invalid Input");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <textarea
        rows="10"
        cols="50"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={`A->B
A->C
B->D

OR

{
  "data": ["A->B","A->C"]
}`}
      />

      <br />
      <br />

      <button
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? "Processing..." : "Submit"}
      </button>

      <br />
      <br />

      {result && <ResultCard result={result} />}
    </div>
  );
}

export default InputForm;