import React, { useState } from 'react';
import AssignmentCover from './components/AssignmentCover';
import Navbar from './components/Navbar';
import HeroProposal from './components/HeroProposal';
import InteractiveMapSection from './components/InteractiveMapSection';
import ResearchSection from './components/ResearchSection';
import LandscapeCuesSection from './components/LandscapeCuesSection';
import SynthesisSection from './components/SynthesisSection';

export default function App() {
  const [showCover, setShowCover] = useState(true);
  const [selectedPinId, setSelectedPinId] = useState('chicano-park');
  const [highlightedCueId, setHighlightedCueId] = useState(null);

  const handleEnterStoryMap = (targetSectionId = 'proposal') => {
    setShowCover(false);
    setTimeout(() => {
      const el = document.getElementById(targetSectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleInspectPin = (pinId) => {
    setSelectedPinId(pinId);
    const mapEl = document.getElementById('map-section');
    if (mapEl) {
      mapEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleJumpToCue = (cueId) => {
    setHighlightedCueId(cueId);
    const cueEl = document.getElementById(cueId);
    if (cueEl) {
      cueEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#2B2420]">
      <AssignmentCover isOpen={showCover} onEnter={handleEnterStoryMap} />
      <Navbar onOpenCover={() => setShowCover(true)} />
      <main>
        <HeroProposal />
        <InteractiveMapSection
          selectedPinId={selectedPinId}
          onSelectPin={setSelectedPinId}
          onJumpToCue={handleJumpToCue}
        />
        <ResearchSection onInspectPin={handleInspectPin} />
        <LandscapeCuesSection
          highlightedCueId={highlightedCueId}
          onInspectPin={handleInspectPin}
        />
        <SynthesisSection />
      </main>
    </div>
  );
}
