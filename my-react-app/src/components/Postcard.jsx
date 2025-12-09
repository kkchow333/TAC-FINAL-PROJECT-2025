import React from 'react';
import { ReactComponent as FrameStamp } from '../assets/Stamp Frame.svg';
import { ReactComponent as FrameScallop } from '../assets/Scallop Frame.svg';
import { ReactComponent as FrameBasic } from '../assets/Basic Frame.svg';
import { PostcardWritingArea } from '../PostcardWritingArea';
import '../App.css';

const frameComponents = {
  frame1: FrameStamp,
  frame2: FrameScallop,
  frame3: FrameBasic,
};

const photoSrc = {
  photo1: '/Photo 1.png',
  photo2: '/Photo 2.png',
  photo3: '/Photo 3.png',
};

// **At least one reusable/generic component designed by you used in at least two spots**
export const Postcard = ({
  // **This component should have at least 1 configurable prop**
  frame = 'frame1',
  photo = 'photo1',
  customPhoto = null,
  color = null,
  text = '',
  isFlipped = false,
  showBack = false,
  onTextChange,
  readOnly = true,
  scale = 1,
}) => {
  const FrameComp = frameComponents[frame] || FrameStamp;
  const currentPhotoSrc = photo === 'custom' && customPhoto ? customPhoto : photoSrc[photo] || photoSrc.photo1;

  return (
    <div
      className="postcard-frame"
      style={{
        color: color || '#ffffff',
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        minHeight: 'auto',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div className={`preview-stack ${isFlipped || showBack ? 'flipped' : ''}`}>
        <div className="card-face front">
          <FrameComp className="frame-svg frame-base" aria-label="Postcard Frame" />
          <img src={currentPhotoSrc} className="photo-img" alt="Postcard" />
        </div>
        <div className="card-face back">
          <FrameComp className="frame-svg frame-base" aria-label="Postcard Frame Back" />
          <PostcardWritingArea
            text={text}
            onTextChange={onTextChange}
            readOnly={readOnly}
          />
        </div>
      </div>
    </div>
  );
};
