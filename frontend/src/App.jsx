import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Layout, 
  Clock, 
  CheckCircle2, 
  X, 
  NotebookPen,
  Filter,
  AlertCircle
} from 'lucide-react';
import { getNotes, createNote, deleteNote } from './services/api';
import NoteCard from './components/NoteCard';
import './index.css';

const CATEGORIES = ['All', 'Personal', 'Work', 'Ideas', 'Other'];

function App() {
  const [notes, setNotes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newNote, setNewNote] = useState({ title: '', content: '', category: 'Personal' });
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const { data } = await getNotes();
      setNotes(data);
      setLoading(false);
      setError(null);
    } catch (error) {
      console.error('Error fetching notes:', error);
      setError('Could not connect to the server. Check your connection.');
      setLoading(false);
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    try {
      await createNote(newNote);
      setNewNote({ title: '', content: '', category: 'Personal' });
      setIsModalOpen(false);
      fetchNotes();
    } catch (error) {
      console.error('Error adding note:', error);
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      setNotes(notes.filter(n => n._id !== id)); // Optimistic update
      await deleteNote(id);
    } catch (error) {
      console.error('Error deleting note:', error);
      fetchNotes(); // Revert on error
    }
  };

  const filteredNotes = useMemo(() => {
    return notes.filter(note => {
      const matchesSearch = note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          note.content.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = activeFilter === 'All' || note.category === activeFilter;
      return matchesSearch && matchesFilter;
    });
  }, [notes, searchQuery, activeFilter]);

  const stats = useMemo(() => {
    return {
      total: notes.length,
      today: notes.filter(n => new Date(n.createdAt).toDateString() === new Date().toDateString()).length,
      work: notes.filter(n => n.category === 'Work').length
    };
  }, [notes]);

  return (
    <div className="app-container">
      <header>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div className="stat-icon" style={{ background: 'var(--primary)', color: 'white', borderRadius: '12px', width: '40px', height: '40px' }}>
            <NotebookPen size={20} />
          </div>
          <div>
            <h1>ZenNotes</h1>
          </div>
        </div>

        <div className="search-bar">
          <Search size={18} color="var(--text-dim)" />
          <input 
            type="text" 
            placeholder="Search notes..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
          <Plus size={20} />
          New Note
        </button>
      </header>

      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ 
            background: 'rgba(239, 68, 68, 0.1)', 
            border: '1px solid var(--danger)', 
            padding: '1rem', 
            borderRadius: '12px', 
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            color: 'var(--danger)'
          }}
        >
          <AlertCircle size={20} />
          {error}
        </motion.div>
      )}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon"><Layout size={24} /></div>
          <div className="stat-info">
            <h4>Total Notes</h4>
            <p>{stats.total}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ color: 'var(--success)', background: 'rgba(16, 185, 129, 0.1)' }}><Clock size={24} /></div>
          <div className="stat-info">
            <h4>Added Today</h4>
            <p>{stats.today}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ color: 'var(--warning)', background: 'rgba(245, 158, 11, 0.1)' }}><CheckCircle2 size={24} /></div>
          <div className="stat-info">
            <h4>Work Focus</h4>
            <p>{stats.work}</p>
          </div>
        </div>
      </div>

      <div className="filters">
        <div style={{ display: 'flex', alignItems: 'center', marginRight: '0.5rem', color: 'var(--text-dim)' }}>
          <Filter size={16} style={{ marginRight: '0.5rem' }} />
          <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Filter:</span>
        </div>
        {CATEGORIES.map(cat => (
          <button 
            key={cat}
            className={`filter-chip ${activeFilter === cat ? 'active' : ''}`}
            onClick={() => setActiveFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-dim)' }}>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            style={{ marginBottom: '1rem' }}
          >
            <NotebookPen size={40} />
          </motion.div>
          <p>Curating your workspace...</p>
        </div>
      ) : (
        <div className="note-grid">
          <AnimatePresence mode="popLayout">
            {filteredNotes.length > 0 ? (
              filteredNotes.map((note) => (
                <NoteCard key={note._id} note={note} onDelete={handleDeleteNote} />
              ))
            ) : (
              <motion.div 
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="empty-state"
              >
                <div style={{ opacity: 0.5 }}>
                  <NotebookPen size={64} />
                </div>
                <h2>{searchQuery ? 'No matches found' : 'Your mind is clear'}</h2>
                <p>{searchQuery ? 'Try searching for something else.' : 'Capture your first thought to begin.'}</p>
                {!searchQuery && (
                  <button className="btn btn-primary" style={{ margin: '0 auto' }} onClick={() => setIsModalOpen(true)}>
                    <Plus size={20} />
                    Create First Note
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {isModalOpen && (
          <div className="modal-overlay">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="modal-content"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '1.5rem' }}>New Insight</h2>
                <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-dim)', cursor: 'pointer' }}>
                  <X size={24} />
                </button>
              </div>
              <form onSubmit={handleAddNote}>
                <input
                  type="text"
                  placeholder="Inspirational Title"
                  value={newNote.title}
                  onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
                  required
                  autoFocus
                />
                <textarea
                  placeholder="Share your thoughts..."
                  rows="5"
                  value={newNote.content}
                  onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                  required
                />
                <div style={{ marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-dim)' }}>Category</div>
                <select
                  value={newNote.category}
                  onChange={(e) => setNewNote({ ...newNote, category: e.target.value })}
                >
                  <option value="Personal">Personal</option>
                  <option value="Work">Work</option>
                  <option value="Ideas">Ideas</option>
                  <option value="Other">Other</option>
                </select>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                    Capture Note
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
