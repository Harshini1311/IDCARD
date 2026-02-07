import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { Shield, Mail, Lock, Loader2 } from 'lucide-react';

export default function Auth({ onLogin }) {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSignUp, setIsSignUp] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    const handleAuth = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');

        try {
            if (isSignUp) {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                });
                if (error) throw error;
                setMessage('Registration successful! Please check your email for verification to log in (or just log in if email confirmation is disabled).');
                // Auto-login logic could go here if confirmation isn't required
            } else {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                });
                if (error) throw error;
                // Session handling is usually done via onAuthStateChange listener in parent,
                // but we can also trigger callback here if needed.
            }
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'var(--color-background)',
            padding: '20px'
        }}>
            <div style={{
                background: 'var(--color-surface)',
                padding: '2.5rem',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-lg)',
                width: '100%',
                maxWidth: '420px',
                textAlign: 'center'
            }}>
                <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '64px',
                    height: '64px',
                    background: 'var(--color-primary)',
                    borderRadius: '16px',
                    marginBottom: '1.5rem',
                    color: 'white'
                }}>
                    <Shield size={32} />
                </div>

                <h2 style={{ marginBottom: '0.5rem', color: 'var(--color-primary)' }}>
                    {isSignUp ? 'Create Account' : 'Welcome Back'}
                </h2>
                <p style={{ color: 'var(--color-secondary)', marginBottom: '2rem' }}>
                    {isSignUp ? 'Sign up to create your ID cards' : 'Sign in to access your dashboard'}
                </p>

                {error && (
                    <div style={{
                        background: '#fee2e2',
                        color: '#ef4444',
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        marginBottom: '1.5rem',
                        fontSize: '0.875rem'
                    }}>
                        {error}
                    </div>
                )}

                {message && (
                    <div style={{
                        background: '#dcfce7',
                        color: '#166534',
                        padding: '0.75rem',
                        borderRadius: 'var(--radius-md)',
                        marginBottom: '1.5rem',
                        fontSize: '0.875rem'
                    }}>
                        {message}
                    </div>
                )}

                <form onSubmit={handleAuth}>
                    <div className="form-group" style={{ textAlign: 'left' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <Mail size={14} /> Email
                        </label>
                        <input
                            type="email"
                            className="form-control"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group" style={{ textAlign: 'left' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <Lock size={14} /> Password
                        </label>
                        <input
                            type="password"
                            className="form-control"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-block"
                        disabled={loading}
                        style={{ marginTop: '1rem', height: '48px' }}
                    >
                        {loading ? (
                            <Loader2 className="animate-spin" />
                        ) : (
                            isSignUp ? 'Sign Up' : 'Sign In'
                        )}
                    </button>
                </form>

                <div style={{ marginTop: '1.5rem', fontSize: '0.9rem', color: 'var(--color-secondary)' }}>
                    {isSignUp ? 'Already have an account? ' : "Don't have an account? "}
                    <button
                        onClick={() => setIsSignUp(!isSignUp)}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--color-accent)',
                            fontWeight: 600,
                            padding: 0,
                            textDecoration: 'underline'
                        }}
                    >
                        {isSignUp ? 'Sign In' : 'Sign Up'}
                    </button>
                </div>
            </div>
        </div>
    );
}
