// ViewerPage.jsx
import React from "react";

function ViewerPage({ files, selectedFileId, setSelectedFileId }) {
  const selectedFile = files.find((file) => file.id === selectedFileId) || files[0];

  return (
    <div
      style={{
        MinHeight: "100vh",
        Display: "grid",
        gridTemplateColumns: "30% 70%",
        background: "linear-gradient(135deg, #0d0711, #160d1c 45%, #110913)",
      }}
    >
      <div
        style={{
          borderRight: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(255,255,255,0.03)",
          padding: "24px 18px",
          overflow: "hidden",
        }}
      >
        <div>
          <div className="app-name left">File Management</div>
          <h2 style={{ margin: "0 0 6px", fontSize: "24px" }}>Recent Files</h2>
          <p style={{ margin: "0 0 18px", color: "rgba(255,255,255,0.6)" }}>
            Previously accessed files
          </p>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            maxHeight: "calc(100vh - 140px)",
            overflowY: "auto",
          }}
        >
          {files.length === 0 ? (
            <div className="empty-box">No files accessed yet.</div>
          ) : (
            files.map((file) => (
              <button
                key={file.id}
                onClick={() => setSelectedFileId(file.id)}
                style={{
                  width: "100%",
                  display: "flex",
                  gap: "12px",
                  alignItems: "center",
                  padding: "14px",
                  borderRadius: "18px",
                  border:
                    selectedFile?.id === file.id
                      ? "1px solid rgba(192,132,252,0.45)"
                      : "1px solid rgba(255,255,255,0.08)",
                  background:
                    selectedFile?.id === file.id
                      ? "rgba(168,85,247,0.14)"
                      : "rgba(255,255,255,0.04)",
                  color: "white",
                  cursor: "pointer",
                  textAlign: "left",
                }}
              >
                <div
                  style={{
                    minWidth: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    display: "grid",
                    placeItems: "center",
                    background: "linear-gradient(135deg, #8b5cf6, #a855f7)",
                    fontSize: "12px",
                    fontWeight: 800,
                  }}
                >
                  {file.type.replace(".", "").toUpperCase()}
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <strong>{file.name}</strong>
                  <span style={{ color: "rgba(255,255,255,0.55)", fontSize: "12px" }}>
                    {file.openedAt}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      <div
        style={{
          padding: "28px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <h1 style={{ margin: 0, fontSize: "28px" }}>
            {selectedFile ? selectedFile.name : "No file selected"}
          </h1>
          <span
            style={{
              padding: "8px 14px",
              borderRadius: "999px",
              background: "rgba(168,85,247,0.16)",
              color: "#e9d5ff",
              fontSize: "12px",
              fontWeight: 800,
            }}
          >
            {selectedFile ? selectedFile.type.replace(".", "").toUpperCase() : "FILE"}
          </span>
        </div>

        <div
          style={{
            flex: 1,
            borderRadius: "28px",
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
            padding: "24px",
            overflow: "auto",
            animation: "fadeUp .5s ease",
          }}
        >
          {selectedFile ? (
            <pre
              style={{
                margin: 0,
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                lineHeight: 1.7,
                color: "#f5f3ff",
                fontFamily: "Consolas, monospace",
                fontSize: "15px",
              }}
            >
              {selectedFile.content}
            </pre>
          ) : (
            <div className="empty-box">Select a file from the left panel.</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ViewerPage;
