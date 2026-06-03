// App.jsx
import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UploadPage from "./UploadPage";
import ViewerPage from "./ViewerPage";

function App() {
  const [files, setFiles] = useState([]);
  const [selectedFileId, setSelectedFileId] = useState(null);

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Inter, Arial, sans-serif;
          background: linear-gradient(135deg, #0d0711, #1a1021 45%, #120914);
          color: white;
        }

        .app-name {
          font-size: 20px;
          font-weight: 800;
          color: #f6eefe;
          margin-bottom: 18px;
          text-align: center;
          letter-spacing: .4px;
        }

        .app-name.left {
          text-align: left;
          margin-bottom: 10px;
        }

        .alert {
          margin-top: 16px;
          padding: 14px 16px;
          border-radius: 16px;
          font-weight: 700;
          text-align: center;
        }

        .alert.success {
          background: rgba(34,197,94,0.14);
          color: #86efac;
          border: 1px solid rgba(34,197,94,0.35);
        }

        .alert.error {
          background: rgba(239,68,68,0.14);
          color: #fca5a5;
          border: 1px solid rgba(239,68,68,0.35);
        }

        .primary-btn,
        .secondary-btn {
          border: none;
          border-radius: 16px;
          padding: 14px 18px;
          font-size: 15px;
          font-weight: 700;
          cursor: pointer;
          transition: transform .2s ease, opacity .2s ease, box-shadow .2s ease;
        }

        .primary-btn {
          background: linear-gradient(90deg, #2563eb, #4f46e5);
          color: white;
          box-shadow: 0 14px 28px rgba(37,99,235,0.25);
        }

        .secondary-btn {
          background: rgba(255,255,255,0.08);
          color: white;
        }

        .primary-btn:hover,
        .secondary-btn:hover {
          transform: translateY(-2px);
        }

        .primary-btn:disabled {
          opacity: .45;
          cursor: not-allowed;
        }

        .empty-box {
          padding: 24px;
          border-radius: 18px;
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.65);
          text-align: center;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <UploadPage
                files={files}
                setFiles={setFiles}
                setSelectedFileId={setSelectedFileId}
              />
            }
          />
          <Route
            path="/viewer"
            element={
              <ViewerPage
                files={files}
                selectedFileId={selectedFileId}
                setSelectedFileId={setSelectedFileId}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
