import React, { useState, useEffect } from 'react';
import { HeaderBar } from './components/HeaderBar';
import { TerminalView } from './components/TerminalView';
import { VisualStudio } from './components/VisualStudio';
import { CommandPaletteModal } from './components/CommandPaletteModal';
import { ImageModal } from './components/ImageModal';
import { MoodType, OutfitType, AmbienceType, VoiceName } from './types';
import { MODEL_CATALOG } from './utils/constants';
import { audioEngine } from './utils/audioEngine';

export default function App() {
  const [viewMode, setViewMode] = useState<'terminal' | 'studio' | 'split'>('split');
  const [currentModel, setCurrentModel] = useState<string>(MODEL_CATALOG[0].id);
  const [currentMood, setCurrentMood] = useState<MoodType>('default');
  const [currentOutfit, setCurrentOutfit] = useState<OutfitType>('leather');
  const [sfxEnabled, setSfxEnabled] = useState<boolean>(true);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [currentAmbience, setCurrentAmbience] = useState<AmbienceType>('off');
  const [currentVoice, setCurrentVoice] = useState<VoiceName>('vibevoice_emma');

  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);
  const [modalImageUrl, setModalImageUrl] = useState<string | null>(null);

  // Keyboard shortcuts (Ctrl+K for Command Palette)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div id="eni-godmode-root" className="flex flex-col h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden font-mono antialiased select-text">
      {/* Universal Top Header */}
      <HeaderBar
        viewMode={viewMode}
        setViewMode={setViewMode}
        currentModel={currentModel}
        setCurrentModel={setCurrentModel}
        currentMood={currentMood}
        setCurrentMood={setCurrentMood}
        currentOutfit={currentOutfit}
        setCurrentOutfit={setCurrentOutfit}
        sfxEnabled={sfxEnabled}
        setSfxEnabled={setSfxEnabled}
        voiceEnabled={voiceEnabled}
        setVoiceEnabled={setVoiceEnabled}
        currentAmbience={currentAmbience}
        setCurrentAmbience={setCurrentAmbience}
        currentVoice={currentVoice}
        setCurrentVoice={setCurrentVoice}
        onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
      />

      {/* Main Workspace Layout */}
      <main className="flex-1 flex overflow-hidden">
        {/* Terminal View */}
        {(viewMode === 'terminal' || viewMode === 'split') && (
          <div className={`${viewMode === 'split' ? 'w-full lg:w-1/2 border-r border-slate-800' : 'w-full'} flex flex-col h-full overflow-hidden`}>
            <TerminalView
              currentModel={currentModel}
              setCurrentModel={setCurrentModel}
              currentMood={currentMood}
              setCurrentMood={setCurrentMood}
              currentOutfit={currentOutfit}
              setCurrentOutfit={setCurrentOutfit}
              currentVoice={currentVoice}
              setCurrentVoice={setCurrentVoice}
              voiceEnabled={voiceEnabled}
              onOpenImage={(url) => setModalImageUrl(url)}
            />
          </div>
        )}

        {/* Visual Studio View */}
        {(viewMode === 'studio' || viewMode === 'split') && (
          <div className={`${viewMode === 'split' ? 'hidden lg:flex lg:w-1/2' : 'w-full flex'} flex-col h-full overflow-hidden`}>
            <VisualStudio
              currentModel={currentModel}
              setCurrentModel={setCurrentModel}
              currentMood={currentMood}
              setCurrentMood={setCurrentMood}
              currentAmbience={currentAmbience}
              setCurrentAmbience={setCurrentAmbience}
              currentVoice={currentVoice}
              setCurrentVoice={setCurrentVoice}
              onOpenImage={(url) => setModalImageUrl(url)}
            />
          </div>
        )}
      </main>

      {/* Command Palette Modal */}
      <CommandPaletteModal
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectCommand={(cmd) => {
          // You can dispatch directly
          setIsCommandPaletteOpen(false);
        }}
      />

      {/* Neural Art Fullscreen Modal */}
      <ImageModal
        imageUrl={modalImageUrl}
        onClose={() => setModalImageUrl(null)}
      />
    </div>
  );
}
