import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import '../App.css';

const Admin = () => {
    const [user, setUser] = useState(null); // Agora guardamos o utilizador real
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [carregando, setCarregando] = useState(false);

    // Estados do Formulário de Postagem
    const [titulo, setTitulo] = useState('');
    const [descricao, setDescricao] = useState('');
    const [comentario, setComentario] = useState('');
    const [foto, setFoto] = useState(null);

    // VERIFICAR SE JÁ ESTÁ LOGADO (Para não pedir senha toda hora)
    useEffect(() => {
        const session = supabase.auth.getSession();
        setUser(session?.user ?? null);

        const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        return () => authListener.subscription.unsubscribe();
    }, []);

    // FUNÇÃO DE LOGIN REAL (Segurança de Backend)
    const handleLogin = async (e) => {
        e.preventDefault();
        setCarregando(true);
        
        const { error } = await supabase.auth.signInWithPassword({
            email: email,
            password: senha,
        });

        if (error) {
            alert("Erro no login: " + error.message);
        }
        setCarregando(false);
    };

    // FUNÇÃO DE LOGOUT
    const handleLogout = async () => {
        await supabase.auth.signOut();
        setUser(null);
    };

    // --- LOGICA DE POSTAGEM (Igual à anterior) ---
    const publicarAcontecimento = async (e) => {
        e.preventDefault();
        if (!foto) return alert("Selecione uma foto!");
        setCarregando(true);

        try {
            const nomeArquivo = `${Date.now()}_${foto.name}`;
            const { data: uploadData, error: uploadError } = await supabase.storage
                .from('galeria-escola')
                .upload(nomeArquivo, foto);

            if (uploadError) throw uploadError;

            const { data: urlData } = supabase.storage.from('galeria-escola').getPublicUrl(nomeArquivo);

            const { error: insertError } = await supabase
                .from('acontecimentos')
                .insert([{ titulo, descricao, comentario, imagem_url: urlData.publicUrl }]);

            if (insertError) throw insertError;

            alert("Publicado com sucesso!");
            setTitulo(''); setDescricao(''); setComentario('');
        } catch (error) {
            alert(error.message);
        } finally {
            setCarregando(false);
        }
    };

    // TELA DE LOGIN (Se não houver utilizador autenticado)
    if (!user) {
        return (
            <div className="admin-login-container">
                <form className="login-card" onSubmit={handleLogin}>
                    <h2>🔐 Acesso Restrito</h2>
                    <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} required />
                    <input type="password" placeholder="Senha" onChange={e => setSenha(e.target.value)} required />
                    <button type="submit" className="cta-button" disabled={carregando}>
                        {carregando ? "A verificar..." : "Entrar no Sistema"}
                    </button>
                </form>
            </div>
        );
    }

    // TELA DO PAINEL (Se o utilizador for o Admin logado)
    return (
        <div className="admin-dashboard">
             <div className="form-card">
                <header style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
                    <h2>Nova Publicação</h2>
                    <button onClick={handleLogout} style={{color: 'red', cursor: 'pointer', border: 'none', background: 'none'}}>Sair</button>
                </header>
                
                <form onSubmit={publicarAcontecimento} className="post-form">
                    <input type="text" placeholder="Título" value={titulo} onChange={e => setTitulo(e.target.value)} required />
                    <textarea placeholder="Descrição" value={descricao} onChange={e => setDescricao(e.target.value)} required />
                    <input type="text" placeholder="Comentário da Foto" value={comentario} onChange={e => setComentario(e.target.value)} required />
                    <input type="file" accept="image/*" onChange={e => setFoto(e.target.files[0])} required />
                    
                    <button type="submit" className="cta-button" disabled={carregando}>
                        {carregando ? "Processando..." : "Publicar Agora"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Admin;