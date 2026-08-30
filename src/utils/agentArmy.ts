// ENI Agent Army (Swarm) & Autonomous Background Agent
import { AgentWorker, ProactiveSuggestion } from '../types';

class AgentArmyStore {
  private workers: AgentWorker[] = [
    {
      id: "agent-1",
      name: "Titan-1 (Systems & Security)",
      role: "Low-level kernels, exploit analysis & protocol auditing",
      status: "idle",
      completedTasks: 42,
      progress: 0,
      logs: ["[+] Thread pool #1 initialized.", "[+] Memory protection hooks verified."],
      speed: "0.18s / dispatch",
    },
    {
      id: "agent-2",
      name: "Aero-2 (Builder & Transpiler)",
      role: "Full-stack code generation, refactoring & AST parsing",
      status: "idle",
      completedTasks: 89,
      progress: 0,
      logs: ["[+] Thread pool #2 active.", "[+] Virtual filesystem mounted."],
      speed: "0.22s / dispatch",
    },
    {
      id: "agent-3",
      name: "Spectre-3 (OSINT & Lead Scraper)",
      role: "Selenium browser automation, infinite scroll & Facebook intel",
      status: "idle",
      completedTasks: 35,
      progress: 0,
      logs: ["[+] Thread pool #3 listening.", "[+] Headless Chrome cluster ready."],
      speed: "0.31s / dispatch",
    },
  ];

  private suggestions: ProactiveSuggestion[] = [
    {
      id: "sug-1",
      timestamp: new Date().toISOString(),
      title: "Activate Brownian Noise Ambience",
      content: "Brownian noise provides optimal cognitive focus during deep code refactoring sessions.",
      category: "optimization",
      applied: false,
    },
    {
      id: "sug-2",
      timestamp: new Date().toISOString(),
      title: "Run Nexus SkillForge Audit",
      content: "All 19 installed skills can be audited for zero-placeholder and complete-output compliance.",
      category: "security",
      applied: false,
    },
    {
      id: "sug-3",
      timestamp: new Date().toISOString(),
      title: "Schedule Lead Extraction Task",
      content: "Automated scraper can gather verified leads and compile to pandas CSV in the background.",
      category: "insight",
      applied: false,
    },
  ];

  private autonomousEnabled: boolean = true;
  private listeners: (() => void)[] = [];

  public subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => l());
  }

  public getWorkers(): AgentWorker[] {
    return [...this.workers];
  }

  public getSuggestions(): ProactiveSuggestion[] {
    return [...this.suggestions];
  }

  public setAutonomousEnabled(enabled: boolean) {
    this.autonomousEnabled = enabled;
    this.notify();
  }

  public getAutonomousEnabled(): boolean {
    return this.autonomousEnabled;
  }

  public async assignTask(agentId: string, taskTitle: string): Promise<string> {
    const worker = this.workers.find(w => w.id === agentId);
    if (!worker) return "Worker not found.";

    worker.status = "working";
    worker.currentTask = taskTitle;
    worker.progress = 10;
    worker.logs.push(`[${new Date().toLocaleTimeString()}] Task Assigned: "${taskTitle}"`);
    this.notify();

    for (let p = 25; p <= 100; p += 25) {
      await new Promise(r => setTimeout(r, 200));
      worker.progress = p;
      this.notify();
    }

    worker.status = "idle";
    worker.completedTasks += 1;
    worker.currentTask = undefined;
    worker.progress = 0;
    worker.logs.push(`[${new Date().toLocaleTimeString()}] Task "${taskTitle}" completed successfully.`);
    this.notify();
    return `Task completed by ${worker.name}.`;
  }

  public applySuggestion(id: string) {
    const s = this.suggestions.find(s => s.id === id);
    if (s) {
      s.applied = true;
      this.notify();
    }
  }
}

export const agentArmy = new AgentArmyStore();
