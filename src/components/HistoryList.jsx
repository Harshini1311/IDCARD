import React from 'react';
import { Trash2, Clock, ChevronRight } from 'lucide-react';

export default function HistoryList({ history, onLoad, onDelete }) {
    if (!history || history.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--color-text-muted)' }}>
                <Clock size={48} opacity={0.2} style={{ marginBottom: '1rem' }} />
                <p>No saved cards yet</p>
            </div>
        );
    }

    return (
        <div className="history-list" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {history.map((item) => (
                <div
                    key={item.id}
                    style={{
                        background: 'var(--color-surface)',
                        padding: '1rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--color-border)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '1rem'
                    }}
                >
                    <div
                        onClick={() => onLoad(item)}
                        style={{
                            flex: 1,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem'
                        }}
                    >
                        <div style={{
                            width: 40,
                            height: 40,
                            borderRadius: '50%',
                            background: '#f1f5f9',
                            overflow: 'hidden',
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '10px'
                        }}>
                            {item.content.photo ? (
                                <img src={item.content.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            ) : (
                                'IMG'
                            )}
                        </div>
                        <div>
                            <div style={{ fontWeight: 600, color: 'var(--color-primary)' }}>
                                {item.content.fullName || 'Unnamed'}
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                                {item.content.role || 'No Role'}
                            </div>
                        </div>
                    </div>

                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onDelete(item.id);
                        }}
                        style={{
                            background: 'none',
                            border: 'none',
                            color: 'var(--color-text-muted)',
                            padding: '0.5rem',
                            cursor: 'pointer',
                            transition: 'color 0.2s'
                        }}
                        className="btn-delete"
                    >
                        <Trash2 size={16} />
                    </button>
                </div>
            ))}
        </div>
    );
}
