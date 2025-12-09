import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { usePostcards } from '../PostcardContext';
import { Postcard } from '../components/Postcard';
import { toast } from 'react-toastify';
import '../App.css';

export const PreviewPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { draft, savePostcard, saveDraft, updatePostcard } = usePostcards();
  
  const editId = location.state?.editId;

  const [isFlipped, setIsFlipped] = useState(false);
  const [localRecipient, setLocalRecipient] = useState('');
  const [localSender, setLocalSender] = useState('');
  const [localIsPrivate, setLocalIsPrivate] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    document.title = "Preview Postcard | Postcard App";
  }, []);

  useEffect(() => {
    if (draft) {
      setLocalRecipient(draft.recipient || '');
      setLocalSender(draft.sender || '');
      setLocalIsPrivate(draft.isPrivate || false);
    }
  }, [draft]);

  const handleInputChange = (field, value) => {
    if (field === 'recipient') {
        setLocalRecipient(value);
        if (value.trim()) setErrors(prev => ({ ...prev, recipient: null }));
    }
    if (field === 'sender') {
        setLocalSender(value);
        if (value.trim()) setErrors(prev => ({ ...prev, sender: null }));
    }
    if (field === 'isPrivate') setLocalIsPrivate(value);
    
    saveDraft({ [field]: value });
  };

  if (!draft) {
    return (
      <div className="App">
        <div className="content">
          <p>No draft found.</p>
          <button onClick={() => navigate('/create')}>Create a postcard</button>
        </div>
      </div>
    );
  }

  // **Custom form validation managed via component state**
  const validate = () => {
      const newErrors = {};
      if (!localRecipient.trim()) newErrors.recipient = "Recipient name is required";
      if (!localSender.trim()) newErrors.sender = "Your name is required";
      setErrors(newErrors);
      return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    // **If a form is invalid, the form should not be able to be submitted**
    if (!validate()) {
        toast.error("Please fill in all required fields.");
        return;
    }

    try {
        if (editId) {
            await updatePostcard(editId, draft);
            // **Display notifications using React Toastify**
            toast.success("Postcard updated successfully! 🎉");
            navigate(`/postcards/${editId}`);
        } else {
            const newCard = await savePostcard();
            // **Display notifications using React Toastify**
            toast.success("Postcard created successfully! 🚀");
            navigate(`/postcards/${newCard.id}`);
        }
    } catch (e) {
        toast.error("Failed to save postcard. Please try again.");
    }
  };

  return (
    <div className="App customize">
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
        <h2>{editId ? 'Confirm Changes' : 'Preview'}</h2>
        <button className="icon-btn" onClick={handleSave} aria-label="Save">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </button>
      </header>

      <div className="preview-area" style={{ flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button className="icon-btn" onClick={() => setIsFlipped(!isFlipped)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 4v6h6"></path>
                  <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path>
              </svg>
            </button>
            
            <Postcard
              {...draft}
              isFlipped={isFlipped}
              readOnly={true}
            />
            
            <div style={{ width: '60px' }}></div>
        </div>
        
        <div className="address-inputs" style={{ marginTop: '0', maxWidth: '420px' }}>
            <div className="input-group">
              <label>To</label>
              {/* **At least 1 input** */}
              <input 
                type="text" 
                value={localRecipient}
                onChange={(e) => handleInputChange('recipient', e.target.value)}
                placeholder="Recipient's Name"
                style={{ borderColor: errors.recipient ? '#e65859' : '#d6cfc9' }}
                data-testid="recipient-input"
              />
              {/* **Unique error messages next to or beneath each form element** */}
              {errors.recipient && <span style={{ color: '#e65859', fontSize: '14px' }} data-testid="error-recipient">{errors.recipient}</span>}
            </div>
            <div className="input-group">
              <label>For</label>
              <input 
                type="text" 
                value={localSender}
                onChange={(e) => handleInputChange('sender', e.target.value)}
                 placeholder="Your Name"
                 style={{ borderColor: errors.sender ? '#e65859' : '#d6cfc9' }}
                 data-testid="sender-input"
              />
              {errors.sender && <span style={{ color: '#e65859', fontSize: '14px' }} data-testid="error-sender">{errors.sender}</span>}
            </div>
            
             <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', marginTop: '8px', fontFamily: "'ABCDailySlab', sans-serif", color: '#8c8682' }}>
                {/* **1 checkbox** */}
                <input 
                    type="checkbox" 
                    checked={localIsPrivate}
                    onChange={(e) => handleInputChange('isPrivate', e.target.checked)}
                    style={{ accentColor: '#787676', width: '16px', height: '16px' }}
                />
                Keep it private
            </label>
        </div>
      </div>

      <div className="toolbar" style={{ justifyContent: 'center' }}>
         <button className="tab" onClick={() => navigate('/create', { state: { editId } })}>Back to Edit</button>
         <button className="tab active" onClick={handleSave} data-testid="save-btn">
             {editId ? 'Save Changes' : 'Save & Share'}
         </button>
      </div>
    </div>
  );
};
