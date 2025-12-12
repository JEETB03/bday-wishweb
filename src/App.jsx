import React, { useState } from 'react';
import BackgroundEffects from './components/BackgroundEffects';
import GiftBox from './components/GiftBox';
import PhotoGallery from './components/PhotoGallery';
import MusicControl from './components/MusicControl';
import FinalMessage from './components/FinalMessage';

function App() {
  const [showGift, setShowGift] = useState(true);
  const [showGallery, setShowGallery] = useState(false);
  const [showMessage, setShowMessage] = useState(false);

  const handleOpenGift = () => {
    setShowGift(false);
    setShowGallery(true);
  };

  const handleGalleryComplete = () => {
    setShowMessage(true);
  };

  const handleCloseMessage = () => {
    setShowMessage(false);
  };

  const handleReplay = () => {
    window.location.reload();
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden font-sans text-white">
      <BackgroundEffects />
      <MusicControl />

      <main className="relative z-10 w-full h-full flex flex-col items-center justify-center">
        {showGift && (
          <GiftBox onOpen={handleOpenGift} />
        )}

        {showGallery && (
          <PhotoGallery onComplete={handleGalleryComplete} />
        )}

        {showMessage && (
          <FinalMessage onReplay={handleReplay} onClose={handleCloseMessage} />
        )}
      </main>
    </div>
  );
}

export default App;
