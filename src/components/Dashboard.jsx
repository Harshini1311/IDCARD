import React from 'react';
import CardPreview from './CardPreview';
import { Plus, Trash2, Edit2, Shield, LogOut } from 'lucide-react';

export default function Dashboard({ history, onCreateNew, onEdit, onDelete, onSignOut }) {
    return (
        <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
            {/* Header */}
            <header className="header" style={{
                background: '#fff',
                borderBottom: '1px solid #e2e8f0',
                padding: '1rem 2rem',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                position: 'sticky',
                top: 0,
                zIndex: 50
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{
                        background: '#0f172a', /* Brand Primary */
                        padding: '8px',
                        borderRadius: '8px',
                        display: 'flex',
                        color: 'white'
                    }}>
                        <Shield size={20} />
                    </div>
                    <h1 style={{ fontSize: '1.25rem', fontWeight: 700, color: '#0f172a' }}>ID Generator</h1>
                </div>

                <button
                    onClick={onSignOut}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.5rem 1rem',
                        border: '1px solid #e2e8f0',
                        borderRadius: '6px',
                        background: 'white',
                        color: '#64748b',
                        fontSize: '0.9rem',
                        cursor: 'pointer'
                    }}
                >
                    <LogOut size={16} /> Sign Out
                </button>
            </header>

            {/* Main Content */}
            <main style={{ maxWidth: '1400px', margin: '0 auto', padding: '2rem' }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    marginBottom: '2rem'
                }}>
                    <div>
                        <h2 style={{ fontSize: '2rem', fontWeight: 800, color: '#1e293b', marginBottom: '0.5rem' }}>Your ID Cards</h2>
                        <p style={{ color: '#64748b' }}>Manage and view your generated identity cards</p>
                    </div>

                    <button
                        onClick={onCreateNew}
                        className="btn btn-primary"
                        style={{
                            padding: '0.75rem 1.5rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            background: '#2563eb', /* Explicit Blue */
                            boxShadow: '0 4px 6px -1px rgba(37, 99, 235, 0.2)'
                        }}
                    >
                        <Plus size={20} /> Create New Card
                    </button>
                </div>

                {/* Grid */}
                {history && history.length > 0 ? (
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
                        gap: '2rem'
                    }}>
                        {history.map((item) => (
                            <div
                                key={item.id}
                                style={{
                                    background: 'white',
                                    borderRadius: '16px',
                                    overflow: 'hidden',
                                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
                                    border: '1px solid #f1f5f9',
                                    transition: 'transform 0.2s',
                                    position: 'relative',
                                    display: 'flex',
                                    flexDirection: 'column'
                                }}
                            >
                                {/* Visual Preview Container */}
                                {/* 
                    The CardPreview is fixed size ~1011px. 
                    We want it to fit in ~340px container. 
                    Scale approx = 340 / 1011 = 0.33
                */}
                                <div
                                    onClick={() => onEdit(item)}
                                    style={{
                                        background: '#f1f5f9',
                                        padding: '20px 0',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        overflow: 'hidden'
                                    }}
                                >
                                    <CardPreview
                                        data={item.content}
                                        scale={0.32}
                                        elementId={`card-${item.id}`} // Unique ID
                                    />
                                </div>

                                {/* Footer Info */}
                                <div style={{
                                    padding: '1.25rem',
                                    borderTop: '1px solid #f1f5f9',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    background: 'white'
                                }}>
                                    <div>
                                        <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#1e293b' }}>
                                            {item.content.fullName || 'Untitled Card'}
                                        </h3>
                                        <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: 2 }}>
                                            Created: {new Date(item.created_at).toLocaleDateString()}
                                        </p>
                                    </div>

                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onDelete(item.id);
                                        }}
                                        style={{
                                            padding: '8px',
                                            borderRadius: '8px',
                                            color: '#ef4444',
                                            background: '#fef2f2',
                                            border: 'none',
                                            cursor: 'pointer',
                                            transition: 'background 0.2s'
                                        }}
                                        title="Delete Card"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div style={{
                        textAlign: 'center',
                        padding: '4rem',
                        background: 'white',
                        borderRadius: '16px',
                        border: '2px dashed #e2e8f0'
                    }}>
                        <Shield size={48} color="#cbd5e1" style={{ marginBottom: '1rem' }} />
                        <h3 style={{ color: '#64748b' }}>No ID Cards Found</h3>
                        <button
                            onClick={onCreateNew}
                            style={{
                                marginTop: '1rem',
                                color: '#2563eb',
                                fontWeight: 600,
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer'
                            }}
                        >
                            Create your first card
                        </button>
                    </div>
                )}
            </main>
        </div>
    );
}
