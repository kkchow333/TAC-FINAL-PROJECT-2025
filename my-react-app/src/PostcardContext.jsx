import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

const PostcardContext = createContext();

export const usePostcards = () => {
  return useContext(PostcardContext);
};

// **API Resources needed for Part 2 and at least 5 API resources**
const INITIAL_FRAMES = [
  { id: 'frame1', label: 'Frame 1' },
  { id: 'frame2', label: 'Frame 2' },
  { id: 'frame3', label: 'Frame 3' },
];

const INITIAL_PHOTOS = [
  { id: 'photo1', label: 'Photo 1' },
  { id: 'photo2', label: 'Photo 2' },
  { id: 'photo3', label: 'Photo 3' },
];

const INITIAL_COLORS = [
    { id: 'c1', hex: '#e65859' },
    { id: 'c2', hex: '#f6d989' },
    { id: 'c3', hex: '#8cb87c' },
    { id: 'c4', hex: '#74aee8' },
    { id: 'c5', hex: '#c184d6' },
    { id: 'c6', hex: '#ffffff' },
    { id: 'c7', hex: '#2f2f2f' }
];

export const PostcardProvider = ({ children }) => {
  const [draft, setDraft] = useState({
    frame: 'frame1',
    photo: 'photo1',
    customPhoto: null,
    color: '#ffffff',
    text: '',
    recipient: '',
    sender: '',
    isPrivate: false,
  });

  const [library, setLibrary] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const [frames, setFrames] = useState(INITIAL_FRAMES);
  const [photos, setPhotos] = useState(INITIAL_PHOTOS);
  const [colors, setColors] = useState(INITIAL_COLORS);

  const syncLocalComments = (comment) => {
      const saved = localStorage.getItem('local-comments-backup') || '[]';
      const parsed = JSON.parse(saved);
      const updated = [...parsed, comment];
      localStorage.setItem('local-comments-backup', JSON.stringify(updated));
  };
  
  const getLocalComments = (postcardId) => {
      const saved = localStorage.getItem('local-comments-backup') || '[]';
      const parsed = JSON.parse(saved);
      return parsed.filter(c => c.postcardId === postcardId);
  };

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const fetchSafe = (url) => fetch(url).then(r => {
             if (!r.ok) throw new Error('Network response was not ok');
             return r.json();
        });

        // **AJAX Request: GET (for Postcards)**
        try {
            const postcardsRes = await fetchSafe('http://127.0.0.1:3000/postcards');
            setLibrary(postcardsRes || []);
            try {
                localStorage.setItem('postcard-library-backup', JSON.stringify(postcardsRes || []));
            } catch (storageErr) {
                console.warn("LocalStorage quota exceeded, unable to backup library.", storageErr);
            }
        } catch (e) { 
            console.error("API Error (Postcards):", e);
            setError("Could not connect to API. Using local backup.");
            const backup = localStorage.getItem('postcard-library-backup');
            if (backup) setLibrary(JSON.parse(backup));
        }

        // **AJAX Request: GET (for Frames)**
        try {
            const framesRes = await fetchSafe('http://127.0.0.1:3000/frames');
            if (framesRes && framesRes.length > 0) setFrames(framesRes);
        } catch (e) { console.log("Using default frames"); }

        // **AJAX Request: GET (for Photos)**
        try {
            const photosRes = await fetchSafe('http://127.0.0.1:3000/photos');
            if (photosRes && photosRes.length > 0) setPhotos(photosRes);
        } catch (e) { console.log("Using default photos"); }

        // **AJAX Request: GET (for Colors)**
        try {
            const colorsRes = await fetchSafe('http://127.0.0.1:3000/colors');
            if (colorsRes && colorsRes.length > 0) setColors(colorsRes);
        } catch (e) { console.log("Using default colors"); }

      } catch (err) {
        console.error("Failed to load data", err);
        setError("Unexpected error loading data.");
      } finally {
          setIsLoading(false);
      }
    };
    loadData();
  }, []);

  const saveDraft = useCallback((data) => {
    setDraft((prev) => ({ ...prev, ...data }));
  }, []);

  const resetDraft = useCallback(() => {
    setDraft({
        frame: 'frame1',
        photo: 'photo1',
        customPhoto: null,
        color: '#ffffff',
        text: '',
        recipient: '',
        sender: '',
        isPrivate: false,
    });
  }, []);

  const savePostcard = useCallback(async () => {
    const newCard = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      userId: "1", 
      ...draft,
    };

    try {
      // **AJAX Request: POST (Create Postcard)**
      const res = await fetch('http://127.0.0.1:3000/postcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCard),
      });
      const savedCard = await res.json();
      
      setLibrary((prev) => {
        const updated = [...prev, savedCard];
        try {
            localStorage.setItem('postcard-library-backup', JSON.stringify(updated));
        } catch (storageErr) {
            console.warn("LocalStorage quota exceeded.", storageErr);
        }
        return updated;
      });
      return savedCard;
    } catch (err) {
      console.error("Failed to save postcard to API", err);
      setLibrary((prev) => {
        const updated = [...prev, newCard];
        try {
             localStorage.setItem('postcard-library-backup', JSON.stringify(updated));
        } catch (storageErr) {
             console.warn("LocalStorage quota exceeded.", storageErr);
        }
        return updated;
      });
      return newCard;
    }
  }, [draft]);

  const updatePostcard = useCallback(async (id, updatedData) => {
      setLibrary((prev) => {
          const updated = prev.map(c => c.id === id ? { ...c, ...updatedData } : c);
          try {
             localStorage.setItem('postcard-library-backup', JSON.stringify(updated));
          } catch (storageErr) {
             console.warn("LocalStorage quota exceeded.", storageErr);
          }
          return updated;
      });

      try {
          // **AJAX Request: PATCH (Update Postcard)**
          const res = await fetch(`http://127.0.0.1:3000/postcards/${id}`, {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(updatedData)
          });
          return await res.json();
      } catch (err) {
          console.error("Failed to update postcard via API", err);
          const existing = library.find(c => c.id === id);
          return { ...existing, ...updatedData };
      }
  }, [library]);

  const addComment = useCallback(async (postcardId, text, emoji) => {
    const newComment = {
      id: Date.now().toString(),
      postcardId, // **Relationship: Comment -> Postcard**
      userId: "1", // **Relationship: Comment -> User**
      text,
      emoji,
      createdAt: new Date().toISOString(),
    };

    try {
      // **AJAX Request: POST (Add Comment)**
      const res = await fetch('http://127.0.0.1:3000/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newComment),
      });
      const saved = await res.json();
      syncLocalComments(saved);
      return saved;
    } catch (err) {
      console.error("Failed to add comment to API, saving locally", err);
      syncLocalComments(newComment);
      return newComment; 
    }
  }, []);

  const getCommentsForCard = useCallback(async (postcardId) => {
      try {
        // **AJAX Request: GET (Comments for Card)**
        const res = await fetch(`http://127.0.0.1:3000/comments?postcardId=${postcardId}`);
        if (!res.ok) throw new Error('Failed to fetch comments');
        const apiComments = await res.json();
        const localComments = getLocalComments(postcardId);
        
        const allComments = [...apiComments, ...localComments];
        const uniqueComments = Array.from(new Map(allComments.map(item => [item.id, item])).values());
        
        return uniqueComments;
      } catch (e) {
          console.error("Error fetching comments, returning local backup:", e);
          return getLocalComments(postcardId);
      }
  }, []);

  const value = useMemo(() => ({
    draft,
    library,
    frames,
    photos,
    colors,
    isLoading,
    error,
    saveDraft,
    resetDraft,
    savePostcard,
    updatePostcard,
    addComment,
    getCommentsForCard
  }), [draft, library, frames, photos, colors, isLoading, error, saveDraft, resetDraft, savePostcard, updatePostcard, addComment, getCommentsForCard]);

  return <PostcardContext.Provider value={value}>{children}</PostcardContext.Provider>;
};
