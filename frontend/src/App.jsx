
import { useState } from "react";
import { classifyWaste } from "./classifier";
import "./App.css";

function App() {
  const [wasteName, setWasteName] = useState("");
  const [result, setResult] = useState(null);
  const [image, setImage] = useState(null);
  const [error, setError] = useState("");

  function handleImageUpload(event) {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5 MB.");
      return;
    }

    setError("");

    if (image) URL.revokeObjectURL(image);

    setImage(URL.createObjectURL(file));
  }

  function handleClassification() {
    if (!wasteName.trim()) {
      setResult({
        name: "Input required",
        bin: "No category",
        recommendation: "Enter a waste item first."
      });
      return;
    }

    setResult(classifyWaste(wasteName));
  }

  function removeImage() {
    if (image) URL.revokeObjectURL(image);
    setImage(null);
  }

async function sendImageToBackend() {
  if (!image) {
    setError("Please upload an image first.");
    return;
  }

  const fileInput = document.getElementById("waste-image");
  const file = fileInput.files[0];

  if (!file) {
    setError("Please select an image again.");
    return;
  }

  const formData = new FormData();
  formData.append("file", file);

  try {
    setError("Sending image...");

    const response = await fetch("http://127.0.0.1:8000/analyze", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Image upload failed.");
    }

    setError(data.message);
  } catch (error) {
    setError(error.message);
  }
}


  return (
    <div className="app">
      <header className="navbar">
        <h1>🌱 EcoSort AI</h1>
        <span>Smart Waste Segregation</span>
      </header>

      <main className="container">
        <section className="hero">
          <h2>Make Every Waste Count</h2>
          <p>Identify waste and discover responsible disposal methods.</p>
        </section>

        <section className="upload-card">
          <h2>Upload Waste Image</h2>
          <p>Choose a photo of the waste item.</p>

          <input
            type="file"
            id="waste-image"
            accept="image/*"
            onChange={handleImageUpload}
          />

          <label htmlFor="waste-image" className="upload-button">
            Choose Image
          </label>

          {error && <p className="error">{error}</p>}

          {image && (
            <div className="preview">
              <h3>Image Preview</h3>
              <img src={image} alt="Uploaded waste" />
              <button onClick={removeImage}>Remove Image</button>
            </div>
          )}
          <button onClick={sendImageToBackend}>
  Upload Image
</button>
        </section>

        <section className="upload-card">
          <h2>Identify Waste by Name</h2>

          <input
            type="text"
            placeholder="Example: plastic bottle"
            value={wasteName}
            onChange={(event) => setWasteName(event.target.value)}
          />

          <button onClick={handleClassification}>
            Classify Waste
          </button>

          {result && (
            <div className="result">
              <h3>Classification Result</h3>
              <p>Category: {result.name}</p>
              <p>Bin: {result.bin}</p>
              <p>{result.recommendation}</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
