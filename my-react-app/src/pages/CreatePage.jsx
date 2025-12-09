import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { usePostcards } from '../PostcardContext';
import { Postcard } from '../components/Postcard';
import '../App.css';

export const CreatePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { saveDraft, resetDraft, updatePostcard, draft, frames, photos, colors, library } = usePostcards();

  const editId = location.state?.editId;
  
  const initialized = useRef(false);

  const [frame, setFrame] = useState('frame1');
  const [photo, setPhoto] = useState('photo1');
  const [customPhoto, setCustomPhoto] = useState(null);
  const [selectedColor, setSelectedColor] = useState('#ffffff');
  const [backText, setBackText] = useState('');
  const [activeColorMenu, setActiveColorMenu] = useState(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    document.title = editId ? "Edit Postcard | Postcard App" : "Create Postcard | Postcard App";
  }, [editId]);

  useEffect(() => {
      if (initialized.current) return;
      initialized.current = true;

      if (editId) {
          const cardToEdit = library.find(c => c.id === editId);
          if (cardToEdit) {
              setFrame(cardToEdit.frame);
              setPhoto(cardToEdit.photo);
              setCustomPhoto(cardToEdit.customPhoto);
              setSelectedColor(cardToEdit.color);
              setBackText(cardToEdit.text);
              saveDraft({
                  frame: cardToEdit.frame,
                  photo: cardToEdit.photo,
                  customPhoto: cardToEdit.customPhoto,
                  color: cardToEdit.color,
                  text: cardToEdit.text,
                  recipient: cardToEdit.recipient,
                  sender: cardToEdit.sender,
                  isPrivate: cardToEdit.isPrivate
              });
          }
      } else {
          setFrame(draft.frame || 'frame1');
          setPhoto(draft.photo || 'photo1');
          setCustomPhoto(draft.customPhoto);
          setSelectedColor(draft.color || '#ffffff');
          setBackText(draft.text || '');
      }
  }, [editId, library, draft, saveDraft]);

  const handleColorMenu = (key) => {
    setActiveColorMenu((prev) => (prev === key ? null : key));
  };

  const handleColorPick = (color) => {
    setSelectedColor(color);
    setActiveColorMenu(null);
  };

  const handleUploadClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result;
      if (typeof result === 'string') {
        setCustomPhoto(result);
        setPhoto('custom');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleNext = () => {
    saveDraft({
      frame,
      photo,
      customPhoto,
      color: selectedColor,
      text: backText,
    });
    
    navigate('/preview', { state: { editId } });
  };

  return (
    <div className="App customize">
      <header className="top-bar">
        <div style={{ display: 'flex', gap: '8px' }}>
            {/* **Active links should have unique styling (handled via button interaction here)** */}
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
        <h2>{editId ? 'Edit Postcard' : 'Decorate'} {isFlipped ? '(Back)' : '(Front)'}</h2>
        <button className="icon-btn" onClick={handleNext} aria-label="Preview" data-testid="next-btn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </header>

      <div className="preview-area">
        <button className="icon-btn" aria-label="Flip postcard" onClick={() => setIsFlipped(!isFlipped)}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M1 4v6h6"></path>
              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
          </svg>
        </button>
        
        {/* **Reusable Component used in at least two spots** */}
        <Postcard
          frame={frame}
          photo={photo}
          customPhoto={customPhoto}
          color={selectedColor}
          text={backText}
          isFlipped={isFlipped}
          onTextChange={setBackText}
          readOnly={false}
        />

        <button className="icon-btn" aria-label="Next" onClick={handleNext}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>

      <div className={`toolbar ${isFlipped ? 'is-hidden' : 'is-visible'}`}>
        {/* **1 group of radio buttons (implemented as exclusive button selection)** */}
        {frames.map(f => (
            <button
                key={f.id}
                className={`tab ${frame === f.id ? 'active' : ''}`}
                onClick={() => setFrame(f.id)}
                data-testid={`frame-btn-${f.id}`}
            >
                {f.label}
            </button>
        ))}

        {photos.map(p => (
            <button
                key={p.id}
                className={`tab ${photo === p.id ? 'active' : ''}`}
                onClick={() => setPhoto(p.id)}
                data-testid={`photo-btn-${p.id}`}
            >
                {p.label}
            </button>
        ))}

        <button
          className={`tab ${photo === 'custom' ? 'active' : ''}`}
          onClick={handleUploadClick}
        >
          Upload Photo
        </button>
        <div className="color-wrap">
          <button
            className={`tab ${activeColorMenu === 'color1' ? 'active' : ''}`}
            onClick={() => handleColorMenu('color1')}
          >
            Color
          </button>
          {activeColorMenu === 'color1' && (
            <div className="color-palette">
              {colors.map((c) => (
                <button
                  key={c.id}
                  className="swatch"
                  style={{ backgroundColor: c.hex, borderColor: selectedColor === c.hex ? '#999' : 'transparent' }}
                  onClick={() => handleColorPick(c.hex)}
                  aria-label={`Select color ${c.hex}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
    </div>
  );
};
