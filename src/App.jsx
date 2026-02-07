import React, { useState, useRef, useEffect } from 'react';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { Download, Shield, LogOut, Save, ArrowLeft } from 'lucide-react';
import { supabase } from './supabaseClient';
import Auth from './components/Auth';
import InputForm from './components/InputForm';
import CardPreview from './components/CardPreview';
import Dashboard from './components/Dashboard';

const INITIAL_DATA = {
  fullName: '',
  role: '',
  idNumber: '',
  dob: '',
  phone: '',
  address: '',
  photo: null,
  showBarcode: true
};

function App() {
  const [session, setSession] = useState(null);
  const [data, setData] = useState(INITIAL_DATA);
  const [history, setHistory] = useState([]);
  const [view, setView] = useState('dashboard'); // 'dashboard' | 'editor'
  const cardRef = useRef(null);
  const [scale, setScale] = useState(0.6);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) fetchHistory(session.user.id);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session) fetchHistory(session.user.id);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchHistory = async (userId) => {
    const { data, error } = await supabase
      .from('id_cards')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) console.error('Error fetching history:', error);
    else setHistory(data || []);
  };

  const handleCreateNew = () => {
    setData(INITIAL_DATA);
    setView('editor');
  };

  const handleEditCard = (cardItem) => {
    setData(cardItem.content);
    setView('editor');
  };

  const handleDeleteCard = async (id) => {
    if (!window.confirm('Are you sure you want to delete this card?')) return;
    const { error } = await supabase.from('id_cards').delete().eq('id', id);
    if (!error) {
      if (session) fetchHistory(session.user.id);
    }
  };

  const handleSave = async () => {
    if (!session) return;
    const { error } = await supabase.from('id_cards').insert({
      user_id: session.user.id,
      content: data
    });
    if (error) {
      alert('Error saving card: ' + error.message);
    } else {
      alert('Card saved! Returning to Dashboard.');
      await fetchHistory(session.user.id);
      setView('dashboard');
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  // ... (PDF Export Logic remains same)
  const handleExportPDF = async () => {
    if (!cardRef.current) return;
    try {
      const originalElement = cardRef.current;
      const clone = originalElement.cloneNode(true);
      const container = document.createElement('div');
      container.style.position = 'fixed';
      container.style.top = '-10000px';
      container.style.left = '-10000px';
      container.style.zIndex = '-1000';
      container.appendChild(clone);
      document.body.appendChild(container);

      const canvas = await html2canvas(clone, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
        logging: false,
        onclone: (doc) => {
          const element = doc.getElementById('id-card-element');
          if (element) {
            element.style.letterSpacing = 'normal';
          }
          const allText = doc.querySelectorAll('*');
          allText.forEach(el => {
            el.style.fontVariantLigatures = 'none';
            el.style.letterSpacing = 'normal';
          });
        }
      });

      document.body.removeChild(container);
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: [85.6, 53.98]
      });

      pdf.addImage(imgData, 'PNG', 0, 0, 85.6, 53.98);
      pdf.save(`ID-${data.idNumber || 'Card'}.pdf`);
    } catch (err) {
      console.error('Export failed', err);
      alert('Failed to export PDF.');
    }
  };

  // ... (Scale Logic remains same)
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) setScale(0.32);
      else if (width < 1024) setScale(0.45);
      else if (width < 1400) setScale(0.5);
      else setScale(0.6);
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update Data Helper
  const handleUpdate = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }));
  };
  const handlePhotoChange = (file) => {
    const reader = new FileReader();
    reader.onloadend = () => setData(prev => ({ ...prev, photo: reader.result }));
    reader.readAsDataURL(file);
  };
  const handleReset = () => {
    if (window.confirm('Clear all data?')) setData(INITIAL_DATA);
  };


  if (!session) {
    return <Auth />;
  }

  // View Switcher
  if (view === 'dashboard') {
    return (
      <Dashboard
        history={history}
        onCreateNew={handleCreateNew}
        onEdit={handleEditCard}
        onDelete={handleDeleteCard}
        onSignOut={handleSignOut}
      />
    );
  }

  return (
    <div className="container">
      <header className="header" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={() => setView('dashboard')}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              color: 'var(--color-secondary)'
            }}
          >
            <ArrowLeft size={24} />
          </button>
          <div style={{ background: 'var(--color-primary)', padding: 8, borderRadius: 8, display: 'flex' }}>
            <Shield color="white" size={24} />
          </div>
          <h1>Editor</h1>
        </div>
        <button onClick={handleSignOut} className="btn btn-secondary" style={{ padding: '0.5rem' }}>
          <LogOut size={18} />
        </button>
      </header>

      <div className="main-content">
        <div className="left-panel">
          <InputForm
            data={data}
            onChange={handleUpdate}
            onPhotoChange={handlePhotoChange}
            onReset={handleReset}
          />
          <div style={{ marginTop: '1rem' }}>
            <button onClick={handleSave} className="btn btn-primary btn-block" style={{ background: 'var(--color-secondary)' }}>
              <Save size={18} style={{ marginRight: 8 }} /> Save Card
            </button>
          </div>
        </div>

        <div className="right-panel preview-panel">
          <div className="preview-header">
            <h3 className="preview-title">Live Preview</h3>
            <button className="btn btn-primary" onClick={handleExportPDF}>
              <Download size={18} /> Export PDF
            </button>
          </div>

          <div style={{
            background: '#e2e8f0',
            borderRadius: 24,
            padding: '2rem 1rem',
            display: 'flex',
            justifyContent: 'center',
            boxShadow: 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)'
          }}>
            <CardPreview ref={cardRef} data={data} scale={scale} elementId="editor-preview" />
          </div>

          <div style={{ textAlign: 'center', marginTop: '1rem', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
            Preview is scaled for display. Exported PDF will be high quality (300 DPI).
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
