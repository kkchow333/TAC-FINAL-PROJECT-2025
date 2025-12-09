import React from 'react';

export const PostcardWritingArea = ({ text, onTextChange, readOnly }) => {
  return (
    <div className="postcard-back-content">
      <div className="back-stamp">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#d6cfc9" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
              <polyline points="22,6 12,13 2,6"></polyline>
          </svg>
      </div>
      <div className="back-writing">
        <div className="back-lines">
          <span></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
        {/* **1 textarea** */}
        <textarea
          className="back-text"
          value={text}
          onChange={(e) => !readOnly && onTextChange(e.target.value)}
          placeholder="Write your message..."
          spellCheck={false}
          readOnly={readOnly}
        />
      </div>
    </div>
  );
};
