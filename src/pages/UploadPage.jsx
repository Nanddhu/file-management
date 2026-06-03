// UploadPage.jsx
import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = [".txt", ".doc", ".docx"];

function UploadPage({ files, setFiles, setSelectedFileId }) {
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [currentFile, setCurrentFile] = useState(null);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  const validateFile = (file) => {
    if (!file) return false;

    const lowerName = file.name.toLowerCase().trim();
    const extension = lowerName.slice(lowerName.lastIndexOf("."));

    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      setMessage("Only TXT, DOC, and DOCX files are allowed.");
      setMessageType("error");
      setCurrentFile(null);
      return false;
    }

    if (file.size > MAX_FILE_SIZE) {
      setMessage("File size must be below 5 MB.");
      setMessageType("error");
      setCurrentFile(null);
      return false;
    }

    const content =
      extension === ".txt"
        ? "This is a sample TXT file preview.\n\nYour uploaded text content can be shown here."
        : extension === ".doc"
          ? "Preview for DOC file.\n\nLegacy DOC preview content can be shown here."
          : "This is extracted preview text from the DOCX file.\n\nHeadings, paragraphs, and other extracted text can appear here.";
    
    const newFile = {
      id: Date.now(),
      name: file.name,
      size: file.size,
      type: extension,
      content,
      openedAt: new Date().toLocaleString(),
    };

    setCurrentFile(newFile);
    setMessage("Valid file selected.");
    setMessageType("success");
    return true;
  };
  #demo

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    validateFile(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    validateFile(file);
  };

  const handleNext = () => {
    if (!currentFile) return;

    setFiles([currentFile, ...files]);
    setSelectedFileId(currentFile.id);
    navigate("/viewer");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
      }}
    >
      <div
        style={{
          width: "min(100%, 560px)",
          padding: "28px",
          borderRadius: "32px",
          background: "rgba(20, 15, 24, 0.96)",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: "0 24px 80px rgba(0,0,0,0.4)",
          animation: "fadeUp .7s ease",
        }}
      >
        <div className="app-name">File Management</div>

        <input
          ref={inputRef}
          type="file"
          accept=".txt,.doc,.docx"
          style={{ display: "none" }}
          onChange={handleChange}
        />

        <div
          onClick={() => inputRef.current?.click()}
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          style={{
            minHeight: "420px",
            border: "2px dashed rgba(186, 140, 255, 0.7)",
            borderRadius: "28px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px",
            textAlign: "center",
            padding: "28px",
            cursor: "pointer",
            background: "radial-gradient(circle at top, rgba(168,85,247,0.12), rgba(255,255,255,0.02))",
            transform: dragging ? "translateY(-4px)" : "translateY(0)",
            boxShadow: dragging ? "0 18px 40px rgba(168,85,247,0.18)" : "none",
            transition: "all .25s ease",
          }}
        >
          <div
            style={{
              width: "170px",
              height: "150px",
              borderRadius: "30px",
              background: "linear-gradient(135deg, #8b5cf6, #a855f7, #c084fc)",
              display: "grid",
              placeItems: "center",
              boxShadow: "0 20px 40px rgba(168,85,247,0.32)",
              animation: "float 3s ease-in-out infinite",
            }}
          >
            <span style={{ fontSize: "58px", fontWeight: 700 }}>↑</span>
          </div>

          <h1 style={{ margin: "14px 0 4px", fontSize: "24px" }}>
            Choose a file or drag it here
          </h1>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.68)" }}>
            Accepted formats: .txt, .doc, .docx
          </p>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.68)" }}>
            Maximum size: 5 MB
          </p>

          {currentFile && (
            <div
              style={{
                marginTop: "12px",
                padding: "12px 18px",
                borderRadius: "999px",
                background: "rgba(255,255,255,0.08)",
                color: "#f4edff",
                fontWeight: 700,
              }}
            >
              {currentFile.name}
            </div>
          )}
        </div>

        {message && <div className={`alert ${messageType}`}>{message}</div>}

        <div style={{ marginTop: "18px", display: "flex", gap: "14px" }}>
          <button className="secondary-btn" onClick={() => inputRef.current?.click()}>
            Browse File
          </button>
          <button className="primary-btn" disabled={!currentFile} onClick={handleNext}>
            Next Page
          </button>
        </div>
      </div>
    </div>
  );
}

export default UploadPage;
