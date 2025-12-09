import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePostcards } from '../PostcardContext';
import { Postcard } from '../components/Postcard';

export const UserPage = () => {
  const { userId } = useParams();
  const { library } = usePostcards();
  const [userCards, setUserCards] = useState([]);

  useEffect(() => {
    const filtered = library.filter(card => card.userId === userId);
    setUserCards(filtered);
  }, [userId, library]);

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '24px', color: '#787676', fontWeight: 300 }}>User Profile: {userId}</h2>
      
      {userCards.length === 0 ? (
        <p>No postcards found for this user.</p>
      ) : (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', 
          gap: '32px'
        }}>
          {userCards.map((card) => (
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
              <div style={{ marginTop: '8px', fontSize: '14px', color: '#999' }}>
                  Created: {new Date(card.createdAt).toLocaleDateString()}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};
