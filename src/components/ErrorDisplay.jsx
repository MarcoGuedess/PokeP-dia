import React from 'react';

export function ErrorDisplay({ error, onRetry }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#2a1e12",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff2cc",
      }}
    >
      <div
        style={{
          backgroundColor: "#5a3d1e",
          padding: "32px",
          borderRadius: "20px",
          textAlign: "center",
          boxShadow: "0 0 20px rgba(255, 215, 0, 0.15)",
        }}
      >
        <p style={{ fontSize: "1.25rem", marginBottom: "16px" }}>
          ❌ {error}
        </p>
        <button
          onClick={onRetry}
          style={{
            padding: "8px 24px",
            backgroundColor: "#ffcf66",
            color: "#2a1e12",
            borderRadius: "12px",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Tentar Novamente
        </button>
      </div>
    </div>
  );
}