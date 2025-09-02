import React from 'react';

const LoadingErrorHandler = ({ loading, error, loadingMessage = "Carregando..." }) => {
  if (loading) {
    return (
      <div className="loading-container">
        <p>{loadingMessage}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p style={{ color: "red" }}>{error}</p>
      </div>
    );
  }

  return null;
};

export default LoadingErrorHandler;