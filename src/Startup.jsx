import React, { useState } from "react";
import axios from "axios";
import "./Startup.css";

function Startup() {
  const [idea, setIdea] = useState("");
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");

  const handleGenerate = async () => {
    if (!idea) return alert("Please enter your startup idea!");
    setLoading(true);
    try {
      // Hugging Face Inference API call
      const apiResponse = await axios.post(
        "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.3",
        {
          inputs: `Generate a detailed startup blueprint for this idea: ${idea}`,
          parameters: {
            max_new_tokens: 500,
            temperature: 0.7,
            return_full_text: false,
          },
        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${import.meta.env.VITE_HF_API_TOKEN}`,
          },
        }
      );
      setResponse(apiResponse.data[0]?.generated_text || "No response received.");
    } catch (err) {
      console.error(err);
      setResponse("Error generating blueprint. Try again!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="startup-container">
      <h1 className="animate-glow">✨ Startup Blueprint Generator</h1>
      <p className="animate-fade">
        Enter your idea and let AI craft a full blueprint for you.
      </p>

      <textarea
        className="input-box animate-fade"
        placeholder="Enter your startup idea here..."
        value={idea}
        onChange={(e) => setIdea(e.target.value)}
      ></textarea>

      <button
        className="btn-glow animate-pulse"
        onClick={handleGenerate}
        disabled={loading}
      >
        {loading ? "Generating..." : "Generate Blueprint"}
      </button>

      {response && (
        <div className="response-box animate-fade">
          <h2>📝 Blueprint Output:</h2>
          <p>{response}</p>
        </div>
      )}
    </div>
  );
}

export default Startup;
