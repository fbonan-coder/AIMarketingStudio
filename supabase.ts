import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useAuth } from '../AuthContext';

export default function LoginScreen() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const err = mode === 'login'
      ? await signIn(email, password)
      : await signUp(email, password);
    setLoading(false);
    if (err) setError(err);
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: '#fbf8f3',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: "'Inter', -apple-system, system-ui, sans-serif",
      fontSize: '14px',
    }}>
      <div style={{
        width: '100%',
        maxWidth: '400px',
        padding: '40px',
        background: '#fff',
        border: '1px solid #e0d6c4',
        borderRadius: '12px',
        boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
      }}>
        <div style={{ marginBottom: '32px', textAlign: 'center' }}>
          <div style={{
            width: '40px', height: '40px',
            background: '#B88C63',
            borderRadius: '10px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 12px',
            fontFamily: "'Playfair Display', serif",
            fontSize: '20px', fontWeight: '600', color: '#fff',
          }}>M</div>
          <h1 style={{ margin: 0, fontSize: '20px', fontWeight: '600', color: '#1a1817' }}>
            Marketing Studio
          </h1>
          <p style={{ margin: '4px 0 0', color: '#8a847e', fontSize: '13px' }}>
            {mode === 'login' ? 'Connectez-vous pour accéder à votre espace' : 'Créez votre compte'}
          </p>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '12px', fontWeight: '500', color: '#4a4541', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
              placeholder="you@example.com"
              style={{
                padding: '9px 12px',
                border: '1px solid #e0d6c4',
                borderRadius: '7px',
                fontSize: '14px',
                color: '#1a1817',
                background: '#fbf8f3',
                outline: 'none',
                transition: 'border-color 0.15s',
              }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <label style={{ fontSize: '12px', fontWeight: '500', color: '#4a4541', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Mot de passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              placeholder="••••••••"
              style={{
                padding: '9px 12px',
                border: '1px solid #e0d6c4',
                borderRadius: '7px',
                fontSize: '14px',
                color: '#1a1817',
                background: '#fbf8f3',
                outline: 'none',
              }}
            />
          </div>

          {error && (
            <div style={{
              padding: '9px 12px',
              background: 'rgba(184,92,58,0.08)',
              border: '1px solid rgba(184,92,58,0.2)',
              borderRadius: '7px',
              color: '#b85c3a',
              fontSize: '13px',
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: '4px',
              padding: '10px',
              background: loading ? '#c8a97a' : '#B88C63',
              color: '#fff',
              border: 'none',
              borderRadius: '7px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              transition: 'background 0.15s',
            }}
          >
            {loading && <Loader2 size={14} style={{ animation: 'spin 1s linear infinite' }} />}
            {mode === 'login' ? 'Connexion' : 'Créer le compte'}
          </button>
        </form>

        <p style={{ marginTop: '20px', textAlign: 'center', color: '#8a847e', fontSize: '13px' }}>
          {mode === 'login' ? "Pas encore de compte ? " : "Déjà un compte ? "}
          <button
            onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}
            style={{
              background: 'none', border: 'none', color: '#B88C63',
              fontWeight: '600', cursor: 'pointer', fontSize: '13px', padding: 0,
            }}
          >
            {mode === 'login' ? "S'inscrire" : 'Se connecter'}
          </button>
        </p>
      </div>
    </div>
  );
}
