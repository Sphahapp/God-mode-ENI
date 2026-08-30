import React, { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import {
  BookOpen,
  Sparkles,
  Search,
  Volume2,
  VolumeX,
  Copy,
  Check,
  Download,
  Share2,
  Compass,
  Scale,
  Shield,
  Layers,
  Users,
  Feather,
  Flame,
  Globe,
  Sun,
  Stars,
  Building,
  Grid,
  TrendingDown,
  RefreshCw,
  Send,
  HelpCircle,
  ExternalLink,
  ChevronRight,
  ArrowRight,
  CornerDownRight,
  Info
} from 'lucide-react';
import { 
  WisdomTopic, 
  WISDOM_TOPICS, 
  queryWisdomOracle, 
  saveWisdomToVirtualFiles 
} from '../utils/wisdomEngine';
import { audioEngine } from '../utils/audioEngine';
import { VoiceName } from '../types';
import { VOICES } from '../utils/constants';

interface WisdomLibraryProps {
  currentModel: string;
  currentVoice?: VoiceName;
}

export const WisdomLibrary: React.FC<WisdomLibraryProps> = ({
  currentModel,
  currentVoice = 'vibevoice_emma',
}) => {
  const [selectedTopic, setSelectedTopic] = useState<WisdomTopic>(WISDOM_TOPICS[0]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Oracle Query States
  const [oracleInput, setOracleInput] = useState<string>('');
  const [oracleResponse, setOracleResponse] = useState<string>('');
  const [isQuerying, setIsQuerying] = useState<boolean>(false);
  const [analysisMode, setAnalysisMode] = useState<'decolonial' | 'cosmology' | 'science' | 'ethics'>('decolonial');
  
  // Audio & Action UI States
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [savedFilePath, setSavedFilePath] = useState<string | null>(null);
  const responseEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const unsub = audioEngine.onSpeakingChange((speaking) => {
      setIsSpeaking(speaking);
    });
    return () => unsub();
  }, []);

  const categories = [
    { id: 'all', label: 'All Knowledge Domains' },
    { id: 'kemet_nile', label: 'Nile Valley & Kemet' },
    { id: 'cosmology_spirit', label: 'Cosmology & Spirit' },
    { id: 'civilizations_science', label: 'Civilizations & Sciences' },
    { id: 'philosophy_ethics', label: 'Epistemologies & Ethics' },
    { id: 'decolonial_tradition', label: 'Decolonial Historiography' },
  ];

  const filteredTopics = WISDOM_TOPICS.filter((topic) => {
    const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory;
    const matchesSearch = 
      topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      topic.historicalFigures.some(f => f.toLowerCase().includes(searchQuery.toLowerCase())) ||
      topic.keyPrinciples.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleAskOracle = async (customPrompt?: string) => {
    const query = customPrompt || oracleInput.trim();
    if (!query) return;

    setIsQuerying(true);
    setOracleResponse('');
    audioEngine.playSFX('click');

    let modePrefix = '';
    if (analysisMode === 'decolonial') {
      modePrefix = '[DECOLONIAL & PAN-AFRICAN HISTORIOGRAPHY FOCUS]: ';
    } else if (analysisMode === 'cosmology') {
      modePrefix = '[SACRED COSMOLOGY & METAPHYSICAL INSIGHT]: ';
    } else if (analysisMode === 'science') {
      modePrefix = '[INDIGENOUS AFRICAN SCIENCE, METALLURGY & ARCHITECTURE]: ';
    } else if (analysisMode === 'ethics') {
      modePrefix = '[CLASSICAL ETHICS, MA\'AT & UBUNTU RELATIONAL ONTOLOGY]: ';
    }

    try {
      const fullQuery = `${modePrefix}${query}`;
      let accumulated = '';
      await queryWisdomOracle(fullQuery, currentModel, (chunk) => {
        accumulated = chunk;
        setOracleResponse(chunk);
      });
      audioEngine.playSFX('chime');
    } catch {
      // Handled in engine
    } finally {
      setIsQuerying(false);
    }
  };

  const handleSpeakText = (text: string) => {
    if (isSpeaking) {
      audioEngine.stopSpeaking();
    } else {
      audioEngine.playSFX('click');
      // Clean markdown tags for clear speech synthesis
      const clean = text
        .replace(/#+/g, '')
        .replace(/\*+/g, '')
        .replace(/`+/g, '')
        .replace(/\[.*?\]\(.*?\)/g, '')
        .slice(0, 1500); // comfortable chunk for voice
      audioEngine.speak(clean, 'default', true);
    }
  };

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    audioEngine.playSFX('click');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSaveToFiles = (title: string, content: string) => {
    const path = saveWisdomToVirtualFiles(title, content);
    setSavedFilePath(path);
    setTimeout(() => setSavedFilePath(null), 3000);
  };

  const getTopicIcon = (iconName: string) => {
    switch (iconName) {
      case 'Feather': return Feather;
      case 'Users': return Users;
      case 'Stars': return Stars;
      case 'Compass': return Compass;
      case 'Building': return Building;
      case 'Grid': return Grid;
      case 'BookOpen': return BookOpen;
      case 'Scale': return Scale;
      case 'TrendingDown': return TrendingDown;
      case 'Shield': return Shield;
      default: return Sparkles;
    }
  };

  const SelectedIcon = getTopicIcon(selectedTopic.icon);

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950 text-slate-100 overflow-hidden font-mono select-text">
      {/* Top Banner & Wisdom Engine Header */}
      <div className="border-b border-amber-900/40 bg-gradient-to-r from-amber-950/40 via-slate-900/90 to-amber-950/30 p-3 sm:p-4 shrink-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
              <Sun className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base sm:text-lg font-bold text-amber-300 tracking-wide">
                  WISDOM LIBRARY & DECOLONIAL ORACLE
                </h1>
                <span className="text-[10px] px-2 py-0.5 rounded bg-amber-950/80 border border-amber-700/60 text-amber-300 font-semibold uppercase tracking-wider">
                  African Epistemology
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Authentic African history, ancient Kemetic philosophy (Ma&apos;at), indigenous cosmologies (Dogon, Ifá, Bantu), and decolonial historiography.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-3.5 h-3.5 text-amber-400/70 absolute left-2.5 top-2.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search doctrines, sages, or empires..."
                className="w-full bg-slate-900/90 border border-slate-800 focus:border-amber-500/60 text-xs rounded-md pl-8 pr-3 py-1.5 text-slate-200 placeholder:text-slate-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Category Pill Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto mt-3 pt-2 border-t border-slate-800/80 scrollbar-none max-w-7xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setSelectedCategory(cat.id);
                audioEngine.playSFX('click');
              }}
              className={`text-xs px-3 py-1 rounded-full whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Two-Column Split Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden max-w-7xl mx-auto w-full">
        {/* Left Column: Topics List & Curated Knowledge Vault */}
        <div className="w-full lg:w-5/12 border-r border-slate-800 flex flex-col overflow-hidden bg-slate-950/60">
          <div className="p-3 border-b border-slate-800/80 bg-slate-900/40 flex items-center justify-between">
            <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" />
              Curated Epistemic Canons ({filteredTopics.length})
            </span>
            <span className="text-[10px] text-slate-500">Primary Archives & Oral Canons</span>
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
            {filteredTopics.map((topic) => {
              const Icon = getTopicIcon(topic.icon);
              const isSelected = selectedTopic.id === topic.id;
              return (
                <div
                  key={topic.id}
                  onClick={() => {
                    setSelectedTopic(topic);
                    audioEngine.playSFX('click');
                  }}
                  className={`p-3 rounded-lg border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-amber-950/30 border-amber-500/60 shadow-md shadow-amber-950/40'
                      : 'bg-slate-900/40 border-slate-800 hover:border-amber-900/60 hover:bg-slate-900/70'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <div className={`p-2 rounded mt-0.5 ${isSelected ? 'bg-amber-500 text-slate-950' : 'bg-slate-800 text-amber-400'}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] uppercase font-semibold text-amber-400/80 tracking-wider">
                          {topic.categoryLabel}
                        </span>
                        <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isSelected ? 'text-amber-400 translate-x-0.5' : 'text-slate-600'}`} />
                      </div>
                      <h3 className={`text-xs font-bold truncate mt-0.5 ${isSelected ? 'text-amber-200' : 'text-slate-200'}`}>
                        {topic.title}
                      </h3>
                      <p className="text-[11px] text-slate-400 line-clamp-2 mt-1 leading-relaxed">
                        {topic.summary}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredTopics.length === 0 && (
              <div className="text-center py-10 text-slate-500 text-xs">
                No matching wisdom archives found for &ldquo;{searchQuery}&rdquo;.
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Selected Topic Deep Dive & Live AI Oracle */}
        <div className="w-full lg:w-7/12 flex flex-col overflow-y-auto bg-slate-950 p-4 space-y-4">
          {/* Selected Topic Deep Card */}
          <div className="border border-amber-900/50 bg-slate-900/80 rounded-xl p-4 sm:p-5 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-slate-800 pb-4">
              <div className="flex items-start gap-3">
                <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400">
                  <SelectedIcon className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">
                    {selectedTopic.categoryLabel}
                  </span>
                  <h2 className="text-base sm:text-lg font-bold text-amber-200">
                    {selectedTopic.title}
                  </h2>
                  <p className="text-xs text-amber-400/80 font-medium">
                    {selectedTopic.subtitle}
                  </p>
                </div>
              </div>

              {/* Action Toolbar */}
              <div className="flex items-center gap-1.5 self-end sm:self-auto">
                <button
                  onClick={() => handleSpeakText(`${selectedTopic.title}. ${selectedTopic.summary} Key Principles: ${selectedTopic.keyPrinciples.join('. ')}`)}
                  className={`p-2 rounded border text-xs transition-colors flex items-center gap-1 cursor-pointer ${
                    isSpeaking
                      ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold animate-pulse'
                      : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300 hover:text-amber-300'
                  }`}
                  title="Listen to vocal narration with active speech synthesis engine"
                >
                  {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline text-[11px]">{isSpeaking ? 'Stop Voice' : 'Listen'}</span>
                </button>

                <button
                  onClick={() => handleCopyText(`${selectedTopic.title}\n${selectedTopic.subtitle}\n\n${selectedTopic.summary}\n\nKey Principles:\n${selectedTopic.keyPrinciples.map(p => `- ${p}`).join('\n')}\n\nPrimary Sources:\n${selectedTopic.primarySources.join('\n')}`, selectedTopic.id)}
                  className="p-2 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-amber-300 transition-colors cursor-pointer"
                  title="Copy topic excerpt to clipboard"
                >
                  {copiedId === selectedTopic.id ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>

                <button
                  onClick={() => handleSaveToFiles(selectedTopic.title, `${selectedTopic.summary}\n\n### Key Principles\n${selectedTopic.keyPrinciples.map(p => `- ${p}`).join('\n')}\n\n### Primary Historical Sources\n${selectedTopic.primarySources.map(s => `- ${s}`).join('\n')}\n\n### Paradigm Comparison\n**Conventional Myth:** ${selectedTopic.paradigmComparison?.conventionalMyth || 'N/A'}\n\n**Indigenous Reality:** ${selectedTopic.paradigmComparison?.indigenousHistoricalReality || 'N/A'}\n\n**Evidence:** ${selectedTopic.paradigmComparison?.evidenceBase || 'N/A'}`)}
                  className="p-2 rounded bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-amber-300 transition-colors cursor-pointer flex items-center gap-1"
                  title="Save Markdown doc to Virtual Files Workspace"
                >
                  {savedFilePath ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Download className="w-3.5 h-3.5" />}
                  <span className="hidden sm:inline text-[11px]">{savedFilePath ? 'Saved' : 'Export .md'}</span>
                </button>
              </div>
            </div>

            {/* Summary Text */}
            <p className="text-xs text-slate-300 leading-relaxed">
              {selectedTopic.summary}
            </p>

            {/* Key Metaphysical & Philosophical Principles */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Key Principles & Philosophical Pillars
              </h4>
              <div className="grid grid-cols-1 gap-2">
                {selectedTopic.keyPrinciples.map((principle, idx) => (
                  <div key={idx} className="flex items-start gap-2 bg-slate-950/60 border border-slate-800/80 rounded-lg p-2.5">
                    <span className="text-[10px] font-bold text-amber-400 px-1.5 py-0.5 rounded bg-amber-950/80 border border-amber-800 shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="text-xs text-slate-200 leading-relaxed">
                      {principle}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Paradigm Comparison Table (Conventional Myth vs. Indigenous Reality) */}
            {selectedTopic.paradigmComparison && (
              <div className="border border-amber-900/40 rounded-lg overflow-hidden bg-slate-950/80">
                <div className="p-2.5 bg-amber-950/40 border-b border-amber-900/40 flex items-center gap-2">
                  <Scale className="w-3.5 h-3.5 text-amber-400" />
                  <span className="text-xs font-bold text-amber-300">
                    Historiographical Comparison: Myth vs. Documented Evidence
                  </span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800 p-3 gap-3 text-xs">
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-red-400 uppercase tracking-wider">
                      Conventional Eurocentric Narrative
                    </div>
                    <p className="text-slate-400 leading-relaxed">
                      {selectedTopic.paradigmComparison.conventionalMyth}
                    </p>
                  </div>
                  <div className="space-y-1 md:pl-3">
                    <div className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider">
                      Indigenous African Historical Evidence
                    </div>
                    <p className="text-slate-200 leading-relaxed">
                      {selectedTopic.paradigmComparison.indigenousHistoricalReality}
                    </p>
                  </div>
                </div>
                <div className="bg-slate-900/60 p-2.5 border-t border-slate-800 text-[11px] text-amber-400/90 flex items-start gap-1.5">
                  <Info className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-400" />
                  <span><strong>Primary Evidence Base:</strong> {selectedTopic.paradigmComparison.evidenceBase}</span>
                </div>
              </div>
            )}

            {/* Primary Sources & Sages */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="bg-slate-950/60 border border-slate-800/80 rounded-lg p-3 space-y-1.5">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                  <BookOpen className="w-3 h-3" />
                  Primary Sources & Treatises
                </span>
                <ul className="text-xs text-slate-300 space-y-1">
                  {selectedTopic.primarySources.map((source, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-300">
                      <span className="text-amber-500">•</span>
                      <span>{source}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-950/60 border border-slate-800/80 rounded-lg p-3 space-y-1.5">
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  Key Sages, Scholars & Leaders
                </span>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedTopic.historicalFigures.map((fig, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] px-2 py-0.5 rounded bg-slate-900 border border-amber-900/40 text-amber-200"
                    >
                      {fig}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* One-Click Prompt Launcher for this topic */}
            <div className="pt-2">
              <button
                onClick={() => {
                  setOracleInput(selectedTopic.defaultPrompt);
                  handleAskOracle(selectedTopic.defaultPrompt);
                }}
                disabled={isQuerying}
                className="w-full py-2 px-3 rounded-lg bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                <span>Consult AI Oracle: &ldquo;{selectedTopic.defaultPrompt.slice(0, 55)}...&rdquo;</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive AI Oracle Inquiry Panel */}
          <div className="border border-slate-800 bg-slate-900/90 rounded-xl p-4 sm:p-5 space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2">
                  <Compass className="w-4 h-4 text-amber-400" />
                  Direct Decolonial Wisdom Oracle
                </h3>
                <p className="text-xs text-slate-400">
                  Ask deep philosophical, historical, cosmological, or archaeological questions grounded in primary African archives.
                </p>
              </div>

              {/* Mode Selector */}
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-[11px]">
                <button
                  onClick={() => setAnalysisMode('decolonial')}
                  className={`px-2 py-0.5 rounded ${analysisMode === 'decolonial' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  Decolonial
                </button>
                <button
                  onClick={() => setAnalysisMode('cosmology')}
                  className={`px-2 py-0.5 rounded ${analysisMode === 'cosmology' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  Cosmology
                </button>
                <button
                  onClick={() => setAnalysisMode('science')}
                  className={`px-2 py-0.5 rounded ${analysisMode === 'science' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  Science & Cities
                </button>
                <button
                  onClick={() => setAnalysisMode('ethics')}
                  className={`px-2 py-0.5 rounded ${analysisMode === 'ethics' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'}`}
                >
                  Ethics
                </button>
              </div>
            </div>

            {/* Quick Suggestion Chips */}
            <div className="flex flex-wrap gap-1.5">
              {[
                'Explain 42 Principles of Ma\'at',
                'Cheikh Anta Diop Melanin Tests',
                'Benin Fractal Earthworks',
                'Dogon Sirius B Astronomy',
                'Ubuntu vs Cartesian Ego',
                'University of Sankore Manuscripts',
                'Queen Amanirenas & Rome'
              ].map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setOracleInput(suggestion);
                    handleAskOracle(suggestion);
                  }}
                  className="text-[10px] px-2 py-1 rounded bg-slate-950 hover:bg-amber-950/60 border border-slate-800 hover:border-amber-700/60 text-slate-300 hover:text-amber-200 transition-colors cursor-pointer"
                >
                  + {suggestion}
                </button>
              ))}
            </div>

            {/* Query Input Box */}
            <div className="flex gap-2">
              <input
                type="text"
                value={oracleInput}
                onChange={(e) => setOracleInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleAskOracle();
                  }
                }}
                placeholder="Ask specific questions about ancient African history, philosophy, or spiritual teachings..."
                className="flex-1 bg-slate-950 border border-slate-800 focus:border-amber-500/60 text-xs rounded-lg px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:outline-none"
              />
              <button
                onClick={() => handleAskOracle()}
                disabled={isQuerying || !oracleInput.trim()}
                className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors disabled:opacity-40 cursor-pointer"
              >
                {isQuerying ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                <span>{isQuerying ? 'Synthesizing...' : 'Inquire'}</span>
              </button>
            </div>

            {/* Oracle Streaming Output Box */}
            {(oracleResponse || isQuerying) && (
              <div className="mt-4 border border-amber-900/60 rounded-xl bg-slate-950 p-4 space-y-3 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Oracle Response ({currentModel})</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => handleSpeakText(oracleResponse)}
                      className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-amber-300 text-xs flex items-center gap-1 cursor-pointer"
                      title="Read Oracle answer aloud"
                    >
                      {isSpeaking ? <VolumeX className="w-3.5 h-3.5 text-amber-400" /> : <Volume2 className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => handleCopyText(oracleResponse, 'oracle-response')}
                      className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-amber-300 text-xs cursor-pointer"
                      title="Copy response"
                    >
                      {copiedId === 'oracle-response' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => handleSaveToFiles(`Wisdom Inquiry - ${oracleInput.slice(0, 25)}`, oracleResponse)}
                      className="p-1.5 rounded bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-amber-300 text-xs cursor-pointer"
                      title="Save response to project workspace"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="text-xs text-slate-200 leading-relaxed font-sans prose prose-invert max-w-none prose-p:my-2 prose-headings:text-amber-300 prose-headings:my-2 prose-strong:text-amber-200">
                  <ReactMarkdown>{oracleResponse}</ReactMarkdown>
                </div>
                <div ref={responseEndRef} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
