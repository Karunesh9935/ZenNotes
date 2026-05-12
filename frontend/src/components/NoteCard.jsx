import React from 'react';
import { motion } from 'framer-motion';
import { Trash2, Calendar, Hash } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

const NoteCard = ({ note, onDelete }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      className="note-card"
    >
      <div className="note-card-header">
        <span className={`note-tag tag-${note.category.toLowerCase()}`}>
          <Hash size={12} />
          {note.category}
        </span>
        <button 
          className="action-btn delete" 
          onClick={() => onDelete(note._id)}
          title="Delete Note"
        >
          <Trash2 size={16} />
        </button>
      </div>
      
      <h3>{note.title}</h3>
      <p>{note.content}</p>
      
      <div className="note-card-footer">
        <div className="note-date">
          <Calendar size={12} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
          {formatDistanceToNow(new Date(note.createdAt || new Date()), { addSuffix: true })}
        </div>
      </div>
    </motion.div>
  );
};

export default NoteCard;
