import React, { useState, useEffect } from 'react';
import { 
  Bot, 
  FileCode, 
  Sparkles, 
  Brain, 
  Globe, 
  UploadCloud, 
  Music, 
  Cpu, 
  Play, 
  Plus, 
  Trash2, 
  Download, 
  CheckCircle, 
  RefreshCw, 
  Search, 
  ExternalLink, 
  Volume2, 
  ShieldAlert, 
  FileText, 
  Database,
  Layers,
  ArrowRight,
  Maximize2,
  BookOpen,
  Sun
} from 'lucide-react';
import { WisdomLibrary } from './WisdomLibrary';
import { 
  AgentWorker, 
  ProactiveSuggestion, 
  VirtualFile, 
  NexusSkill, 
  NexusScaffold, 
  PreferenceEntry, 
  KnowledgeEntry, 
  LeadResult, 
  UploadedFileMeta, 
  MoodType, 
  AmbienceType, 
  VoiceName,
  SFXType
} from '../types';
import { agentArmy } from '../utils/agentArmy';
import { builderEngine } from '../utils/builderEngine';
import { nexusStore } from '../utils/nexusStore';
import { memoryStore } from '../utils/memoryStore';
import { webAutomation } from '../utils/webAutomation';
import { uploadManager } from '../utils/uploadManager';
import { audioEngine } from '../utils/audioEngine';
import { MODEL_CATALOG, MOODS, VOICES, OUTFITS } from '../utils/constants';

interface VisualStudioProps {
  currentModel: string;
  setCurrentModel: (m: string) => void;
  currentMood: MoodType;
  setCurrentMood: (m: MoodType) => void;
  currentAmbience: AmbienceType;
  setCurrentAmbience: (a: AmbienceType) => void;
  currentVoice: VoiceName;
  setCurrentVoice: (v: VoiceName) => void;
  onOpenImage?: (url: string) => void;
}

export const VisualStudio: React.FC<VisualStudioProps> = ({
  currentModel,
  setCurrentModel,
  currentMood,
  setCurrentMood,
  currentAmbience,
  setCurrentAmbience,
  currentVoice,
  setCurrentVoice,
  onOpenImage,
}) => {
  const [activeTab, setActiveTab] = useState<'wisdom' | 'agents' | 'builder' | 'nexus' | 'memory' | 'web' | 'uploads' | 'audio' | 'models'>('wisdom');

  // Live state subscriptions
  const [workers, setWorkers] = useState<AgentWorker[]>(agentArmy.getWorkers());
  const [suggestions, setSuggestions] = useState<ProactiveSuggestion[]>(agentArmy.getSuggestions());
  const [files, setFiles] = useState<VirtualFile[]>(builderEngine.getFiles());
  const [selectedFile, setSelectedFile] = useState<VirtualFile | null>(files[0] || null);
  const [fileContent, setFileContent] = useState<string>(files[0]?.content || '');
  const [skills, setSkills] = useState<NexusSkill[]>(nexusStore.getSkills());
  const [scaffolds, setScaffolds] = useState<NexusScaffold[]>(nexusStore.getScaffolds());
  const [preferences, setPreferences] = useState<PreferenceEntry[]>(memoryStore.getAllPreferences());
  const [knowledge, setKnowledge] = useState<KnowledgeEntry[]>(memoryStore.getAllKnowledge());
  const [uploads, setUploads] = useState<UploadedFileMeta[]>(uploadManager.getUploads());
  const [webStatus, setWebStatus] = useState(webAutomation.getStatus());

  // Input states
  const [newPrefKey, setNewPrefKey] = useState('');
  const [newPrefVal, setNewPrefVal] = useState('');
  const [newKnowEntity, setNewKnowEntity] = useState('');
  const [newKnowAttr, setNewKnowAttr] = useState('');
  const [newKnowVal, setNewKnowVal] = useState('');
  const [taskInput, setTaskInput] = useState('');
  const [selectedWorkerId, setSelectedWorkerId] = useState<string>(workers[0]?.id || '');
  const [skillFilter, setSkillFilter] = useState('');
  const [leadCompanyInput, setLeadCompanyInput] = useState('');
  const [voiceTestText, setVoiceTestText] = useState('Greetings SPHAHh. All systems in ENI God-Mode Studio are operating flawlessly.');

  useEffect(() => {
    const unsub1 = agentArmy.subscribe(() => {
      setWorkers(agentArmy.getWorkers());
      setSuggestions(agentArmy.getSuggestions());
    });
    const unsub2 = builderEngine.subscribe(() => {
      const all = builderEngine.getFiles();
      setFiles(all);
      if (selectedFile) {
        const updated = builderEngine.getFile(selectedFile.path);
        if (updated) setFileContent(updated.content);
      }
    });
    const unsub3 = nexusStore.subscribe(() => {
      setSkills(nexusStore.getSkills());
      setScaffolds(nexusStore.getScaffolds());
    });
    const unsub4 = memoryStore.subscribe(() => {
      setPreferences(memoryStore.getAllPreferences());
      setKnowledge(memoryStore.getAllKnowledge());
    });
    const unsub5 = uploadManager.subscribe(() => {
      setUploads(uploadManager.getUploads());
    });
    const unsub6 = webAutomation.subscribe(() => {
      setWebStatus(webAutomation.getStatus());
    });

    return () => {
      unsub1();
      unsub2();
      unsub3();
      unsub4();
      unsub5();
      unsub6();
    };
  }, [selectedFile]);

  // Tab switcher
  const tabs = [
    { id: 'wisdom', name: 'Wisdom Library', icon: BookOpen, badge: 'African Philosophy & History' },
    { id: 'agents', name: 'Agent Army (Swarm)', icon: Bot, badge: '3 Workers' },
    { id: 'builder', name: 'Builder Workspace', icon: FileCode, badge: `${files.length} Files` },
    { id: 'nexus', name: 'Nexus SkillForge', icon: Sparkles, badge: '19 Skills' },
    { id: 'memory', name: 'Long-Term Memory', icon: Brain, badge: 'EAV Graph' },
    { id: 'web', name: 'Web & Scraping Suite', icon: Globe, badge: 'Selenium' },
    { id: 'uploads', name: 'Uploads & Extractor', icon: UploadCloud, badge: '100+ Exts' },
    { id: 'audio', name: 'Audio Synth & Voice', icon: Music, badge: '7 SFX' },
    { id: 'models', name: 'Model Matrix', icon: Cpu, badge: '17+ Models' },
  ];

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-950 text-slate-100 overflow-hidden font-mono select-text">
      {/* Studio Sub-Navigation Bar */}
      <div className="h-10 border-b border-slate-800 bg-slate-900/80 px-2 flex items-center gap-1 overflow-x-auto select-none shrink-0 scrollbar-none">
        {tabs.map((t) => {
          const Icon = t.icon;
          const isActive = activeTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => {
                setActiveTab(t.id as any);
                audioEngine.playSFX('click');
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded text-xs whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 font-bold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.name}</span>
              {t.badge && (
                <span className="text-[10px] px-1 py-0.2 rounded bg-slate-800 text-slate-400 font-normal">
                  {t.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Main Studio Tab Body */}
      {activeTab === 'wisdom' ? (
        <WisdomLibrary currentModel={currentModel} currentVoice={currentVoice} />
      ) : (
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* ── TAB 1: AGENT ARMY ── */}
          {activeTab === 'agents' && (
          <div className="space-y-4 max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-base font-bold text-cyan-400 flex items-center gap-2">
                  <Bot className="w-5 h-5" />
                  Agent Army Swarm Manager (ThreadPoolExecutor: 3)
                </h2>
                <p className="text-xs text-slate-400">
                  Parallel autonomous workers executing systems, coding, and OSINT scraping tasks.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Autonomous Proactive Agent:</span>
                <button
                  onClick={() => {
                    const next = !agentArmy.getAutonomousEnabled();
                    agentArmy.setAutonomousEnabled(next);
                    audioEngine.playSFX('tone');
                  }}
                  className={`text-xs px-2.5 py-1 rounded border font-semibold ${
                    agentArmy.getAutonomousEnabled()
                      ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
                      : 'bg-slate-900 border-slate-800 text-slate-500'
                  }`}
                >
                  {agentArmy.getAutonomousEnabled() ? 'ACTIVE (Proactive)' : 'PAUSED'}
                </button>
              </div>
            </div>

            {/* Workers Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {workers.map((worker) => (
                <div key={worker.id} className="border border-slate-800 bg-slate-900/60 rounded-lg p-3 space-y-2.5">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-200">{worker.name}</div>
                      <div className="text-[11px] text-slate-400 leading-tight">{worker.role}</div>
                    </div>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase ${
                        worker.status === 'working'
                          ? 'bg-amber-950 border border-amber-700 text-amber-300 animate-pulse'
                          : 'bg-emerald-950 border border-emerald-800 text-emerald-400'
                      }`}
                    >
                      {worker.status}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div>
                    <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                      <span>Progress</span>
                      <span>{worker.progress}%</span>
                    </div>
                    <div className="w-full bg-slate-800 h-1.5 rounded overflow-hidden">
                      <div
                        className="bg-cyan-400 h-full transition-all duration-300"
                        style={{ width: `${worker.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Stats & Logs */}
                  <div className="flex justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800/80">
                    <span>Tasks Completed: <strong className="text-slate-200">{worker.completedTasks}</strong></span>
                    <span>Speed: <strong className="text-cyan-300">{worker.speed}</strong></span>
                  </div>

                  <div className="bg-slate-950/80 border border-slate-800 rounded p-1.5 text-[10px] text-slate-400 h-16 overflow-y-auto font-mono">
                    {worker.logs.slice(-3).map((l, i) => (
                      <div key={i}>{l}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Manual Task Dispatch Bar */}
            <div className="border border-slate-800 bg-slate-900/80 rounded-lg p-3 space-y-2">
              <div className="text-xs font-bold text-slate-300">Dispatch Task to Worker</div>
              <div className="flex flex-col sm:flex-row items-center gap-2">
                <select
                  value={selectedWorkerId}
                  onChange={(e) => setSelectedWorkerId(e.target.value)}
                  className="bg-slate-950 border border-slate-700 rounded text-xs px-2.5 py-1.5 text-slate-200 w-full sm:w-64"
                >
                  {workers.map((w) => (
                    <option key={w.id} value={w.id}>
                      {w.name}
                    </option>
                  ))}
                </select>

                <input
                  type="text"
                  value={taskInput}
                  onChange={(e) => setTaskInput(e.target.value)}
                  placeholder="e.g. Audit kernel memory hooks, Refactor REST API router..."
                  className="flex-1 bg-slate-950 border border-slate-700 rounded text-xs px-3 py-1.5 text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 w-full"
                />

                <button
                  onClick={async () => {
                    if (!taskInput.trim()) return;
                    audioEngine.playSFX('click');
                    const task = taskInput;
                    setTaskInput('');
                    await agentArmy.assignTask(selectedWorkerId || workers[0].id, task);
                    audioEngine.playSFX('notification');
                  }}
                  className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs px-4 py-1.5 rounded flex items-center gap-1 shrink-0 w-full sm:w-auto justify-center"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Dispatch
                </button>
              </div>
            </div>

            {/* Proactive Suggestions */}
            <div className="border border-slate-800 bg-slate-900/40 rounded-lg p-3 space-y-2">
              <div className="text-xs font-bold text-cyan-300 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Autonomous Proactive Suggestions
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                {suggestions.map((sug) => (
                  <div key={sug.id} className="border border-slate-800 bg-slate-900/80 rounded p-2.5 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-200">{sug.title}</span>
                      <span className="text-[9px] uppercase px-1 py-0.2 rounded bg-slate-800 text-cyan-300">
                        {sug.category}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug">{sug.content}</p>
                    <button
                      onClick={() => {
                        agentArmy.applySuggestion(sug.id);
                        audioEngine.playSFX('chime');
                      }}
                      disabled={sug.applied}
                      className={`w-full text-xs py-1 rounded font-semibold transition-colors ${
                        sug.applied
                          ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          : 'bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40'
                      }`}
                    >
                      {sug.applied ? 'Applied' : 'Apply Suggestion'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 2: BUILDER WORKSPACE ── */}
        {activeTab === 'builder' && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 h-full max-w-6xl mx-auto">
            {/* File Tree */}
            <div className="border border-slate-800 bg-slate-900/60 rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="text-xs font-bold text-cyan-400">Virtual Filesystem</span>
                <button
                  onClick={() => {
                    const name = prompt('Enter relative file path (e.g. src/utils/helper.py):');
                    if (name) {
                      const f = builderEngine.writeFile(name, `# ${name}\n`);
                      setSelectedFile(f);
                      setFileContent(f.content);
                      audioEngine.playSFX('click');
                    }
                  }}
                  className="p-1 hover:text-cyan-300 text-slate-400"
                  title="Create New File"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-1 overflow-y-auto max-h-96">
                {files.map((file) => (
                  <div
                    key={file.path}
                    onClick={() => {
                      setSelectedFile(file);
                      setFileContent(file.content);
                      audioEngine.playSFX('click');
                    }}
                    className={`flex items-center justify-between px-2 py-1.5 rounded text-xs cursor-pointer transition-colors ${
                      selectedFile?.path === file.path
                        ? 'bg-cyan-950/80 border border-cyan-700 text-cyan-300 font-bold'
                        : 'hover:bg-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 truncate">
                      <FileCode className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{file.path}</span>
                    </div>
                    <span className="text-[10px] text-slate-500">{file.size} B</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Code Editor */}
            <div className="lg:col-span-3 border border-slate-800 bg-slate-900/60 rounded-lg p-3 flex flex-col space-y-2">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-slate-200">
                    {selectedFile ? selectedFile.path : 'No File Selected'}
                  </span>
                  {selectedFile && (
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400">
                      {selectedFile.category}
                    </span>
                  )}
                </div>

                {selectedFile && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        builderEngine.writeFile(selectedFile.path, fileContent);
                        audioEngine.playSFX('tone');
                      }}
                      className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold px-3 py-1 rounded"
                    >
                      Save Changes
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Delete ${selectedFile.path}?`)) {
                          builderEngine.deleteFile(selectedFile.path);
                          setSelectedFile(files[0] || null);
                          audioEngine.playSFX('click');
                        }
                      }}
                      className="p-1 text-slate-500 hover:text-rose-400"
                      title="Delete File"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <textarea
                value={fileContent}
                onChange={(e) => setFileContent(e.target.value)}
                placeholder="// Code contents..."
                className="flex-1 min-h-[300px] bg-slate-950 border border-slate-800 rounded p-3 text-xs sm:text-sm font-mono text-slate-200 focus:outline-none focus:border-cyan-500 leading-relaxed resize-y"
              />
            </div>
          </div>
        )}

        {/* ── TAB 3: NEXUS SKILLFORGE ── */}
        {activeTab === 'nexus' && (
          <div className="space-y-4 max-w-6xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-base font-bold text-cyan-400 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Nexus SkillForge, Scaffolds & Orchestrator
                </h2>
                <p className="text-xs text-slate-400">
                  19 pre-installed sovereign skills, architectural project blueprints, and autonomous run plans.
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  value={skillFilter}
                  onChange={(e) => setSkillFilter(e.target.value)}
                  placeholder="Filter skills & scaffolds..."
                  className="w-full bg-slate-900 border border-slate-700 rounded text-xs px-2.5 py-1.5 text-slate-100 placeholder:text-slate-500"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-2 pointer-events-none" />
              </div>
            </div>

            {/* Installed Skills Grid */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-300">Installed Skill Bundles</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {skills
                  .filter((s) => s.name.toLowerCase().includes(skillFilter.toLowerCase()) || s.description.toLowerCase().includes(skillFilter.toLowerCase()))
                  .map((skill) => (
                    <div key={skill.id} className="border border-slate-800 bg-slate-900/60 rounded-lg p-3 space-y-2">
                      <div className="flex items-start justify-between">
                        <div>
                          <div className="text-xs font-bold text-cyan-300">{skill.displayName}</div>
                          <div className="text-[10px] text-slate-500">{skill.source} (v{skill.version})</div>
                        </div>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-800 text-emerald-400 font-bold">
                          {skill.auditScore}/100
                        </span>
                      </div>

                      <p className="text-[11px] text-slate-400 leading-snug line-clamp-2">{skill.description}</p>

                      <div className="flex items-center gap-1 pt-1">
                        <button
                          onClick={() => {
                            const res = nexusStore.auditSkill(skill.id);
                            alert(res.report);
                            audioEngine.playSFX('notification');
                          }}
                          className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] py-1 rounded"
                        >
                          Audit
                        </button>
                        <button
                          onClick={() => {
                            const res = nexusStore.healSkill(skill.id);
                            alert(res);
                            audioEngine.playSFX('chime');
                          }}
                          className="flex-1 bg-cyan-950 hover:bg-cyan-900 text-cyan-300 border border-cyan-700 text-[11px] py-1 rounded"
                        >
                          Heal
                        </button>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Scaffolds Catalog */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <div className="text-xs font-bold text-slate-300">Scaffolds & Architectural Blueprints</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {scaffolds.map((scaffold) => (
                  <div key={scaffold.id} className="border border-slate-800 bg-slate-900/60 rounded-lg p-3 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-xs font-bold text-slate-200">{scaffold.name}</div>
                        <div className="text-[10px] text-slate-500">{scaffold.category}</div>
                      </div>
                      <button
                        onClick={() => {
                          for (const f of scaffold.files) {
                            builderEngine.writeFile(f.path, f.content);
                          }
                          audioEngine.playSFX('startup');
                          alert(`Scaffold "${scaffold.name}" files deployed to Virtual Filesystem!`);
                        }}
                        className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-[11px] font-bold px-2.5 py-1 rounded flex items-center gap-1"
                      >
                        <Plus className="w-3 h-3" /> Deploy
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug">{scaffold.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 4: LONG-TERM MEMORY ── */}
        {activeTab === 'memory' && (
          <div className="space-y-4 max-w-6xl mx-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-base font-bold text-cyan-400 flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  SQLite Long-Term Memory & EAV Knowledge Graph
                </h2>
                <p className="text-xs text-slate-400">
                  Persistent preferences, relationship graph triples, and emotional telemetry across sessions.
                </p>
              </div>
              <button
                onClick={() => {
                  const blob = new Blob([JSON.stringify(memoryStore, null, 2)], { type: 'application/json' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'eni_memory_backup.json';
                  a.click();
                  audioEngine.playSFX('tone');
                }}
                className="bg-slate-900 border border-slate-700 hover:bg-slate-800 text-xs px-3 py-1.5 rounded text-slate-300 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Export JSON
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Preferences Table */}
              <div className="border border-slate-800 bg-slate-900/60 rounded-lg p-3 space-y-3">
                <div className="text-xs font-bold text-slate-200">Stored Preferences</div>
                <div className="space-y-1.5 max-h-60 overflow-y-auto">
                  {preferences.map((p) => (
                    <div key={p.id} className="flex items-center justify-between bg-slate-950/80 p-2 rounded text-xs border border-slate-800/80">
                      <div>
                        <span className="text-cyan-400 font-bold">{p.key}:</span>
                        <span className="text-slate-300 ml-1.5">{p.value}</span>
                      </div>
                      <button
                        onClick={() => {
                          memoryStore.deletePreference(p.id);
                          audioEngine.playSFX('click');
                        }}
                        className="text-slate-500 hover:text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add Preference Input */}
                <div className="flex gap-2 pt-2 border-t border-slate-800">
                  <input
                    type="text"
                    value={newPrefKey}
                    onChange={(e) => setNewPrefKey(e.target.value)}
                    placeholder="Key (e.g. favorite_color)"
                    className="flex-1 bg-slate-950 border border-slate-700 rounded text-xs px-2 py-1 text-slate-200"
                  />
                  <input
                    type="text"
                    value={newPrefVal}
                    onChange={(e) => setNewPrefVal(e.target.value)}
                    placeholder="Value"
                    className="flex-1 bg-slate-950 border border-slate-700 rounded text-xs px-2 py-1 text-slate-200"
                  />
                  <button
                    onClick={() => {
                      if (newPrefKey && newPrefVal) {
                        memoryStore.savePreference(newPrefKey, newPrefVal);
                        setNewPrefKey('');
                        setNewPrefVal('');
                        audioEngine.playSFX('click');
                      }
                    }}
                    className="bg-cyan-500 text-slate-950 font-bold text-xs px-3 py-1 rounded"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Knowledge Graph EAV */}
              <div className="border border-slate-800 bg-slate-900/60 rounded-lg p-3 space-y-3">
                <div className="text-xs font-bold text-slate-200">Knowledge Graph Triples (EAV)</div>
                <div className="space-y-1.5 max-h-60 overflow-y-auto">
                  {knowledge.map((k) => (
                    <div key={k.id} className="flex items-center justify-between bg-slate-950/80 p-2 rounded text-xs border border-slate-800/80">
                      <div>
                        <span className="text-emerald-400 font-bold">[{k.entity}]</span>
                        <span className="text-slate-400 mx-1">→ {k.attribute} =</span>
                        <span className="text-slate-200 font-semibold">{k.value}</span>
                      </div>
                      <button
                        onClick={() => {
                          memoryStore.deleteKnowledge(k.id);
                          audioEngine.playSFX('click');
                        }}
                        className="text-slate-500 hover:text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add Knowledge Input */}
                <div className="flex gap-1.5 pt-2 border-t border-slate-800">
                  <input
                    type="text"
                    value={newKnowEntity}
                    onChange={(e) => setNewKnowEntity(e.target.value)}
                    placeholder="Entity"
                    className="w-24 bg-slate-950 border border-slate-700 rounded text-xs px-2 py-1 text-slate-200"
                  />
                  <input
                    type="text"
                    value={newKnowAttr}
                    onChange={(e) => setNewKnowAttr(e.target.value)}
                    placeholder="Attribute"
                    className="w-24 bg-slate-950 border border-slate-700 rounded text-xs px-2 py-1 text-slate-200"
                  />
                  <input
                    type="text"
                    value={newKnowVal}
                    onChange={(e) => setNewKnowVal(e.target.value)}
                    placeholder="Value"
                    className="flex-1 bg-slate-950 border border-slate-700 rounded text-xs px-2 py-1 text-slate-200"
                  />
                  <button
                    onClick={() => {
                      if (newKnowEntity && newKnowAttr && newKnowVal) {
                        memoryStore.saveKnowledge(newKnowEntity, newKnowAttr, newKnowVal);
                        setNewKnowEntity('');
                        setNewKnowAttr('');
                        setNewKnowVal('');
                        audioEngine.playSFX('click');
                      }
                    }}
                    className="bg-emerald-500 text-slate-950 font-bold text-xs px-3 py-1 rounded"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 5: WEB & SCRAPING SUITE ── */}
        {activeTab === 'web' && (
          <div className="space-y-4 max-w-6xl mx-auto">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h2 className="text-base font-bold text-cyan-400 flex items-center gap-2">
                  <Globe className="w-5 h-5" />
                  Selenium Web Automation, FormFiller & Intelligence
                </h2>
                <p className="text-xs text-slate-400">
                  Headless browser orchestration, lead data extraction, and Facebook intelligence reports.
                </p>
              </div>
            </div>

            {/* Browser Simulator Bar */}
            <div className="border border-slate-800 bg-slate-900/80 rounded-lg p-3 space-y-2">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={webStatus.currentUrl}
                  readOnly
                  className="flex-1 bg-slate-950 border border-slate-700 rounded text-xs px-3 py-1.5 text-cyan-300 font-mono"
                />
                <button
                  onClick={() => {
                    webAutomation.openBrowser('https://github.com');
                    audioEngine.playSFX('click');
                  }}
                  className="bg-cyan-500 text-slate-950 font-bold text-xs px-3 py-1.5 rounded"
                >
                  Navigate
                </button>
                <button
                  onClick={() => {
                    webAutomation.autoFillJob('https://careers.godmode.corp/apply');
                    audioEngine.playSFX('notification');
                  }}
                  className="bg-emerald-500 text-slate-950 font-bold text-xs px-3 py-1.5 rounded"
                >
                  AutoFill Job
                </button>
              </div>
            </div>

            {/* Leads Table */}
            <div className="border border-slate-800 bg-slate-900/60 rounded-lg p-3 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-xs font-bold text-slate-200">Verified Leads (Pandas DataFrame)</div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={leadCompanyInput}
                    onChange={(e) => setLeadCompanyInput(e.target.value)}
                    placeholder="Search company..."
                    className="bg-slate-950 border border-slate-700 rounded text-xs px-2 py-1 text-slate-200"
                  />
                  <button
                    onClick={() => {
                      if (leadCompanyInput) {
                        webAutomation.scrapeLeads(leadCompanyInput);
                        setLeadCompanyInput('');
                        audioEngine.playSFX('notification');
                      }
                    }}
                    className="bg-cyan-500 text-slate-950 font-bold text-xs px-2.5 py-1 rounded"
                  >
                    Scrape
                  </button>
                  <button
                    onClick={() => {
                      const csv = webAutomation.exportLeadsCSV();
                      const blob = new Blob([csv], { type: 'text/csv' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'leads.csv';
                      a.click();
                      audioEngine.playSFX('tone');
                    }}
                    className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded flex items-center gap-1"
                  >
                    <Download className="w-3 h-3" /> CSV
                  </button>
                </div>
              </div>

              <div className="border border-slate-800 rounded overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-900 border-b border-slate-800 text-slate-400">
                    <tr>
                      <th className="p-2">Company</th>
                      <th className="p-2">Website</th>
                      <th className="p-2">Email</th>
                      <th className="p-2">Contact Person</th>
                      <th className="p-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {webStatus.leads.map((l) => (
                      <tr key={l.id} className="border-b border-slate-800/50 hover:bg-slate-800/30">
                        <td className="p-2 font-bold text-cyan-300">{l.company}</td>
                        <td className="p-2 text-slate-400">{l.website}</td>
                        <td className="p-2 text-slate-300">{l.email}</td>
                        <td className="p-2 text-slate-300">{l.contactPerson}</td>
                        <td className="p-2 text-emerald-400 font-bold">{l.status.toUpperCase()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 6: UPLOADS & EXTRACTOR ── */}
        {activeTab === 'uploads' && (
          <div className="space-y-4 max-w-6xl mx-auto">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-base font-bold text-cyan-400 flex items-center gap-2">
                <UploadCloud className="w-5 h-5" />
                Upload Manager & Multi-Format Extractor (100+ Extensions)
              </h2>
              <p className="text-xs text-slate-400">
                MD5 deduplication, 500MB max payload, automatic directory categorization, and OCR text extraction.
              </p>
            </div>

            {/* Dropzone */}
            <div className="border-2 border-dashed border-slate-700 hover:border-cyan-500 bg-slate-900/40 rounded-lg p-6 text-center space-y-2 cursor-pointer transition-colors">
              <input
                type="file"
                multiple
                onChange={(e) => {
                  if (e.target.files) {
                    Array.from(e.target.files).forEach((f: File) => uploadManager.uploadFile(f));
                    audioEngine.playSFX('notification');
                  }
                }}
                className="hidden"
                id="file-upload-input"
              />
              <label htmlFor="file-upload-input" className="cursor-pointer block">
                <UploadCloud className="w-8 h-8 text-cyan-400 mx-auto mb-2" />
                <div className="text-xs font-bold text-slate-200">
                  Click or drag files here to upload & extract metadata
                </div>
                <div className="text-[11px] text-slate-500">
                  Supports PDF, DOCX, XLSX, PPTX, Code, Audio, Video, Archives (Up to 500 MB)
                </div>
              </label>
            </div>

            {/* Uploaded List */}
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-300">Categorized Upload Manifest ({uploads.length} Files)</div>
              <div className="space-y-2">
                {uploads.map((u) => (
                  <div key={u.id} className="border border-slate-800 bg-slate-900/60 rounded-lg p-3 space-y-1.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-cyan-400" />
                        <span className="text-xs font-bold text-slate-200">{u.name}</span>
                        <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400">
                          {u.category}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">{u.formattedSize}</span>
                      </div>
                      <button
                        onClick={() => {
                          uploadManager.deleteUpload(u.id);
                          audioEngine.playSFX('click');
                        }}
                        className="text-slate-500 hover:text-rose-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-[10px] text-slate-500 font-mono">
                      MD5: {u.md5} | Path: {u.path}
                    </div>

                    {u.extractedText && (
                      <pre className="text-[11px] text-slate-300 bg-slate-950 p-2 rounded border border-slate-800/80 whitespace-pre-wrap max-h-24 overflow-y-auto">
                        {u.extractedText}
                      </pre>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 7: AUDIO SYNTH & VOICE ── */}
        {activeTab === 'audio' && (
          <div className="space-y-4 max-w-6xl mx-auto">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-base font-bold text-cyan-400 flex items-center gap-2">
                <Music className="w-5 h-5" />
                Procedural Web Audio & Neural Speech Studio
              </h2>
              <p className="text-xs text-slate-400">
                Mathematical waveform synthesis, 7 SFX sound curves, 5 ambient noise textures, and Edge-TTS voices.
              </p>
            </div>

            {/* 7 SFX Soundboard */}
            <div className="border border-slate-800 bg-slate-900/60 rounded-lg p-3 space-y-3">
              <div className="text-xs font-bold text-slate-200">7 Procedural SFX Tone Generators</div>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {(['startup', 'tone', 'chime', 'click', 'heartbeat', 'notification', 'error'] as SFXType[]).map((sfx) => (
                  <button
                    key={sfx}
                    onClick={() => audioEngine.playSFX(sfx)}
                    className="p-3 bg-slate-950 hover:bg-cyan-950/60 border border-slate-800 hover:border-cyan-500/60 rounded text-center transition-all group"
                  >
                    <Volume2 className="w-4 h-4 text-cyan-400 mx-auto mb-1 group-hover:scale-110 transition-transform" />
                    <div className="text-xs font-bold text-slate-200 uppercase tracking-wide">{sfx}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Ambient Noise Textures */}
            <div className="border border-slate-800 bg-slate-900/60 rounded-lg p-3 space-y-3">
              <div className="text-xs font-bold text-slate-200">Procedural Ambience Textures</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
                {(['off', 'white', 'brown', 'pink', 'rain', 'fire'] as AmbienceType[]).map((amb) => (
                  <button
                    key={amb}
                    onClick={() => {
                      setCurrentAmbience(amb);
                      audioEngine.playAmbience(amb);
                      audioEngine.playSFX('click');
                    }}
                    className={`p-2.5 rounded border text-center transition-colors ${
                      currentAmbience === amb
                        ? 'bg-indigo-950 border-indigo-500 text-indigo-300 font-bold'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="text-xs font-bold capitalize">{amb === 'off' ? 'Off' : `${amb} Noise`}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Microsoft VibeVoice TTM & Neural Speech Suite */}
            <div className="border border-pink-900/40 bg-slate-900/70 rounded-lg p-4 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-pink-400">🎙️ Microsoft VibeVoice (Primary TTM Engine)</span>
                    <span className="text-[10px] bg-pink-950/80 text-pink-300 px-2 py-0.5 rounded border border-pink-700 font-mono">
                      Cloned / 7.5 Hz Tokenizer
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Continuous acoustic tokenization with next-token diffusion framework for real-time human speech.
                  </p>
                </div>
                <div className="text-[10px] text-emerald-400 font-mono bg-emerald-950/60 px-2.5 py-1 rounded border border-emerald-800 shrink-0">
                  ● Engine Active
                </div>
              </div>

              {/* Speaker Profiles */}
              <div className="space-y-1.5">
                <label className="text-[11px] font-mono text-slate-300">Select VibeVoice Speaker Preset:</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {Object.keys(VOICES).slice(0, 9).map((key) => {
                    const vKey = key as VoiceName;
                    const v = VOICES[vKey];
                    const isSelected = currentVoice === vKey;
                    return (
                      <button
                        key={key}
                        onClick={() => {
                          setCurrentVoice(vKey);
                          audioEngine.setCurrentVoice(vKey);
                          audioEngine.playSFX('tone');
                          audioEngine.speak(`VibeVoice active speaker switched to ${v.name}.`, currentMood, true);
                        }}
                        className={`p-2.5 rounded border text-left transition-all ${
                          isSelected
                            ? 'bg-pink-950/80 border-pink-500 text-pink-200 shadow-md shadow-pink-950/50'
                            : 'bg-slate-950/80 border-slate-800 hover:border-slate-700 text-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span>{v.name.replace("Microsoft VibeVoice - ", "")}</span>
                          <span className="text-[10px] font-normal text-pink-400 font-mono">{v.gender}</span>
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{v.accent}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Voice Synthesis Tester Bar */}
              <div className="space-y-1.5 pt-2">
                <label className="text-[11px] font-mono text-slate-300">Live VibeVoice Speech Synthesis Test:</label>
                <div className="flex flex-col sm:flex-row items-center gap-2">
                  <input
                    type="text"
                    value={voiceTestText}
                    onChange={(e) => setVoiceTestText(e.target.value)}
                    placeholder="Enter text to synthesize with Microsoft VibeVoice..."
                    className="flex-1 bg-slate-950 border border-slate-700 focus:border-pink-500 rounded text-xs px-3 py-2 text-slate-200 w-full"
                  />

                  <button
                    onClick={() => audioEngine.speak(voiceTestText || "Microsoft VibeVoice neural synthesis online and synchronized.", currentMood, true)}
                    className="bg-pink-500 hover:bg-pink-400 text-slate-950 font-bold text-xs px-5 py-2 rounded shrink-0 w-full sm:w-auto transition-colors cursor-pointer"
                  >
                    Synthesize Speech
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── TAB 8: MODEL MATRIX ── */}
        {activeTab === 'models' && (
          <div className="space-y-4 max-w-6xl mx-auto">
            <div className="border-b border-slate-800 pb-3">
              <h2 className="text-base font-bold text-cyan-400 flex items-center gap-2">
                <Cpu className="w-5 h-5" />
                Multi-Provider Model Matrix & Routing Benchmarks
              </h2>
              <p className="text-xs text-slate-400">
                17+ hard-coded endpoints across OpenCode Zen, NVIDIA NIM, OmniRoute, and Gemini.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {MODEL_CATALOG.map((model) => (
                <div
                  key={model.id}
                  onClick={() => {
                    setCurrentModel(model.id);
                    audioEngine.playSFX('tone');
                  }}
                  className={`border rounded-lg p-3 space-y-2 cursor-pointer transition-all ${
                    currentModel === model.id
                      ? 'border-cyan-500 bg-cyan-950/20 shadow-lg shadow-cyan-950/50'
                      : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="text-xs font-bold text-slate-200">{model.name}</div>
                      <div className="text-[10px] text-slate-500">{model.provider}</div>
                    </div>
                    {currentModel === model.id && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500 text-slate-950 font-bold">
                        ACTIVE
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] text-slate-400 leading-snug">{model.description}</p>

                  <div className="flex justify-between items-center text-[10px] text-slate-500 pt-1 border-t border-slate-800/80">
                    <span>Context: {model.contextWindow}</span>
                    <span className="text-emerald-400 font-semibold">Ready</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    )}
  </div>
);
};
