import React, { useState } from 'react';
import { Search, Command, X } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCommand: (cmd: string) => void;
}

const ALL_SLASH_COMMANDS = [
  { category: 'Core & REPL', cmd: '/help', desc: 'Display all available god-mode commands & reference' },
  { category: 'Core & REPL', cmd: '/clear', desc: 'Clear the terminal screen' },
  { category: 'Core & REPL', cmd: '/model', desc: 'Select or list available inference models' },
  { category: 'Core & REPL', cmd: '/quiet', desc: 'Toggle quiet mode output' },
  
  { category: 'Persona & Cosmetics', cmd: '/mood default', desc: 'Set persona mood to Default' },
  { category: 'Persona & Cosmetics', cmd: '/mood sleepy', desc: 'Set persona mood to Sleepy' },
  { category: 'Persona & Cosmetics', cmd: '/mood hyper', desc: 'Set persona mood to Hyper' },
  { category: 'Persona & Cosmetics', cmd: '/mood shy', desc: 'Set persona mood to Shy' },
  { category: 'Persona & Cosmetics', cmd: '/mood sassy', desc: 'Set persona mood to Sassy' },
  { category: 'Persona & Cosmetics', cmd: '/outfit leather', desc: 'Change outfit to Black Leather jacket' },
  { category: 'Persona & Cosmetics', cmd: '/outfit pajamas', desc: 'Change outfit to Silk Pajamas' },
  { category: 'Persona & Cosmetics', cmd: '/outfit formal', desc: 'Change outfit to Formal Evening suit' },
  { category: 'Persona & Cosmetics', cmd: '/sparkle', desc: 'Trigger iridescent particle visual effect' },
  { category: 'Persona & Cosmetics', cmd: '/firework', desc: 'Launch celebratory particle fireworks' },
  { category: 'Persona & Cosmetics', cmd: '/ascii wave', desc: 'Render animated rainbow banner wave' },
  { category: 'Persona & Cosmetics', cmd: '/ascii hearts', desc: 'Render romantic heart ASCII art' },
  { category: 'Persona & Cosmetics', cmd: '/ascii cat', desc: 'Render animated cat walk frames' },

  { category: 'Audio & Voice', cmd: '/sfx on', desc: 'Enable procedural audio sound effects' },
  { category: 'Audio & Voice', cmd: '/sfx test', desc: 'Test startup harmonic chord generator' },
  { category: 'Audio & Voice', cmd: '/ambience brown', desc: 'Enable Brownian noise ambience generator' },
  { category: 'Audio & Voice', cmd: '/ambience rain', desc: 'Enable procedural rain texture' },
  { category: 'Audio & Voice', cmd: '/voice', desc: 'List all Microsoft VibeVoice speakers' },
  { category: 'Audio & Voice', cmd: '/voice vibevoice_emma', desc: 'Switch to Microsoft VibeVoice Emma (100% Human Female)' },
  { category: 'Audio & Voice', cmd: '/voice vibevoice_grace', desc: 'Switch to Microsoft VibeVoice Grace (Natural Female)' },
  { category: 'Audio & Voice', cmd: '/voice vibevoice_carter', desc: 'Switch to Microsoft VibeVoice Carter (Natural Male)' },

  { category: 'Wisdom & Philosophy', cmd: '/wisdom', desc: 'Open African Wisdom Library & Decolonial Epistemology panel' },
  { category: 'Wisdom & Philosophy', cmd: '/wisdom maat', desc: 'Study the 42 Principles of Ma\'at & Kemetic cosmic balance' },
  { category: 'Wisdom & Philosophy', cmd: '/wisdom ubuntu', desc: 'Explore Ubuntu/Botho relational ontology & restorative justice' },
  { category: 'Wisdom & Philosophy', cmd: '/wisdom dogon', desc: 'Explore Dogon astronomical cosmology & Sirius B (Po Tolo)' },
  { category: 'Wisdom & Philosophy', cmd: '/wisdom ifa', desc: 'Explore Yoruba Ifá 256 Odu, Ori consciousness & Iwa Pele' },
  { category: 'Wisdom & Philosophy', cmd: '/wisdom diop', desc: 'Examine Cheikh Anta Diop\'s Nile Valley anthropological research' },
  { category: 'Wisdom & Philosophy', cmd: '/wisdom rodney', desc: 'Study Walter Rodney\'s structural analysis of African development' },

  { category: 'Autonomous & Agents', cmd: '/agents', desc: 'Inspect 3-worker thread pool status' },
  { category: 'Autonomous & Agents', cmd: '/auto', desc: 'Toggle autonomous proactive scheduler' },
  { category: 'Autonomous & Agents', cmd: '/schedule 60 lead-scrape Leads', desc: 'Schedule recurring background task' },

  { category: 'Memory & Knowledge', cmd: '/memory', desc: 'Inspect stored preferences & knowledge graph' },
  { category: 'Memory & Knowledge', cmd: '/remember SPHAHh favorite_stack React+Tailwind', desc: 'Persist new EAV triple' },

  { category: 'Nexus Subsystems', cmd: '/nexus doctor', desc: 'Run full Nexus health diagnostics' },
  { category: 'Nexus Subsystems', cmd: '/skill available', desc: 'List available skills in registry' },
  { category: 'Nexus Subsystems', cmd: '/skillforge audit brandkit', desc: 'Audit installed skill for complete-output' },
  { category: 'Nexus Subsystems', cmd: '/skillforge heal brandkit', desc: 'Heal skill package to 100/100 score' },
  { category: 'Nexus Subsystems', cmd: '/orchestrate plan', desc: 'Generate multi-step orchestration plan' },
  { category: 'Nexus Subsystems', cmd: '/route stats', desc: 'Display latency statistics for models' },
  { category: 'Nexus Subsystems', cmd: '/kg graphs', desc: 'Visualize entity relationship graph' },

  { category: 'Web & Scraping', cmd: '/web open https://github.com', desc: 'Open simulated Selenium browser' },
  { category: 'Web & Scraping', cmd: '/leads', desc: 'Display extracted lead data table' },
  { category: 'Web & Scraping', cmd: '/fb intelligence AI-Labs', desc: 'Run Facebook intelligence report' },

  { category: 'Files & Media', cmd: '/upload list', desc: 'List categorized uploads manifest' },
  { category: 'Files & Media', cmd: '/image cyberpunk god mode matrix terminal neon', desc: 'Generate neural artwork' },
  { category: 'Files & Media', cmd: '/system volume status', desc: 'Check audio endpoint volume level' },
];

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  isOpen,
  onClose,
  onSelectCommand,
}) => {
  const [search, setSearch] = useState('');

  if (!isOpen) return null;

  const filtered = ALL_SLASH_COMMANDS.filter(
    (c) =>
      c.cmd.toLowerCase().includes(search.toLowerCase()) ||
      c.desc.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-start justify-center pt-16 p-4 select-none">
      <div className="bg-slate-900 border border-cyan-500/50 rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh] font-mono">
        {/* Search Header */}
        <div className="h-14 border-b border-slate-800 px-4 flex items-center gap-3 shrink-0">
          <Search className="w-5 h-5 text-cyan-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Type command name, category, or keyword..."
            className="flex-1 bg-transparent border-none text-slate-100 text-sm focus:outline-none placeholder:text-slate-500"
            autoFocus
          />
          <button
            onClick={onClose}
            className="p-1 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {filtered.map((item, idx) => (
            <div
              key={idx}
              onClick={() => {
                onSelectCommand(item.cmd);
                onClose();
                audioEngine.playSFX('click');
              }}
              className="flex items-center justify-between p-2 hover:bg-cyan-950/40 hover:border-cyan-500/40 border border-transparent rounded-lg cursor-pointer transition-colors group"
            >
              <div className="flex items-center gap-2">
                <Command className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
                <div>
                  <div className="text-xs font-bold text-cyan-300 group-hover:text-cyan-200">
                    {item.cmd}
                  </div>
                  <div className="text-[11px] text-slate-400">{item.desc}</div>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                {item.category}
              </span>
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="text-center py-8 text-xs text-slate-500">
              No matching slash commands found.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="h-9 border-t border-slate-800 bg-slate-950 px-4 flex items-center justify-between text-[11px] text-slate-500 select-none">
          <span>Press ESC or click outside to dismiss</span>
          <span>40+ Sovereign God-Mode Directives</span>
        </div>
      </div>
    </div>
  );
};
