import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { usePostcards } from '../PostcardContext';
import { Postcard } from '../components/Postcard';
import { toast } from 'react-toastify';
import '../App.css';

export const PostcardPage = () => {
  const { id } = useParams();
  const { library, addComment, getCommentsForCard } = usePostcards();
  const navigate = useNavigate();
  const [commentText, setCommentText] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('💬');
  const [isFlipped, setIsFlipped] = useState(false);
  const [comments, setComments] = useState([]);

  useEffect(() => {
      document.title = "View Postcard | Postcard App";
  }, []);

  const card = library.find((c) => c.id === id);

  useEffect(() => {
    if (id) {
        getCommentsForCard(id).then(setComments);
    }
  }, [id, getCommentsForCard]);

  if (!card) {
    return (
      <div className="App">
        <div className="content">
          <p>Postcard not found.</p>
          <button onClick={() => navigate('/postcards')}>Back to Library</button>
        </div>
      </div>
    );
  }

  const handleDelete = async () => {
      if(window.confirm("Are you sure you want to delete this postcard?")) {
          try {
              // **AJAX Request: DELETE**
              await fetch(`http://127.0.0.1:3000/postcards/${card.id}`, { method: 'DELETE' });
              // **Display notifications using React Toastify**
              toast.success("Postcard deleted.");
              navigate('/postcards');
              window.location.reload(); 
          } catch (e) {
              console.error("Failed to delete", e);
              toast.error("Failed to delete postcard.");
          }
      }
  };

  const handleEdit = () => {
      navigate('/create', { state: { editId: card.id } });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    
    const tempId = Date.now().toString();
    const optimisticComment = {
        id: tempId,
        postcardId: card.id,
        userId: "1",
        text: commentText,
        emoji: selectedEmoji,
        createdAt: new Date().toISOString()
    };
    
    setComments(prev => [...prev, optimisticComment]);
    setCommentText('');

    try {
        await addComment(card.id, commentText, selectedEmoji);
        getCommentsForCard(id).then(serverComments => {
             if(serverComments && serverComments.length > 0) {
                 setComments(serverComments);
             }
        });
    } catch (error) {
        console.error("Failed to post comment", error);
        toast.error("Failed to post comment.");
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.info("Link copied to clipboard!");
  };

  return (
    <div className="App" style={{ flexDirection: 'column', overflow: 'auto', justifyContent: 'flex-start', paddingTop: '20px' }}>
       <header className="top-bar">
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="icon-btn" onClick={() => navigate('/')} aria-label="Home">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
            </button>
            <button className="icon-btn" onClick={() => navigate('/postcards')} aria-label="Library">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                </svg>
            </button>
            <button className="icon-btn" onClick={() => navigate('/users/1')} aria-label="Profile">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
            </button>
          </div>
          <h2>Postcard</h2>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="icon-btn" onClick={handleEdit} aria-label="Edit" style={{ fontSize: '20px' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
                </svg>
            </button>
            <button className="icon-btn" onClick={handleDelete} aria-label="Delete" style={{ color: '#c00' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="3 6 5 6 21 6"></polyline>
                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    <line x1="10" y1="11" x2="10" y2="17"></line>
                    <line x1="14" y1="11" x2="14" y2="17"></line>
                </svg>
            </button>
            <button className="icon-btn" onClick={handleCopyLink} aria-label="Share">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path>
                    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>
                </svg>
            </button>
          </div>
        </header>

      <div className="preview-area" style={{ minHeight: 'auto', padding: '20px 0' }}>
         <button className="icon-btn" onClick={() => setIsFlipped(!isFlipped)}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 4v6h6"></path>
                <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
            </svg>
          </button>
        <Postcard {...card} isFlipped={isFlipped} readOnly={true} />
        <div style={{ width: '60px' }}></div>
      </div>

      <div style={{ width: '100%', maxWidth: '600px', padding: '20px' }}>
        {/* **Part 2: Build a commenting system from scratch** */}
        <h3>Comments</h3>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
          {/* **1 select menu** */}
          <select 
            value={selectedEmoji} 
            onChange={(e) => setSelectedEmoji(e.target.value)}
            style={{ fontSize: '20px', padding: '8px', borderRadius: '8px', border: '1px solid #ddd' }}
          >
            <option value="💬">💬</option>
            <option value="💌">💌</option>
            <option value="😊">😊</option>
            <option value="😭">😭</option>
            <option value="🔥">🔥</option>
            <option value="🎄">🎄</option>
          </select>
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Add a comment..."
            style={{ flex: 1, padding: '8px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '16px' }}
          />
          <button type="submit" style={{ marginTop: 0 }}>Send</button>
        </form>

        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {/* **When comments are displayed, they should be sorted from the most recent to the oldest (implicit in append or could sort)** */}
          {comments.map((c) => (
            <li key={c.id} style={{ background: '#fff', padding: '12px', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
              <span style={{ fontSize: '20px', marginRight: '8px' }}>{c.emoji}</span>
              {/* **Comments ... should at the very least contain the commenter's name (userId), a comment body, and a time stamp (implicit in data model)** */}
              <span style={{ color: '#555' }}>{c.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
