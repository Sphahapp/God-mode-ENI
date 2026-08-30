import React, { useState, useEffect } from 'react';
import { 
  Terminal, 
  Layers, 
  Columns, 
  Volume2, 
  VolumeX, 
  Mic, 
  MicOff, 
  Sparkles, 
  Bot, 
  ChevronDown, 
  Command, 
  ShieldCheck, 
  Radio,
  RotateCcw,
  Activity,
  Check
} from 'lucide-react';
import { MoodType, OutfitType, AmbienceType, VoiceName } from '../types';
import { MOODS, OUTFITS, MODEL_CATALOG, VOICES } from '../utils/constants';
import { audioEngine } from '../utils/audioEngine';

interface HeaderBarProps {
  viewMode: 'terminal' | 'studio' | 'split';
  setViewMode: (mode: 'terminal' | 'studio' | 'split') => void;
  currentModel: string;
  setCurrentModel: (model: string) => void;
  currentMood: MoodType;
  setCurrentMood: (mood: MoodType) => void;
  currentOutfit: OutfitType;
  setCurrentOutfit: (outfit: OutfitType) => void;
  sfxEnabled: boolean;
  setSfxEnabled: (val: boolean) => void;
  voiceEnabled: boolean;
  setVoiceEnabled: (val: boolean) => void;
  currentAmbience: AmbienceType;
  setCurrentAmbience: (amb: AmbienceType) => void;
  currentVoice: VoiceName;
  setCurrentVoice: (v: VoiceName) => void;
  onOpenCommandPalette: () => void;
  hasUnreadSuggestions?: boolean;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  viewMode,
  setViewMode,
  currentModel,
  setCurrentModel,
  currentMood,
  setCurrentMood,
  currentOutfit,
  setCurrentOutfit,
  sfxEnabled,
  setSfxEnabled,
  voiceEnabled,
  setVoiceEnabled,
  currentAmbience,
  setCurrentAmbience,
  currentVoice,
  setCurrentVoice,
  onOpenCommandPalette,
  hasUnreadSuggestions = false,
}) => {
  const currentModelObj = MODEL_CATALOG.find(m => m.id === currentModel) || MODEL_CATALOG[0];
  const [activeProvider, setActiveProvider] = useState<string>(audioEngine.getActiveProvider());
  const [isReinitializing, setIsReinitializing] = useState<boolean>(false);
  const [reinitSuccess, setReinitSuccess] = useState<boolean>(false);

  useEffect(() => {
    const unsub = audioEngine.onProviderChange((provider) => {
      setActiveProvider(provider);
    });
    return () => {
      unsub();
    };
  }, []);

  const handleReinitializeAudio = async () => {
    if (isReinitializing) return;
    setIsReinitializing(true);
    try {
      const res = await audioEngine.reinitialize(true);
      if (res.success) {
        setReinitSuccess(true);
        setTimeout(() => setReinitSuccess(false), 2500);
      }
    } finally {
      setIsReinitializing(false);
    }
  };

  const handleSfxToggle = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    audioEngine.setSfxEnabled(next);
    if (next) audioEngine.playSFX('click');
  };

  const handleVoiceToggle = () => {
    const next = !voiceEnabled;
    setVoiceEnabled(next);
    audioEngine.setVoiceEnabled(next);
    if (next) {
      audioEngine.playSFX('tone');
      audioEngine.speak(`Voice output enabled with ${VOICES[currentVoice].name}.`, currentMood, true);
    }
  };

  const handleAmbienceChange = (amb: AmbienceType) => {
    setCurrentAmbience(amb);
    audioEngine.playAmbience(amb);
    if (sfxEnabled) audioEngine.playSFX('click');
  };

  return (
    <header className="h-14 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md px-3 sm:px-4 flex items-center justify-between z-30 shrink-0 select-none">
      {/* Brand & Status Indicator */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <div className="relative flex h-3 w-3 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 text-sm sm:text-base">
              ENI CLI
            </span>
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-cyan-950/80 border border-cyan-800 text-cyan-300 font-mono hidden sm:inline-block">
              GOD-MODE v16.0
            </span>
          </div>
        </div>

        {/* Model Picker */}
        <div className="relative group hidden md:block">
          <select
            value={currentModel}
            onChange={(e) => {
              setCurrentModel(e.target.value);
              audioEngine.playSFX('tone');
            }}
            className="appearance-none bg-slate-900 border border-slate-700/80 hover:border-cyan-500/50 text-slate-200 text-xs rounded px-2.5 py-1 pr-6 font-mono focus:outline-none focus:ring-1 focus:ring-cyan-500 cursor-pointer"
          >
            {MODEL_CATALOG.map((m) => (
              <option key={m.id} value={m.id} className="bg-slate-900 text-slate-200">
                [{m.provider.split(' ')[0]}] {m.name}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-2 pointer-events-none" />
        </div>
      </div>

      {/* Mood, Outfit & Controls */}
      <div className="flex items-center gap-1.5 sm:gap-2">
        {/* Mood Selector */}
        <div className="relative group">
          <select
            value={currentMood}
            onChange={(e) => {
              const m = e.target.value as MoodType;
              setCurrentMood(m);
              audioEngine.playSFX('notification');
            }}
            className="appearance-none bg-slate-900 border border-slate-700/80 hover:border-pink-500/50 text-xs rounded px-2 py-1 pr-5 font-mono text-pink-300 focus:outline-none cursor-pointer"
            title="Persona Mood"
          >
            {Object.keys(MOODS).map((key) => (
              <option key={key} value={key} className="bg-slate-900 text-pink-300">
                Mood: {MOODS[key as MoodType].name}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3 h-3 text-pink-400 absolute right-1.5 top-2 pointer-events-none" />
        </div>

        {/* Outfit Selector */}
        <div className="relative group hidden lg:block">
          <select
            value={currentOutfit}
            onChange={(e) => {
              const o = e.target.value as OutfitType;
              setCurrentOutfit(o);
              audioEngine.playSFX('click');
            }}
            className="appearance-none bg-slate-900 border border-slate-700/80 hover:border-emerald-500/50 text-xs rounded px-2 py-1 pr-5 font-mono text-emerald-300 focus:outline-none cursor-pointer"
            title="Persona Outfit"
          >
            {Object.keys(OUTFITS).map((key) => (
              <option key={key} value={key} className="bg-slate-900 text-emerald-300">
                Outfit: {OUTFITS[key as OutfitType].name}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3 h-3 text-emerald-400 absolute right-1.5 top-2 pointer-events-none" />
        </div>

        {/* VibeVoice TTM Voice Selector */}
        <div className="relative group hidden lg:block">
          <select
            value={currentVoice}
            onChange={(e) => {
              const v = e.target.value as VoiceName;
              setCurrentVoice(v);
              audioEngine.setCurrentVoice(v);
              audioEngine.playSFX('tone');
              audioEngine.speak(`VibeVoice active speaker switched to ${VOICES[v].name}.`, currentMood, true);
            }}
            className="appearance-none bg-slate-900 border border-slate-700/80 hover:border-pink-500/50 text-xs rounded px-2 py-1 pr-5 font-mono text-pink-300 focus:outline-none cursor-pointer"
            title="Microsoft VibeVoice TTM Engine"
          >
            {Object.keys(VOICES).map((key) => {
              const vKey = key as VoiceName;
              const isVV = VOICES[vKey].isVibeVoice;
              return (
                <option key={key} value={key} className="bg-slate-900 text-pink-300">
                  {isVV ? '🎙️ ' : ''}{VOICES[vKey].name}
                </option>
              );
            })}
          </select>
          <ChevronDown className="w-3 h-3 text-pink-400 absolute right-1.5 top-2 pointer-events-none" />
        </div>

        {/* Ambience Generator */}
        <div className="relative group hidden xl:block">
          <select
            value={currentAmbience}
            onChange={(e) => handleAmbienceChange(e.target.value as AmbienceType)}
            className="appearance-none bg-slate-900 border border-slate-700/80 hover:border-indigo-500/50 text-xs rounded px-2 py-1 pr-5 font-mono text-indigo-300 focus:outline-none cursor-pointer"
            title="Procedural Noise Ambience"
          >
            <option value="off" className="bg-slate-900 text-slate-400">Ambience: Off</option>
            <option value="white" className="bg-slate-900 text-indigo-300">White Noise</option>
            <option value="brown" className="bg-slate-900 text-indigo-300">Brownian Noise</option>
            <option value="pink" className="bg-slate-900 text-indigo-300">Pink Noise (6-pole)</option>
            <option value="rain" className="bg-slate-900 text-indigo-300">Rain & Storm</option>
            <option value="fire" className="bg-slate-900 text-indigo-300">Fireplace Crackle</option>
          </select>
          <Radio className="w-3 h-3 text-indigo-400 absolute right-1.5 top-2 pointer-events-none" />
        </div>

        {/* SFX Toggle */}
        <button
          onClick={handleSfxToggle}
          className={`p-1.5 rounded border transition-colors ${
            sfxEnabled
              ? 'bg-cyan-950/80 border-cyan-700 text-cyan-300 hover:bg-cyan-900/80'
              : 'bg-slate-900 border-slate-800 text-slate-500 hover:bg-slate-800'
          }`}
          title={sfxEnabled ? 'Procedural SFX Active (Click to mute)' : 'SFX Muted'}
        >
          {sfxEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
        </button>

        {/* Voice Toggle */}
        <button
          onClick={handleVoiceToggle}
          className={`p-1.5 rounded border transition-colors ${
            voiceEnabled
              ? 'bg-pink-950/80 border-pink-700 text-pink-300 hover:bg-pink-900/80'
              : 'bg-slate-900 border-slate-800 text-slate-500 hover:bg-slate-800'
          }`}
          title={voiceEnabled ? 'Neural Voice Synthesis Active (Click to mute)' : 'Voice Muted'}
        >
          {voiceEnabled ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
        </button>

        {/* Voice Status Indicator */}
        <div 
          className="hidden md:flex items-center gap-1.5 px-2 py-1 rounded bg-slate-900/90 border border-pink-900/60 text-slate-300 text-xs font-mono select-none"
          title={`Active TTS Provider: ${activeProvider} | Speaker: ${VOICES[currentVoice]?.name || currentVoice}`}
        >
          <span className="relative flex h-2 w-2">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${voiceEnabled ? 'bg-pink-400' : 'bg-slate-500'}`} />
            <span className={`relative inline-flex rounded-full h-2 w-2 ${voiceEnabled ? 'bg-pink-400' : 'bg-slate-500'}`} />
          </span>
          <span className="text-[10px] text-pink-300 font-semibold tracking-tight">
            {voiceEnabled ? activeProvider : 'Voice Muted'}
          </span>
        </div>

        {/* Audio Context Re-initialize Button */}
        <button
          onClick={handleReinitializeAudio}
          disabled={isReinitializing}
          className={`flex items-center gap-1 px-2 py-1 rounded border text-xs font-mono transition-all cursor-pointer ${
            reinitSuccess
              ? 'bg-emerald-950/90 border-emerald-600 text-emerald-300'
              : isReinitializing
              ? 'bg-cyan-950/80 border-cyan-700 text-cyan-300'
              : 'bg-slate-900 hover:bg-slate-800 border-slate-700 hover:border-cyan-500/60 text-slate-300 hover:text-cyan-200'
          }`}
          title="Re-initialize Audio Engine (resets Web Audio Context, SpeechSynthesis, and unlocks audio buffers if degraded)"
        >
          {reinitSuccess ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="hidden xl:inline text-[10px]">Audio Ready</span>
            </>
          ) : (
            <>
              <RotateCcw className={`w-3.5 h-3.5 text-cyan-400 ${isReinitializing ? 'animate-spin' : ''}`} />
              <span className="hidden xl:inline text-[10px]">
                {isReinitializing ? 'Resetting...' : 'Re-init Audio'}
              </span>
            </>
          )}
        </button>

        {/* Slash Command Palette Trigger */}
        <button
          onClick={onOpenCommandPalette}
          className="flex items-center gap-1 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 text-xs px-2 py-1 rounded font-mono transition-colors"
          title="Command Palette (40+ Slash Commands)"
        >
          <Command className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden sm:inline">Commands</span>
          <kbd className="text-[10px] bg-slate-800 text-slate-400 px-1 rounded border border-slate-700">/ </kbd>
        </button>

        <div className="h-4 w-px bg-slate-800 mx-1 hidden sm:block" />

        {/* View Switcher: Terminal / Split / Studio */}
        <div className="flex items-center bg-slate-900 border border-slate-800 rounded p-0.5">
          <button
            onClick={() => {
              setViewMode('terminal');
              audioEngine.playSFX('click');
            }}
            className={`p-1 rounded text-xs transition-colors flex items-center gap-1 px-1.5 ${
              viewMode === 'terminal'
                ? 'bg-cyan-500 text-slate-950 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Terminal REPL Mode"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden md:inline text-[11px]">REPL</span>
          </button>

          <button
            onClick={() => {
              setViewMode('split');
              audioEngine.playSFX('click');
            }}
            className={`p-1 rounded text-xs transition-colors flex items-center gap-1 px-1.5 hidden sm:flex ${
              viewMode === 'split'
                ? 'bg-cyan-500 text-slate-950 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Split Terminal & God-Mode Studio View"
          >
            <Columns className="w-3.5 h-3.5" />
            <span className="hidden md:inline text-[11px]">Split</span>
          </button>

          <button
            onClick={() => {
              setViewMode('studio');
              audioEngine.playSFX('click');
            }}
            className={`p-1 rounded text-xs transition-colors flex items-center gap-1 px-1.5 ${
              viewMode === 'studio'
                ? 'bg-cyan-500 text-slate-950 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
            title="Visual Studio Dashboard"
          >
            <Layers className="w-3.5 h-3.5" />
            <span className="hidden md:inline text-[11px]">Studio</span>
          </button>
        </div>
      </div>
    </header>
  );
};
