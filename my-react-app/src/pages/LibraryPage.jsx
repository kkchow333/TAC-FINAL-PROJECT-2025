import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { usePostcards } from '../PostcardContext';
import { Postcard } from '../components/Postcard';
import '../App.css';

export const LibraryPage = () => {
  const { library, isLoading, error } = usePostcards();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "My Library | Postcard App";
  }, []);

  return (
    <div className="App" style={{ flexDirection: 'column', overflow: 'auto', justifyContent: 'flex-start', paddingTop: '80px' }}>
      <header className="top-bar" style={{ position: 'fixed', top: 0, background: '#f8f5f0', zIndex: 10 }}>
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
        <h2>My Postcards</h2>
        <div style={{ width: 80 }}></div>
      </header>

      {error && (
        <div style={{ 
            background: '#fee', 
            color: '#c00', 
            padding: '12px', 
            margin: '12px', 
            borderRadius: '8px',
            textAlign: 'center',
            border: '1px solid #fcc'
        }}>
            ⚠️ {error} <br/>
            <small>Make sure json-server is running on port 3000.</small>
        </div>
      )}

      {isLoading ? (
          <div className="content"><p>Loading postcards...</p></div>
      ) : library.length === 0 ? (
        <div className="content">
          <p data-testid="empty-library-msg">No postcards yet.</p>
          <button onClick={() => navigate('/create')}>Create one!</button>
        </div>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', 
          gap: '32px', 
          padding: '24px', 
          width: '100%', 
          maxWidth: '1200px',
          boxSizing: 'border-box'
        }}>
          {library.map((card) => (
            <Link 
              to={`/postcards/${card.id}`} 
              key={card.id} 
              style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
            >
              <div style={{ 
                width: '240px', 
                height: '180px', 
                position: 'relative',
                overflow: 'hidden',
                borderRadius: '8px',
              }}>
                <div style={{ 
                  transform: 'scale(0.5)', 
                  transformOrigin: 'top left', 
                  width: '480px', 
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  pointerEvents: 'none'
                }}>
                  <Postcard {...card} />
                </div>
              </div>
              
              <div style={{ marginTop: '12px', width: '100%', textAlign: 'left', paddingLeft: '8px' }}>
                <div style={{ fontSize: '14px', color: '#999', marginBottom: '4px' }}>
                  {new Date(card.createdAt).toLocaleDateString()}
                </div>
                <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#787676' }}>
                  To: {card.recipient || '—'}
                </div>
                 <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#787676' }}>
                  From: {card.sender || '—'}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
