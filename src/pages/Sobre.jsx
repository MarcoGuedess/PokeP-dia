import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import '../styles/Sobre.css'

function Sobre() {
    const [form, setForm] = useState({ nome: "", email: "", mensagem: "" });

    const handleChangeForm = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const enviarEmail = (event) => {
        event.preventDefault();

        if (form.email === "" || form.mensagem === "" || form.nome === "") {
            alert("Informe todos os campos");
            return;
        }

        const templateParams = {
            title: "Email enviado pelo sistema",
            name: form.nome,
            message: form.mensagem,
            email: form.email,
        };

        emailjs
            .send("service_onkr9bv", "template_lru1ffi", templateParams, "8kvtbEWRcTH_aFHhe")
            .then(
                (response) => {
                    console.log("Email enviado com sucesso!", response.status, response.text);
                    alert("Email enviado com sucesso!");
                    setForm({ nome: "", email: "", mensagem: "" });
                },
                (error) => {
                    console.log("Erro ao enviar email:", error);
                    alert("Erro ao enviar email");
                }
            );
    };

    return (
        <div className="dashboard-container">
            <h1 className="titulo-login"> <img
                src="https://img.icons8.com/color/512/info.png"
                alt="Sobre"
                width={24}
                className="me-2"
              />Sobre</h1>
            <p style={{ textAlign: 'center', fontSize: '1.2rem', marginBottom: '30px', color: '#ffcf66' }}>
                Developer Front-end & Pokémon Trainer 🎮
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px', alignItems: 'start' }}>
                {/* Seção Sobre Mim */}
                <div>
                    <div className="info-principal">
                        <h2 style={{ color: '#ffcf66', fontSize: '1.8rem', marginBottom: '20px' }}>Sobre Mim</h2>
                        
                        <div style={{ textAlign: 'left', lineHeight: '1.6' }}>
                            <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
                                <span style={{ color: '#ffcf66', marginRight: '10px', fontSize: '1.2rem' }}>🎓</span>
                                <div>
                                    <strong>Formação:</strong> 5° Período de Sistemas de Informação<br />
                                    <small style={{ color: '#d7b97f' }}>Transferido do Granbery no 3° período</small>
                                </div>
                            </div>
                            

                            <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
                                <span style={{ color: '#ffcf66', marginRight: '10px', fontSize: '1.2rem' }}>💻</span>
                                <div>
                                    <strong>Profissão:</strong>  Aluno de Bacharelado em Sistemas de Informação (BSI) na UniAcademia.
                                </div>
                            </div>

                            <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
                                <span style={{ color: '#ffcf66', marginRight: '10px', fontSize: '1.2rem' }}>🏢</span>
                                <div>
                                    <strong>Experiência:</strong> Estagiário na Prefeitura
                                </div>
                            </div>

                            <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
                                <span style={{ color: '#ffcf66', marginRight: '10px', fontSize: '1.2rem' }}>📝</span>
                                <div>
                                    <strong>Matrícula:</strong> 0900065079
                                </div>
                            </div>

                             <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
                                <span style={{ color: '#ffcf66', marginRight: '10px', fontSize: '1.2rem' }}>📝</span>
                                <div>
                                    <strong>Nome:</strong> Marco Antônio Clemente Ribeiro Guedes
                                </div>
                            </div>

                            <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center' }}>
                                <span style={{ color: '#ffcf66', marginRight: '10px', fontSize: '1.2rem' }}>🎂</span>
                                <div>
                                    <strong>Idade:</strong> 20 anos
                                </div>
                            </div>
                        </div>

                        <div style={{ 
                            backgroundColor: '#ffcf66', 
                            color: '#2a1e12', 
                            padding: '15px', 
                            borderRadius: '15px', 
                            marginTop: '20px',
                            textAlign: 'center',
                            fontStyle: 'italic',
                            fontWeight: 'bold'
                        }}>
                            "Combinando código e criatividade para criar experiências incríveis na web!"
                        </div>
                    </div>

                    {/* Skills Section */}
                    <div className="pokemon-result">
                        <h3 style={{ color: '#ffcf66', textAlign: 'center' }}>Tecnologias & Habilidades</h3>
                        <div style={{ 
                            display: 'grid', 
                            gridTemplateColumns: 'repeat(3, 1fr)', 
                            gap: '10px',
                            marginTop: '15px'
                        }}>
                            {['React', 'JavaScript', 'HTML/CSS', 'Bootstrap', 'Git', 'Node.js'].map((skill) => (
                                <div key={skill} className="btn" style={{ 
                                    textAlign: 'center',
                                    fontSize: '0.9rem',
                                    padding: '8px'
                                }}>
                                    {skill}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Pokémon Theme Section */}
                    <div style={{
                        background: 'linear-gradient(135deg, #ef4444 0%, #f59e0b 100%)',
                        padding: '20px',
                        borderRadius: '20px',
                        marginTop: '20px',
                        color: 'white',
                        textAlign: 'center',
                        boxShadow: '0 0 20px rgba(255, 215, 0, 0.3)'
                    }}>
                        <h3 style={{ marginBottom: '15px', fontSize: '1.5rem' }}>🎮 Pokémon Trainer</h3>
                        <p style={{ marginBottom: '15px', lineHeight: '1.5' }}>
                            Assim como um treinador Pokémon coleciona e treina seus companheiros, 
                            eu coleciono conhecimentos em tecnologia e treino minhas habilidades 
                            de programação todos os dias!
                        </p>
                        <div style={{ fontSize: '2rem', letterSpacing: '10px' }}>
                            ⚡🔥💧🌿
                        </div>
                    </div>
                </div>

                {/* Formulário de Contato */}
                <div className="form-box">
                    <h2 style={{ color: '#2a1e12', textAlign: 'center', marginBottom: '20px', fontSize: '1.8rem' }}>
                        💬 Entre em Contato
                    </h2>
                    
                    <form onSubmit={enviarEmail}>
                        <div className="form-group">
                            <label className="form-text">Nome Completo</label>
                            <input
                                type="text"
                                name="nome"
                                value={form.nome}
                                onChange={handleChangeForm}
                                placeholder="Seu nome completo"
                                className="form-control"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-text">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChangeForm}
                                placeholder="seu.email@exemplo.com"
                                className="form-control"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-text">Mensagem</label>
                            <textarea
                                name="mensagem"
                                value={form.mensagem}
                                onChange={handleChangeForm}
                                placeholder="Escreva sua mensagem aqui..."
                                rows={5}
                                className="form-control"
                                style={{ resize: 'vertical', minHeight: '120px' }}
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            className="btn"
                            style={{ 
                                width: '100%', 
                                padding: '12px',
                                fontSize: '1.1rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '8px'
                            }}
                        >
                            📧 Enviar Mensagem
                        </button>
                    </form>

                    <div style={{ 
                        marginTop: '20px', 
                        paddingTop: '20px', 
                        borderTop: '2px solid #5a3d1e',
                        textAlign: 'center'
                    }}>
                        <p className="form-text" style={{ fontSize: '0.9rem' }}>
                            Respondo todas as mensagens em até 24 horas! 🚀
                        </p>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="custom-footer" style={{ marginTop: '40px' }}>
                <p>
                    Feito com ❤️ por Marco Antônio • Desenvolvedor apaixonado por tecnologia e Pokémon
                </p>
            </div>

            {/* CSS Personalizado */}
            <style jsx>{`
                @media (max-width: 768px) {
                    .dashboard-container {
                        margin: 20px;
                        padding: 20px;
                    }
                    
                    .dashboard-container > div[style*="grid-template-columns"] {
                        grid-template-columns: 1fr !important;
                        gap: 20px !important;
                    }
                    
                    .titulo-login {
                        font-size: 1.5rem !important;
                    }
                }
                
                .form-control:focus {
                    outline: none;
                    border-color: #ffcf66 !important;
                    box-shadow: 0 0 10px rgba(255, 207, 102, 0.3);
                }
                
                .btn:active {
                    transform: translateY(2px);
                }
                
                .info-principal:hover,
                .pokemon-result:hover,
                .form-box:hover {
                    transform: translateY(-2px);
                    transition: all 0.3s ease;
                }
            `}</style>
        </div>
    );
}

export default Sobre;