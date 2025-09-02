import React from 'react';
import { PuffLoader } from 'react-spinners';

const PokeballLoader = () => {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#1a1a2e',
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      zIndex: 9999
    }}>
      {/* PuffLoader como efeito de fundo */}
      <div style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 1,
        opacity: 0.3
      }}>
        <PuffLoader 
          color="#ff6b6b" 
          size={200} 
          speedMultiplier={0.8}
        />
      </div>

      <div style={{
        position: 'relative',
        width: '100px',
        height: '100px',
        margin: '80px 20px 20px 20px',
        zIndex: 2,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }}>
        {/* Pokeball */}
        <div style={{
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #ff6b6b 0%, #ff6b6b 49%, #333 49%, #333 51%, #f0f0f0 51%, #f0f0f0 100%)',
          border: '4px solid #333',
          position: 'relative',
          animation: 'spin 1s linear infinite',
          boxShadow: '0 0 20px rgba(255, 107, 107, 0.5)'
        }}>
          {/* Centro da Pokeball */}
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '25px',
            height: '25px',
            borderRadius: '50%',
            backgroundColor: '#f0f0f0',
            border: '3px solid #333',
            boxShadow: 'inset 0 0 5px rgba(0,0,0,0.3)'
          }}>
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '10px',
              height: '10px',
              borderRadius: '50%',
              backgroundColor: '#333'
            }}></div>
          </div>
        </div>
      </div>
      
      <div style={{
        color: '#ffcf66',
        fontSize: '18px',
        fontWeight: 'bold',
        marginTop: '20px',
        textShadow: '1px 1px 2px rgba(0,0,0,0.8)',
        animation: 'pulse 1.5s ease-in-out infinite',
        zIndex: 2,
        position: 'relative'
      }}>
        Carregando...
      </div>
      
      <div style={{
        display: 'flex',
        gap: '8px',
        marginTop: '15px',
        zIndex: 2,
        position: 'relative'
      }}>
        {[0, 1, 2].map(i => (
          <div
            key={i}
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: '#ffcf66',
              animation: `bounce 1.4s ease-in-out ${i * 0.16}s infinite both`
            }}
          ></div>
        ))}
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.6; }
        }
        
        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
          }
          40% {
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
};

export default PokeballLoader;