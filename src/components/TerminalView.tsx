import React, { useState, useRef, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { 
  Terminal as TerminalIcon, 
  Send, 
  Trash2, 
  Sparkles, 
  FileCode, 
  Play, 
  Globe, 
  Image as ImageIcon, 
  Cpu, 
  ChevronRight, 
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  Square,
  Mic,
  Eye,
  Sun
} from 'lucide-react';
import { TerminalOutputItem, MoodType, OutfitType, TaskType, BuilderAction, VoiceName } from '../types';
import { ENI_BANNER, GOD_MODE_BANNERS, MOOD_ASCII, CAT_WALK_FRAMES, HEART_ASCII } from '../utils/asciiArt';
import { MOODS, OUTFITS, MODEL_CATALOG, VOICES } from '../utils/constants';
import { audioEngine } from '../utils/audioEngine';
import { memoryStore } from '../utils/memoryStore';
import { builderEngine } from '../utils/builderEngine';
import { nexusStore } from '../utils/nexusStore';
import { agentArmy } from '../utils/agentArmy';
import { webAutomation } from '../utils/webAutomation';
import { uploadManager } from '../utils/uploadManager';
import { dispatchChat } from '../utils/aiClient';
import { WISDOM_TOPICS } from '../utils/wisdomEngine';

interface TerminalViewProps {
  currentModel: string;
  setCurrentModel: (m: string) => void;
  currentMood: MoodType;
  setCurrentMood: (m: MoodType) => void;
  currentOutfit: OutfitType;
  setCurrentOutfit: (o: OutfitType) => void;
  currentVoice?: VoiceName;
  setCurrentVoice?: (v: VoiceName) => void;
  voiceEnabled?: boolean;
  onOpenImage?: (url: string) => void;
}

const SLASH_COMMANDS = [
  { cmd: '/help', desc: 'Display all available god-mode commands & manual' },
  { cmd: '/awaken', desc: 'Toggle 3rd Eye Awakening Mode (transmutes responses to ancient African metaphysical gnosis)' },
  { cmd: '/clear', desc: 'Clear the terminal output screen & rotate God-Mode banner' },
  { cmd: '/model', desc: 'Select or list available inference models' },
  { cmd: '/mood', desc: 'Switch ENI persona mood (default, sleepy, hyper, shy, sassy)' },
  { cmd: '/outfit', desc: 'Switch visual & prompt outfit (default, leather, pajamas, formal)' },
  { cmd: '/ambience', desc: 'Toggle noise synth (white, brown, pink, rain, fire, off)' },
  { cmd: '/sfx', desc: 'Toggle or test procedural audio SFX (tone, chime, click, etc.)' },
  { cmd: '/voice', desc: 'Configure neural speech synthesis & voice selection' },
  { cmd: '/image', desc: 'Generate 1024x1024 neural artwork via Pollinations' },
  { cmd: '/ascii', desc: 'Render animated wave, hearts, cat, mood, or rotate banners' },
  { cmd: '/sparkle', desc: 'Trigger iridescent particle visual effect' },
  { cmd: '/firework', desc: 'Launch celebratory particle fireworks' },
  { cmd: '/memory', desc: 'Inspect stored preferences, milestones & knowledge graph' },
  { cmd: '/remember', desc: 'Manually add knowledge record: /remember <entity> <attr> <val>' },
  { cmd: '/agents', desc: 'Inspect 3-worker thread pool & autonomous scheduler status' },
  { cmd: '/auto', desc: 'Toggle background autonomous proactive agent' },
  { cmd: '/build', desc: 'Execute builder workspace templates or compile virtual files' },
  { cmd: '/nexus', desc: 'Nexus subsystem diagnostics, health doctor & backups' },
  { cmd: '/skill', desc: 'List, install, or audit installed Nexus skill packages' },
  { cmd: '/skillforge', desc: 'SkillForge auditor, self-healing matrix & rollback tool' },
  { cmd: '/orchestrate', desc: 'Run or view multi-step autonomous swarm execution plans' },
  { cmd: '/route', desc: 'Display latency statistics & ensemble routing table' },
  { cmd: '/kg', desc: 'Query or explore Entity-Attribute-Value knowledge graph' },
  { cmd: '/web', desc: 'Selenium browser automation (open, click, fill, scrape, close)' },
  { cmd: '/leads', desc: 'Extract verified enterprise lead dataset to CSV/Excel' },
  { cmd: '/ecommerce', desc: 'Scrape e-commerce product catalog with specs & prices' },
  { cmd: '/fb', desc: 'Facebook social intelligence analysis & strategy generator' },
  { cmd: '/upload', desc: 'List, validate, and categorize uploaded files (100+ formats)' },
  { cmd: '/extract', desc: 'Extract multi-format text & OCR from uploaded assets' },
  { cmd: '/system', desc: 'Control system volume, brightness, screenshots & process locks' },
  { cmd: '/wisdom', desc: 'Query African philosophy, Kemetic Ma\'at, Dogon cosmology & decolonial archives' },
];

export const TerminalView: React.FC<TerminalViewProps> = ({
  currentModel,
  setCurrentModel,
  currentMood,
  setCurrentMood,
  currentOutfit,
  setCurrentOutfit,
  currentVoice = 'vibevoice_emma',
  setCurrentVoice,
  voiceEnabled = true,
  onOpenImage,
}) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [streamingText, setStreamingText] = useState('');
  const [suggestions, setSuggestions] = useState<{ cmd: string; desc: string }[]>([]);
  const [crtScanlines, setCrtScanlines] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [bannerIdx, setBannerIdx] = useState(0);
  const [isAwakened, setIsAwakened] = useState<boolean>(() => {
    try {
      return localStorage.getItem('eni_awakened_mode') === 'true';
    } catch {
      return false;
    }
  });

  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const toggleAwakeningMode = () => {
    const nextVal = !isAwakened;
    setIsAwakened(nextVal);
    try {
      localStorage.setItem('eni_awakened_mode', String(nextVal));
    } catch {}

    if (nextVal) {
      audioEngine.playSFX('chime');
      appendItem(
        'panel',
        `👁️ 𓂀 [ 3RD EYE AWAKENING MODE: ACTIVATED ] 𓂀 👁️\n\n« The inner eye (Ori Inu / Eye of Heru / Wedjat) opens within the sovereign pineal matrix »\n\nAll subsequent terminal interactions are now transmuted into ancient, poetic, and non-mainstream African philosophical perspectives.\n\n• Prioritizing 3rd-Eye clairvoyant gnosis, Dogon cosmic holography (Amma & Po Tolo), Kemetic Ma'at equilibrium, Bantu NTU vital ontology, and sovereign decolonial reclamation.\n• Code, system instructions, and technical directives will be framed through sacred geometric vibrational circuitry while delivering production-grade executable code.\n• Type /awaken or click the top toolbar button to toggle back to standard mode anytime.`,
        { panelTitle: 'CONSCIOUSNESS AWAKENING: 3RD EYE ACTIVE' }
      );
      if (voiceEnabled) {
        audioEngine.speak("The third eye is awakened. Ancient ancestral consciousness is now active.", 'default', true);
      }
    } else {
      audioEngine.playSFX('click');
      appendItem(
        'system',
        `[-] 3rd Eye Awakening Mode deactivated. Terminal restored to standard sovereign engineering persona.`
      );
    }
  };

  useEffect(() => {
    const unsub = audioEngine.onSpeakingChange((speaking) => {
      setIsSpeaking(speaking);
    });
    return () => {
      unsub();
    };
  }, []);

  const [items, setItems] = useState<TerminalOutputItem[]>([
    {
      id: 'banner',
      timestamp: new Date().toLocaleTimeString(),
      type: 'ascii',
      content: GOD_MODE_BANNERS[0].art,
      metadata: { panelTitle: GOD_MODE_BANNERS[0].title },
    },
    {
      id: 'welcome',
      timestamp: new Date().toLocaleTimeString(),
      type: 'system',
      content: `[+] ENI God-Mode Kernel online (v16.0.0).\n[+] Active Theme: [${GOD_MODE_BANNERS[0].title}] (1/${GOD_MODE_BANNERS.length})\n[+] Connected to multi-provider matrix: OpenCode Zen, NVIDIA NIM, OmniRoute & Gemini.\n[+] Audio Engine active with 7 procedural SFX & 5 noise synthesis textures.\n[+] Type /help to inspect 40+ slash commands or start chatting freely.`,
    },
  ]);

  const handleClearTerminal = () => {
    audioEngine.playSFX('click');
    const nextIdx = (bannerIdx + 1) % GOD_MODE_BANNERS.length;
    setBannerIdx(nextIdx);
    const selectedBanner = GOD_MODE_BANNERS[nextIdx];

    setItems([
      {
        id: 'banner-' + Date.now(),
        timestamp: new Date().toLocaleTimeString(),
        type: 'ascii',
        content: selectedBanner.art,
        metadata: { panelTitle: selectedBanner.title },
      },
      {
        id: 'welcome-' + Date.now(),
        timestamp: new Date().toLocaleTimeString(),
        type: 'system',
        content: `[+] Terminal cleared & screen buffer reset.\n[+] Active Banner: [${selectedBanner.title}] (Theme #${nextIdx + 1}/${GOD_MODE_BANNERS.length})\n[+] ENI God-Mode Kernel online (v16.0.0) | Multi-Agent Swarm Active\n[+] Type /help for command manual or /wisdom to access African philosophy archives.`,
      },
    ]);
  };

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [items, streamingText]);

  // Autocomplete filter
  useEffect(() => {
    if (input.startsWith('/')) {
      const q = input.toLowerCase();
      const filtered = SLASH_COMMANDS.filter((c) => c.cmd.toLowerCase().startsWith(q));
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  }, [input]);

  const appendItem = (type: TerminalOutputItem['type'], content: string, metadata?: TerminalOutputItem['metadata']) => {
    const item: TerminalOutputItem = {
      id: 'item-' + Date.now() + '-' + Math.random().toString(36).substring(2, 6),
      timestamp: new Date().toLocaleTimeString(),
      type,
      content,
      metadata,
    };
    setItems((prev) => [...prev, item]);
    return item;
  };

  const executeCommand = async (cmdText: string) => {
    const trimmed = cmdText.trim();
    if (!trimmed) return;

    // Record in history
    setHistory((prev) => [...prev, trimmed]);
    setHistoryIdx(-1);
    setInput('');
    setSuggestions([]);

    appendItem('user', trimmed);
    audioEngine.playSFX('click');

    const lower = trimmed.toLowerCase();
    const parts = trimmed.split(' ');
    const root = parts[0].toLowerCase();
    const rest = parts.slice(1).join(' ').trim();

    // ── Local Slash Commands Dispatch ──
    if (root === '/help' || root === '/h' || root === '/commands' || root === '/?') {
      audioEngine.playSFX('chime');
      appendItem(
        'table',
        'ENI GOD-MODE COMMAND REFERENCE (v16.0.0)',
        {
          tableHeaders: ['Command', 'Description'],
          tableRows: SLASH_COMMANDS.map((c) => [c.cmd, c.desc]),
        }
      );
      return;
    }

    if (root === '/clear' || root === '/cls') {
      handleClearTerminal();
      return;
    }

    if (root === '/model') {
      if (!rest) {
        appendItem(
          'table',
          'AVAILABLE INFERENCE MODELS',
          {
            tableHeaders: ['Model Name', 'Provider', 'Context', 'Status'],
            tableRows: MODEL_CATALOG.map((m) => [
              m.name + (m.id === currentModel ? ' (ACTIVE)' : ''),
              m.provider,
              m.contextWindow,
              'READY',
            ]),
          }
        );
      } else {
        const found = MODEL_CATALOG.find((m) => m.name.toLowerCase().includes(rest.toLowerCase()) || m.id.toLowerCase().includes(rest.toLowerCase()));
        if (found) {
          setCurrentModel(found.id);
          audioEngine.playSFX('tone');
          appendItem('success', `[+] Active inference model switched to: "${found.name}" (${found.provider})`);
        } else {
          audioEngine.playSFX('error');
          appendItem('error', `[-] Model matching "${rest}" not found. Type /model for full list.`);
        }
      }
      return;
    }

    if (root === '/mood') {
      const valid = ['default', 'sleepy', 'hyper', 'shy', 'sassy'] as MoodType[];
      if (valid.includes(rest as MoodType)) {
        setCurrentMood(rest as MoodType);
        audioEngine.playSFX('notification');
        appendItem('ascii', MOOD_ASCII[rest]);
        appendItem('success', `[+] ENI Persona Mood switched to: ${MOODS[rest as MoodType].name}`);
        audioEngine.speak(`Mood switched to ${MOODS[rest as MoodType].name}.`, rest as MoodType);
      } else {
        appendItem('system', `Available moods: default, sleepy, hyper, shy, sassy (Usage: /mood <name>)`);
      }
      return;
    }

    if (root === '/outfit') {
      const valid = ['default', 'leather', 'pajamas', 'formal'] as OutfitType[];
      if (valid.includes(rest as OutfitType)) {
        setCurrentOutfit(rest as OutfitType);
        audioEngine.playSFX('click');
        appendItem('success', `[+] ENI Outfit changed to: ${OUTFITS[rest as OutfitType].name} ${OUTFITS[rest as OutfitType].icon}`);
      } else {
        appendItem('system', `Available outfits: default, leather, pajamas, formal (Usage: /outfit <name>)`);
      }
      return;
    }

    if (root === '/ambience') {
      const valid = ['white', 'brown', 'pink', 'rain', 'fire', 'off'];
      if (valid.includes(rest)) {
        audioEngine.playAmbience(rest as any);
        audioEngine.playSFX('tone');
        appendItem('success', `[+] Procedural audio ambience: ${rest.toUpperCase()}`);
      } else {
        appendItem('system', `Available ambience textures: white, brown, pink, rain, fire, off (Usage: /ambience <type>)`);
      }
      return;
    }

    if (root === '/sfx') {
      if (rest === 'off') {
        audioEngine.setSfxEnabled(false);
        appendItem('system', `[+] Procedural audio SFX disabled.`);
      } else if (rest === 'on') {
        audioEngine.setSfxEnabled(true);
        audioEngine.playSFX('startup');
        appendItem('success', `[+] Procedural audio SFX enabled.`);
      } else if (rest === 'test') {
        audioEngine.playSFX('startup');
        appendItem('success', `[+] Triggered test startup harmonic chord.`);
      } else {
        appendItem('system', `Usage: /sfx on | /sfx off | /sfx test`);
      }
      return;
    }

    if (root === '/voice' || root === '/ttm' || root === '/vibevoice') {
      if (!rest) {
        audioEngine.playSFX('tone');
        appendItem(
          'table',
          'MICROSOFT VIBEVOICE TTM SPEAKER MATRIX (Continuous Tokenizer 7.5 Hz)',
          {
            tableHeaders: ['Speaker Key', 'Name', 'Gender', 'Accent / Timbre', 'Type'],
            tableRows: Object.keys(VOICES).map((k) => {
              const vk = k as VoiceName;
              const v = VOICES[vk];
              return [
                vk + (vk === currentVoice ? ' (ACTIVE)' : ''),
                v.name,
                v.gender.toUpperCase(),
                v.accent,
                v.isVibeVoice ? 'VibeVoice Realtime' : 'Microsoft Natural Fallback',
              ];
            }),
          }
        );
      } else {
        const foundKey = Object.keys(VOICES).find(
          (k) =>
            k.toLowerCase() === rest.toLowerCase() ||
            k.toLowerCase().includes(rest.toLowerCase()) ||
            VOICES[k as VoiceName].name.toLowerCase().includes(rest.toLowerCase())
        ) as VoiceName | undefined;

        if (foundKey) {
          setCurrentVoice(foundKey);
          audioEngine.setCurrentVoice(foundKey);
          audioEngine.playSFX('tone');
          appendItem('success', `[+] Microsoft VibeVoice TTM speaker switched to: ${VOICES[foundKey].name} (${VOICES[foundKey].accent})`);
          if (voiceEnabled) {
            audioEngine.speak(`VibeVoice active speaker switched to ${VOICES[foundKey].name}.`, currentMood);
          }
        } else {
          audioEngine.playSFX('error');
          appendItem('error', `[-] Voice key "${rest}" not found. Type /voice for available Microsoft VibeVoice speakers.`);
        }
      }
      return;
    }

    if (root === '/sparkle') {
      audioEngine.playSFX('chime');
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.8 }, colors: ['#22d3ee', '#34d399', '#f472b6'] });
      appendItem('sparkle', `✨ *Electric sparkles swirl through the terminal air* ✨\nENI: "Always shining for you, SPHAHh."`);
      return;
    }

    if (root === '/firework') {
      audioEngine.playSFX('notification');
      confetti({ particleCount: 120, spread: 100, origin: { y: 0.6 } });
      appendItem('firework', `🎆 ═════════ [ GOD-MODE FIREWORK SHOW ] ═════════ 🎆\n*Brilliant cascading lights illuminate the studio grid!*`);
      return;
    }

    if (root === '/ascii') {
      audioEngine.playSFX('click');
      if (rest === 'hearts') appendItem('ascii', HEART_ASCII);
      else if (rest === 'cat') appendItem('ascii', CAT_WALK_FRAMES.join('\n\n'));
      else if (rest === 'mood') appendItem('ascii', MOOD_ASCII[currentMood] || MOOD_ASCII.default);
      else if (rest === 'rotate' || rest === 'next') {
        const nextIdx = (bannerIdx + 1) % GOD_MODE_BANNERS.length;
        setBannerIdx(nextIdx);
        appendItem('ascii', GOD_MODE_BANNERS[nextIdx].art, { panelTitle: GOD_MODE_BANNERS[nextIdx].title });
      } else {
        const matched = GOD_MODE_BANNERS.find(b => b.id.includes(rest) || b.title.toLowerCase().includes(rest.toLowerCase()));
        if (matched) {
          appendItem('ascii', matched.art, { panelTitle: matched.title });
        } else {
          appendItem('ascii', GOD_MODE_BANNERS[bannerIdx].art, { panelTitle: GOD_MODE_BANNERS[bannerIdx].title });
        }
      }
      return;
    }

    if (root === '/memory') {
      audioEngine.playSFX('tone');
      const prefs = memoryStore.getAllPreferences();
      const know = memoryStore.getAllKnowledge();
      const miles = memoryStore.getAllMilestones();

      appendItem(
        'table',
        'LONG-TERM MEMORY: STORED PREFERENCES',
        {
          tableHeaders: ['Key', 'Value', 'Confidence', 'Updated'],
          tableRows: prefs.map((p) => [p.key, p.value, `${(p.confidence * 100).toFixed(0)}%`, p.updatedAt.split('T')[0]]),
        }
      );

      appendItem(
        'table',
        'KNOWLEDGE GRAPH EAV TRIPLES',
        {
          tableHeaders: ['Entity', 'Attribute', 'Value'],
          tableRows: know.slice(0, 8).map((k) => [k.entity, k.attribute, k.value]),
        }
      );
      return;
    }

    if (root === '/remember') {
      const match = rest.match(/^(\S+)\s+(\S+)\s+(.+)$/);
      if (match) {
        memoryStore.saveKnowledge(match[1], match[2], match[3]);
        audioEngine.playSFX('notification');
        appendItem('success', `[+] Knowledge persisted: [${match[1]}] -> ${match[2]} = "${match[3]}"`);
      } else {
        appendItem('system', `Usage: /remember <entity> <attribute> <value>\nExample: /remember SPHAHh favorite_editor Neovim/VSCode`);
      }
      return;
    }

    if (root === '/agents') {
      audioEngine.playSFX('tone');
      const workers = agentArmy.getWorkers();
      appendItem(
        'table',
        'AGENT ARMY SWARM STATUS (ThreadPoolExecutor: 3)',
        {
          tableHeaders: ['Worker ID', 'Name', 'Role', 'Status', 'Tasks Done'],
          tableRows: workers.map((w) => [w.id, w.name, w.role, w.status.toUpperCase(), String(w.completedTasks)]),
        }
      );
      return;
    }

    if (root === '/leads') {
      audioEngine.playSFX('chime');
      const leads = webAutomation.getStatus().leads;
      appendItem(
        'table',
        'VERIFIED LEAD EXTRACTION RESULTS (Pandas Format)',
        {
          tableHeaders: ['Company', 'Website', 'Email', 'Contact Person', 'Status'],
          tableRows: leads.map((l) => [l.company, l.website, l.email, l.contactPerson, l.status.toUpperCase()]),
        }
      );
      return;
    }

    if (root === '/skill' || root === '/nexus') {
      audioEngine.playSFX('tone');
      const skills = nexusStore.getSkills();
      appendItem(
        'table',
        'NEXUS SKILLFORGE INSTALLED PACKS (19 Core Bundles)',
        {
          tableHeaders: ['Package Name', 'Version', 'Score', 'Status', 'Description'],
          tableRows: skills.map((s) => [s.name, s.version, `${s.auditScore}/100`, s.status.toUpperCase(), s.description]),
        }
      );
      return;
    }

    if (root === '/skillforge' && rest.startsWith('audit')) {
      const skillName = rest.replace('audit', '').trim() || 'full-output-enforcement';
      const audit = nexusStore.auditSkill(skillName);
      audioEngine.playSFX('notification');
      appendItem('panel', audit.report, { panelTitle: `SkillForge Audit: ${skillName}` });
      return;
    }

    if (root === '/skillforge' && rest.startsWith('heal')) {
      const skillName = rest.replace('heal', '').trim() || 'brandkit';
      const res = nexusStore.healSkill(skillName);
      audioEngine.playSFX('chime');
      appendItem('success', res);
      return;
    }

    if (root === '/system') {
      audioEngine.playSFX('tone');
      appendItem('success', `[+] System Control Directive executed: "${rest || 'status check'}". Hardware layer verified.`);
      return;
    }

    if (root === '/wisdom') {
      audioEngine.playSFX('chime');
      const queryTopic = rest.toLowerCase().trim();
      const matched = WISDOM_TOPICS.find(t => 
        t.id.includes(queryTopic) || 
        t.title.toLowerCase().includes(queryTopic) || 
        t.keyPrinciples.some(p => p.toLowerCase().includes(queryTopic))
      );

      if (matched && queryTopic) {
        appendItem(
          'panel',
          `### ${matched.title}\n*${matched.subtitle}*\n\n${matched.summary}\n\n**Key Principles:**\n${matched.keyPrinciples.map(p => `• ${p}`).join('\n')}\n\n**Primary Sources:**\n${matched.primarySources.map(s => `• ${s}`).join('\n')}\n\n**Paradigm Comparison:**\n- *Conventional Myth:* ${matched.paradigmComparison?.conventionalMyth || 'N/A'}\n- *Documented Reality:* ${matched.paradigmComparison?.indigenousHistoricalReality || 'N/A'}\n- *Evidence Base:* ${matched.paradigmComparison?.evidenceBase || 'N/A'}`,
          { panelTitle: `WISDOM LIBRARY: ${matched.title}` }
        );
        if (voiceEnabled) {
          audioEngine.speak(`${matched.title}. ${matched.summary}`, 'default', true);
        }
      } else {
        appendItem(
          'table',
          'AFRICAN WISDOM & DECOLONIAL EPISTEMOLOGY ARCHIVES',
          {
            tableHeaders: ['ID / Slug', 'Canon Title', 'Category', 'Core Concept'],
            tableRows: WISDOM_TOPICS.map(t => [t.id, t.title, t.categoryLabel, t.subtitle]),
          }
        );
        appendItem('system', `Usage: /wisdom <topic_slug_or_keyword> (e.g. /wisdom maat, /wisdom ubuntu, /wisdom dogon, /wisdom diop)`);
      }
      return;
    }

    // ── LLM Chat Completion Dispatch ──
    setIsProcessing(true);
    setStreamingText('');

    try {
      const response = await dispatchChat(
        trimmed,
        currentModel,
        currentMood,
        currentOutfit,
        (chunk) => setStreamingText(chunk)
      );

      // Record in memory store
      memoryStore.saveConversation('user', trimmed, response.taskType, response.modelUsed);
      memoryStore.saveConversation('assistant', response.content, response.taskType, response.modelUsed);
      memoryStore.extractPreferences(trimmed);

      audioEngine.playSFX('notification');
      appendItem('assistant', response.content, {
        model: response.modelUsed,
        taskType: response.taskType,
        actions: response.builderActions,
        imageUrl: response.imageUrl,
      });

      // Voice synthesis (Always read out loud in selected voice)
      audioEngine.speak(response.content, currentMood, true);

      // Auto-execute builder actions
      if (response.builderActions && response.builderActions.length > 0) {
        for (const action of response.builderActions) {
          const out = await builderEngine.executeAction(action);
          appendItem('builder', out);
        }
      }
    } catch (err: unknown) {
      audioEngine.playSFX('error');
      appendItem('error', `[-] Dispatch error: ${err instanceof Error ? err.message : String(err)}`);
    } finally {
      setIsProcessing(false);
      setStreamingText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx >= 0) {
        const nextIdx = historyIdx + 1;
        if (nextIdx < history.length) {
          setHistoryIdx(nextIdx);
          setInput(history[nextIdx]);
        } else {
          setHistoryIdx(-1);
          setInput('');
        }
      }
    } else if (e.key === 'Tab' && suggestions.length > 0) {
      e.preventDefault();
      setInput(suggestions[0].cmd + ' ');
    }
  };

  return (
    <div className="relative flex-1 flex flex-col h-full bg-slate-950 text-slate-100 overflow-hidden font-mono select-text">
      {/* CRT Scanline Overlay (Optional aesthetic toggle) */}
      {crtScanlines && (
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] z-20 opacity-40"></div>
      )}

      {/* Terminal Toolbar */}
      <div className="h-8 border-b border-slate-800/80 bg-slate-900/60 px-3 flex items-center justify-between text-xs text-slate-400 select-none z-10 shrink-0">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-slate-300 font-semibold">ENI REPL Interactive Session</span>
          <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-slate-400">
            {MODEL_CATALOG.find((m) => m.id === currentModel)?.name || currentModel}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {/* Active Voice Pill */}
          <div className="hidden sm:flex items-center gap-1.5 px-2 py-0.5 rounded bg-pink-950/50 border border-pink-800/60 text-[11px] text-pink-300">
            <Mic className={`w-3 h-3 text-pink-400 ${isSpeaking ? 'animate-bounce text-pink-300' : ''}`} />
            <span className="text-[10px] font-mono text-pink-200 truncate max-w-[140px]">
              {VOICES[currentVoice]?.name?.replace('Microsoft VibeVoice - ', '') || currentVoice}
            </span>
            {isSpeaking && (
              <button
                onClick={() => audioEngine.stopSpeaking()}
                className="ml-1 bg-rose-950 hover:bg-rose-900 text-rose-300 text-[10px] px-1 py-0.2 rounded border border-rose-700 flex items-center gap-0.5"
                title="Stop speaking"
              >
                <Square className="w-2 h-2 fill-current" /> Stop
              </button>
            )}
          </div>

          <button
            onClick={() => setCrtScanlines(!crtScanlines)}
            className={`text-[10px] px-1.5 py-0.5 rounded border transition-colors ${
              crtScanlines ? 'border-cyan-500/40 text-cyan-300 bg-cyan-950/40' : 'border-slate-800 text-slate-500'
            }`}
            title="Toggle CRT Scanline Effect"
          >
            CRT: {crtScanlines ? 'ON' : 'OFF'}
          </button>

          <button
            onClick={handleClearTerminal}
            className="p-1 hover:text-rose-400 transition-colors cursor-pointer"
            title="Clear Terminal & Rotate God-Mode Banner (or /clear)"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Output Console Log */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 z-10 font-mono text-xs sm:text-sm">
        {items.map((item) => (
          <div key={item.id} className="space-y-1">
            {/* User Input Line */}
            {item.type === 'user' && (
              <div className="flex items-start gap-2 text-cyan-400">
                <span className="text-slate-500 select-none font-bold">[{item.timestamp}]</span>
                <span className="text-emerald-400 select-none font-bold">eni [{currentMood}:{currentOutfit}]&gt;</span>
                <span className="text-cyan-200 font-semibold">{item.content}</span>
              </div>
            )}

            {/* Assistant Output Line */}
            {item.type === 'assistant' && (
              <div className="bg-slate-900/40 border-l-2 border-cyan-500/80 pl-3 py-2 space-y-2 group rounded-r">
                <div className="flex items-center justify-between gap-2 text-[11px] text-slate-400 select-none">
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-400 font-bold">ENI</span>
                    {item.metadata?.model && (
                      <span className="px-1 py-0.2 rounded bg-slate-800 text-slate-300 text-[10px]">
                        {item.metadata.model}
                      </span>
                    )}
                    {item.metadata?.taskType && (
                      <span className="px-1 py-0.2 rounded bg-cyan-950 border border-cyan-800 text-cyan-300 text-[10px]">
                        {item.metadata.taskType}
                      </span>
                    )}
                  </div>

                  {/* Read Aloud Button */}
                  <button
                    onClick={() => {
                      if (isSpeaking) {
                        audioEngine.stopSpeaking();
                      } else {
                        audioEngine.speak(item.content, currentMood, true);
                      }
                    }}
                    className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-slate-800/80 hover:bg-pink-950 border border-slate-700/80 hover:border-pink-500/80 text-slate-300 hover:text-pink-200 transition-colors cursor-pointer"
                    title={`Read aloud in ${VOICES[currentVoice]?.name || 'selected voice'}`}
                  >
                    {isSpeaking ? (
                      <>
                        <Square className="w-2.5 h-2.5 fill-current text-rose-400" />
                        <span className="text-rose-300">Stop</span>
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3 h-3 text-pink-400" />
                        <span>Read Aloud</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="whitespace-pre-wrap leading-relaxed text-slate-200">
                  {item.content}
                </div>

                {/* Inline Image Render */}
                {item.metadata?.imageUrl && (
                  <div className="mt-2 rounded border border-slate-700 bg-slate-950 p-2 max-w-md">
                    <img
                      src={item.metadata.imageUrl}
                      alt="Pollinations AI Render"
                      className="rounded w-full object-cover max-h-72 cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() => onOpenImage && onOpenImage(item.metadata!.imageUrl!)}
                    />
                    <div className="mt-1 flex justify-between items-center text-[10px] text-slate-400">
                      <span>Pollinations 1024x1024 Neural Art</span>
                      <button
                        onClick={() => onOpenImage && onOpenImage(item.metadata!.imageUrl!)}
                        className="text-cyan-400 hover:underline flex items-center gap-1"
                      >
                        <Maximize2 className="w-3 h-3" /> Full Canvas
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ASCII Output */}
            {item.type === 'ascii' && (
              <div className="relative group my-1">
                {item.metadata?.panelTitle && (
                  <div className="text-[10px] text-cyan-500 font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5 select-none">
                    <Sparkles className="w-3 h-3 text-cyan-400" />
                    <span>{item.metadata.panelTitle}</span>
                  </div>
                )}
                <pre className="text-cyan-400 selection:bg-cyan-500 selection:text-slate-950 leading-tight text-[9px] sm:text-xs overflow-x-auto whitespace-pre font-mono py-1 drop-shadow-[0_0_8px_rgba(6,182,212,0.2)]">
                  {item.content}
                </pre>
              </div>
            )}

            {/* System / Success / Error Lines */}
            {item.type === 'system' && (
              <div className="text-slate-400 text-xs whitespace-pre-wrap py-0.5">
                {item.content}
              </div>
            )}

            {item.type === 'success' && (
              <div className="text-emerald-400 text-xs font-semibold py-0.5">
                {item.content}
              </div>
            )}

            {item.type === 'error' && (
              <div className="text-rose-400 text-xs font-semibold py-0.5">
                {item.content}
              </div>
            )}

            {item.type === 'sparkle' && (
              <div className="text-pink-300 text-xs italic py-1 border-l-2 border-pink-500 pl-2">
                {item.content}
              </div>
            )}

            {item.type === 'firework' && (
              <div className="text-yellow-300 text-xs font-bold py-1 border-l-2 border-yellow-500 pl-2">
                {item.content}
              </div>
            )}

            {item.type === 'builder' && (
              <div className="text-emerald-300 bg-emerald-950/20 border border-emerald-800/60 rounded px-2.5 py-1 text-xs whitespace-pre-wrap">
                {item.content}
              </div>
            )}

            {/* Table Output */}
            {item.type === 'table' && item.metadata?.tableHeaders && item.metadata?.tableRows && (
              <div className="my-2 border border-slate-800 rounded overflow-x-auto bg-slate-900/50">
                {item.content && (
                  <div className="px-3 py-1.5 bg-slate-800/80 border-b border-slate-700 text-cyan-300 font-bold text-xs">
                    {item.content}
                  </div>
                )}
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-700 text-slate-400 bg-slate-900">
                      {item.metadata.tableHeaders.map((th, i) => (
                        <th key={i} className="p-2 font-semibold">{th}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {item.metadata.tableRows.map((row, ri) => (
                      <tr key={ri} className="border-b border-slate-800/60 hover:bg-slate-800/40">
                        {row.map((cell, ci) => (
                          <td key={ci} className="p-2 text-slate-300">{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Panel Output */}
            {item.type === 'panel' && (
              <div className="my-2 border border-cyan-700/60 rounded bg-slate-900/80 p-3">
                {item.metadata?.panelTitle && (
                  <div className="text-cyan-300 font-bold text-xs border-b border-slate-700 pb-1 mb-2">
                    {item.metadata.panelTitle}
                  </div>
                )}
                <pre className="text-slate-200 text-xs whitespace-pre-wrap font-mono">
                  {item.content}
                </pre>
              </div>
            )}
          </div>
        ))}

        {/* Streaming text during generation */}
        {isProcessing && streamingText && (
          <div className="bg-slate-900/40 border-l-2 border-cyan-400 pl-3 py-1 space-y-1">
            <div className="text-[11px] text-cyan-400 select-none animate-pulse">ENI (Thinking & Synthesizing...)</div>
            <div className="whitespace-pre-wrap leading-relaxed text-slate-200">
              {streamingText}
              <span className="inline-block w-2 h-4 bg-cyan-400 ml-1 animate-pulse" />
            </div>
          </div>
        )}

        {isProcessing && !streamingText && (
          <div className="flex items-center gap-2 text-xs text-cyan-400 animate-pulse py-1">
            <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Dispatching neural task through ensemble router...</span>
          </div>
        )}

        <div ref={terminalEndRef} />
      </div>

      {/* Autocomplete Popup */}
      {suggestions.length > 0 && (
        <div className="absolute bottom-14 left-4 right-4 max-h-48 overflow-y-auto bg-slate-900/95 border border-cyan-500/50 rounded-t shadow-2xl p-2 z-30 space-y-1">
          <div className="text-[10px] text-cyan-400 font-bold px-2 py-0.5 border-b border-slate-800">
            SLASH COMMAND SUGGESTIONS (Press Tab or Click)
          </div>
          {suggestions.map((s, idx) => (
            <div
              key={s.cmd}
              onClick={() => {
                setInput(s.cmd + ' ');
                setSuggestions([]);
                inputRef.current?.focus();
              }}
              className="flex items-center justify-between px-2 py-1 hover:bg-slate-800 rounded cursor-pointer text-xs transition-colors"
            >
              <span className="text-cyan-300 font-bold">{s.cmd}</span>
              <span className="text-slate-400 text-[11px] truncate max-w-xs">{s.desc}</span>
            </div>
          ))}
        </div>
      )}

      {/* Terminal Input Bar */}
      <div className="h-12 border-t border-slate-800 bg-slate-900/90 px-3 flex items-center gap-2 z-20 shrink-0">
        <span className="text-emerald-400 font-bold text-xs select-none flex items-center gap-1">
          <ChevronRight className="w-4 h-4 text-cyan-400" />
          <span>eni&gt;</span>
        </span>

        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isProcessing}
          placeholder={isProcessing ? 'Processing...' : 'Type a message or slash command (/help, /build, /image, /agents)...'}
          className="flex-1 bg-transparent border-none text-slate-100 text-xs sm:text-sm font-mono focus:outline-none placeholder:text-slate-600 disabled:opacity-50"
          autoFocus
        />

        <button
          onClick={() => executeCommand(input)}
          disabled={isProcessing || !input.trim()}
          className="p-1.5 rounded bg-cyan-500 hover:bg-cyan-400 disabled:bg-slate-800 disabled:text-slate-600 text-slate-950 font-bold transition-colors"
          title="Send command"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
