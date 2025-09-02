import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PokeballLoader from '../styles/Loading'

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmSenha, setConfirmSenha] = useState('');
  const [nome, setNome] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [accounts, setAccounts] = useState([
    { email: 'teste@email.com', senha: '123', nome: 'Usuário Teste' }
  ]);
  const navigate = useNavigate(); // Agora está ativo

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    
    const user = accounts.find(acc => acc.email === email && acc.senha === senha);
    
    if (user) {
      setIsLoading(true);
      setTimeout(() => {
        localStorage.setItem('user', JSON.stringify({ email, nome: user.nome }));
        navigate('/dashboard'); // Agora está funcionando
      }, 3000);
    } else {
      setError('Email ou senha inválidos');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validações
    if (!nome.trim()) {
      setError('Nome é obrigatório');
      return;
    }

    if (senha.length < 3) {
      setError('Senha deve ter pelo menos 3 caracteres');
      return;
    }

    if (senha !== confirmSenha) {
      setError('Senhas não coincidem');
      return;
    }

    if (accounts.find(acc => acc.email === email)) {
      setError('Email já cadastrado');
      return;
    }

    // Cadastro bem-sucedido
    const newAccount = { email, senha, nome };
    setAccounts([...accounts, newAccount]);
    setSuccess('Conta criada com sucesso! Faça login para continuar.');
    
    // Limpar campos e voltar para login
    setTimeout(() => {
      setEmail('');
      setSenha('');
      setConfirmSenha('');
      setNome('');
      setSuccess('');
      setIsRegisterMode(false);
    }, 2000);
  };

  const toggleMode = () => {
    setIsRegisterMode(!isRegisterMode);
    setError('');
    setSuccess('');
    setEmail('');
    setSenha('');
    setConfirmSenha('');
    setNome('');
  };

  if (isLoading) return <PokeballLoader />;

  return (
    <div className="login-background">
      <div className="login-container">
        {/* Header com ícone Pokéball */}
        <div style={{ textAlign: 'center', marginBottom: '30px' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '80px',
            height: '80px',
            backgroundColor: '#ffcf66',
            borderRadius: '50%',
            marginBottom: '20px',
            boxShadow: '0 0 20px rgba(255, 207, 102, 0.5)',
            position: 'relative'
          }}>
            <div style={{
              width: '48px',
              height: '48px',
              backgroundColor: '#fff2cc',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div style={{
                width: '24px',
                height: '24px',
                backgroundColor: '#ffcf66',
                borderRadius: '50%'
              }}></div>
            </div>
          </div>
          <h2 className="titulo-login">
            {isRegisterMode ? 'Cadastro de Treinador' : 'Login de Treinador'}
          </h2>
          <p style={{ 
            color: '#fff2cc', 
            marginTop: '10px',
            textShadow: '1px 1px 2px rgba(0, 0, 0, 0.8)'
          }}>
            {isRegisterMode ? 'Torne-se um mestre Pokémon!' : 'Entre na sua jornada Pokémon'}
          </p>
        </div>

        <div>
          {isRegisterMode && (
            <div className="form-group">
              <input
                type="text"
                placeholder="Nome completo"
                className="form-control"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                required
                style={{
                  borderRadius: '15px',
                  padding: '12px 16px',
                  fontSize: '16px'
                }}
              />
            </div>
          )}

          <div className="form-group">
            <input
              type="email"
              placeholder="Email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                borderRadius: '15px',
                padding: '12px 16px',
                fontSize: '16px'
              }}
            />
          </div>

          <div className="form-group senha-wrapper" style={{ position: 'relative' }}>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Senha"
              className="form-control"
              value={senha}
              onChange={(e) => setSenha(e.target.value)}
              required
              style={{
                borderRadius: '15px',
                padding: '12px 16px',
                paddingRight: '50px',
                fontSize: '16px'
              }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: 'absolute',
                right: '15px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                fontSize: '20px',
                cursor: 'pointer',
                color: '#5a3d1e'
              }}
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>

          {isRegisterMode && (
            <div className="form-group">
              <input
                type="password"
                placeholder="Confirmar senha"
                className="form-control"
                value={confirmSenha}
                onChange={(e) => setConfirmSenha(e.target.value)}
                required
                style={{
                  borderRadius: '15px',
                  padding: '12px 16px',
                  fontSize: '16px'
                }}
              />
            </div>
          )}

          <button
            onClick={isRegisterMode ? handleRegister : handleLogin}
            className="btn btn-block"
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '18px',
              fontWeight: 'bold',
              marginTop: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}
          >
            {isRegisterMode ? '🔥 Criar Conta' : '⚡ Entrar'}
          </button>

          {error && (
            <div style={{
              backgroundColor: '#d32f2f',
              color: '#fff',
              padding: '12px',
              borderRadius: '15px',
              textAlign: 'center',
              marginTop: '15px',
              fontWeight: 'bold',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.5)',
              animation: 'shake 0.5s ease-in-out'
            }}>
              {error}
            </div>
          )}

          {success && (
            <div style={{
              backgroundColor: '#2e7d32',
              color: '#fff',
              padding: '12px',
              borderRadius: '15px',
              textAlign: 'center',
              marginTop: '15px',
              fontWeight: 'bold',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.5)',
              animation: 'pulse 1s ease-in-out infinite'
            }}>
              {success}
            </div>
          )}
        </div>

        {/* Toggle entre Login e Cadastro */}
        <div style={{ marginTop: '30px', textAlign: 'center' }}>
          <p style={{ 
            color: '#fff2cc',
            marginBottom: '10px',
            textShadow: '1px 1px 2px rgba(0, 0, 0, 0.8)'
          }}>
            {isRegisterMode ? 'Já tem uma conta?' : 'Não tem uma conta?'}
          </p>
          <button
            onClick={toggleMode}
            style={{
              background: 'none',
              border: 'none',
              color: '#ffcf66',
              fontWeight: 'bold',
              textDecoration: 'underline',
              cursor: 'pointer',
              fontSize: '16px',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.8)',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.color = '#f7b733';
              e.target.style.textDecoration = 'none';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = '#ffcf66';
              e.target.style.textDecoration = 'underline';
            }}
          >
            {isRegisterMode ? '🔄 Fazer Login' : '✨ Criar Conta'}
          </button>
        </div>

        {/* Conta de teste */}
        {!isRegisterMode && (
          <div style={{
            marginTop: '25px',
            padding: '20px',
            backgroundColor: 'rgba(255, 207, 102, 0.1)',
            borderRadius: '15px',
            border: '1px solid rgba(255, 207, 102, 0.3)',
            backdropFilter: 'blur(5px)'
          }}>
            <p style={{ 
              fontSize: '14px', 
              fontWeight: 'bold', 
              color: '#ffcf66',
              marginBottom: '8px',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.8)'
            }}>
              🧪 Conta de Teste:
            </p>
            <p style={{ 
              fontSize: '12px', 
              color: '#fff2cc',
              margin: '4px 0',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.8)'
            }}>
              Email: teste@email.com
            </p>
            <p style={{ 
              fontSize: '12px', 
              color: '#fff2cc',
              margin: '4px 0',
              textShadow: '1px 1px 2px rgba(0, 0, 0, 0.8)'
            }}>
              Senha: 123
            </p>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px); }
          75% { transform: translateX(5px); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default Login;