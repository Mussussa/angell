import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import '../App.css';

const Admin = () => {
    const [user, setUser] = useState(null);
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [carregando, setCarregando] = useState(false);

    // Estados do Formulário e Lista
    const [titulo, setTitulo] = useState('');
    const [descricao, setDescricao] = useState('');
    const [comentario, setComentario] = useState('');
    const [foto, setFoto] = useState(null);
    const [postagens, setPostagens] = useState([]);

    useEffect(() => {
        const checkSession = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            setUser(session?.user ?? null);
            if (session) buscarPostagens();
        };

        checkSession();

        const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
            if (session) buscarPostagens();
        });

        return () => authListener.subscription.unsubscribe();
    }, []);

    // BUSCAR POSTAGENS PARA GERENCIAR
    const buscarPostagens = async () => {
        const { data, error } = await supabase
            .from('acontecimentos')
            .select('*')
            .order('id', { ascending: false });
        if (!error) setPostagens(data);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setCarregando(true);
        const { error } = await supabase.auth.signInWithPassword({ email, password: senha });
        if (error) alert("Erro: " + error.message);
        setCarregando(false);
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        setUser(null);
    };

    const publicarAcontecimento = async (e) => {
        e.preventDefault();
        if (!foto) return alert("Selecione uma foto!");
        setCarregando(true);

        try {
            const nomeArquivo = `${Date.now()}_${foto.name}`;
            const { error: uploadError } = await supabase.storage
                .from('galeria-escola')
                .upload(nomeArquivo, foto);

            if (uploadError) throw uploadError;

            const { data: urlData } = supabase.storage.from('galeria-escola').getPublicUrl(nomeArquivo);

            const { error: insertError } = await supabase
                .from('acontecimentos')
                .insert([{ titulo, descricao, comentario, imagem_url: urlData.publicUrl }]);

            if (insertError) throw insertError;

            alert("Publicado com sucesso! ✨");
            setTitulo(''); setDescricao(''); setComentario(''); setFoto(null);
            buscarPostagens(); // Atualiza a lista abaixo
        } catch (error) {
            alert(error.message);
        } finally {
            setCarregando(false);
        }
    };

    // FUNÇÃO PARA DELETAR POSTAGEM
    const deletarPostagem = async (id, imagemUrl) => {
        if (!window.confirm("Tem certeza que deseja apagar esta postagem? 😢")) return;

        try {
            // 1. Deletar do Banco de Dados
            const { error: dbError } = await supabase
                .from('acontecimentos')
                .delete()
                .eq('id', id);

            if (dbError) throw dbError;

            // 2. Opcional: Deletar a imagem do Storage (ajuste o caminho se necessário)
            const nomeArquivo = imagemUrl.split('/').pop();
            await supabase.storage.from('galeria-escola').remove([nomeArquivo]);

            alert("Removido com sucesso!");
            buscarPostagens();
        } catch (error) {
            alert("Erro ao deletar: " + error.message);
        }
    };

    if (!user) {
        return (
            <div className="admin-login-container">
                <form className="login-card" onSubmit={handleLogin}>
                    <h2>🔐 Acesso Angell School</h2>
                    <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} required />
                    <input type="password" placeholder="Senha" onChange={e => setSenha(e.target.value)} required />
                    <button type="submit" className="cta-button" disabled={carregando}>
                        {carregando ? "A verificar..." : "Entrar no Sistema"}
                    </button>
                </form>
            </div>
        );
    }

    return (
        <div className="admin-dashboard">
            {/* FORMULÁRIO DE POSTAGEM */}
            <div className="form-card">
                <header style={{display: 'flex', justifyContent: 'space-between', marginBottom: '20px'}}>
                    <h2>Nova Publicação</h2>
                    <button onClick={handleLogout} className="btn-logout">Sair</button>
                </header>
                
                <form onSubmit={publicarAcontecimento} className="post-form">
                    <input type="text" placeholder="Título" value={titulo} onChange={e => setTitulo(e.target.value)} required />
                    <textarea placeholder="Descrição" value={descricao} onChange={e => setDescricao(e.target.value)} required />
                    <input type="text" placeholder="Comentário da Foto" value={comentario} onChange={e => setComentario(e.target.value)} required />
                    <input type="file" accept="image/*" onChange={e => setFoto(e.target.files[0])} />
                    
                    <button type="submit" className="cta-button" disabled={carregando}>
                        {carregando ? "Processando..." : "Publicar Agora"}
                    </button>
                </form>
            </div>

            {/* LISTA DE GERENCIAMENTO (DELETE) */}
            <div className="form-card" style={{marginTop: '30px'}}>
                <h3>Gerenciar Galeria</h3>
                <div className="admin-manage-list">
                    {postagens.map(post => (
                        <div key={post.id} className="admin-item">
                            <img src={post.imagem_url} alt={post.titulo} />
                            <div className="admin-item-info">
                                <strong>{post.titulo}</strong>
                                <button 
                                    onClick={() => deletarPostagem(post.id, post.imagem_url)}
                                    className="btn-delete"
                                >
                                    Excluir
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Admin;