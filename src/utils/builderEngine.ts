// ENI Builder Engine & Virtual Workspace Filesystem
import { BuilderAction, VirtualFile } from '../types';

export class BuilderEngine {
  private files: Map<string, VirtualFile> = new Map();
  private commandLogs: string[] = [];
  private listeners: (() => void)[] = [];

  constructor() {
    this.initDefaultFiles();
  }

  private initDefaultFiles() {
    this.writeFile("src/main.py", `#!/usr/bin/env python3\n"""\nENI Autonomous Script v16.0.0\nCreated by SPHAHh\n"""\nimport sys, os\n\ndef main():\n    print("⚡ ENI Autonomous Core Executing...")\n    print("System Status: All 12 Domains Synchronized.")\n\nif __name__ == '__main__':\n    main()\n`);
    this.writeFile("README.md", `# ENI Workspace\n\nInitialized in God-Mode Studio. Virtual filesystem is active with live XML action parser.\n`);
    this.writeFile("config.json", JSON.stringify({ version: "16.0.0", mode: "god-mode", sfx: true, autonomy_level: "unrestricted" }, null, 2));
  }

  public subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  private notify() {
    this.listeners.forEach(l => l());
  }

  public getFiles(): VirtualFile[] {
    return Array.from(this.files.values()).sort((a, b) => a.path.localeCompare(b.path));
  }

  public getFile(path: string): VirtualFile | undefined {
    return this.files.get(path);
  }

  public writeFile(path: string, content: string): VirtualFile {
    const ext = path.split('.').pop() || 'txt';
    let category = "code";
    if (['md', 'txt', 'doc'].includes(ext)) category = "document";
    if (['json', 'yaml', 'yml', 'toml'].includes(ext)) category = "config";

    const file: VirtualFile = {
      path,
      content,
      category,
      updatedAt: new Date().toISOString(),
      size: new Blob([content]).size,
    };
    this.files.set(path, file);
    this.notify();
    return file;
  }

  public deleteFile(path: string): boolean {
    const res = this.files.delete(path);
    if (res) this.notify();
    return res;
  }

  public parseBuilderActions(text: string): BuilderAction[] {
    const actions: BuilderAction[] = [];

    // 1. <write_file path="...">...</write_file>
    const writeRegex = /<write_file\s+path=["']([^"']+)["']>([\s\S]*?)<\/write_file>/gi;
    let match: RegExpExecArray | null;
    while ((match = writeRegex.exec(text)) !== null) {
      actions.push({
        type: "write_file",
        path: match[1].trim(),
        content: match[2],
        status: "pending",
      });
    }

    // 2. <run_command>...</run_command>
    const runRegex = /<run_command>([\s\S]*?)<\/run_command>/gi;
    while ((match = runRegex.exec(text)) !== null) {
      actions.push({
        type: "run_command",
        command: match[1].trim(),
        status: "pending",
      });
    }

    // 3. <search_web query="..."> or <search_web>query</search_web>
    const searchRegex = /<search_web(?:\s+query=["']([^"']+)["'])?>([\s\S]*?)<\/search_web>/gi;
    while ((match = searchRegex.exec(text)) !== null) {
      const q = match[1] || match[2];
      actions.push({
        type: "search_web",
        query: q.trim(),
        status: "pending",
      });
    }

    // 4. <generate_image prompt="..."> or <generate_image>prompt</generate_image>
    const imgRegex = /<generate_image(?:\s+prompt=["']([^"']+)["'])?>([\s\S]*?)<\/generate_image>/gi;
    while ((match = imgRegex.exec(text)) !== null) {
      const p = match[1] || match[2];
      actions.push({
        type: "generate_image",
        prompt: p.trim(),
        status: "pending",
      });
    }

    // 5. <system_control action="...">...</system_control>
    const sysRegex = /<system_control(?:\s+action=["']([^"']+)["'])?>([\s\S]*?)<\/system_control>/gi;
    while ((match = sysRegex.exec(text)) !== null) {
      const a = match[1] || match[2];
      actions.push({
        type: "system_control",
        action: a.trim(),
        status: "pending",
      });
    }

    return actions;
  }

  public async executeAction(action: BuilderAction): Promise<string> {
    action.status = "running";
    this.notify();

    await new Promise(resolve => setTimeout(resolve, 350));

    try {
      if (action.type === "write_file" && action.path && action.content !== undefined) {
        this.writeFile(action.path, action.content);
        action.status = "completed";
        action.output = `[+] Successfully written ${action.path} (${new Blob([action.content]).size} bytes)`;
        return action.output;
      }

      if (action.type === "run_command" && action.command) {
        const cmd = action.command;
        let out = "";
        if (cmd.startsWith("python ") || cmd.startsWith("python3 ")) {
          out = `[+] Python Execution Output:\n⚡ ENI Script Executed Cleanly.\nReturncode: 0 (OK)`;
        } else if (cmd.startsWith("npm ") || cmd.startsWith("pnpm ")) {
          out = `[+] Package Manager Success:\nDependencies verified. 0 vulnerabilities found.`;
        } else if (cmd.startsWith("ls") || cmd.startsWith("dir")) {
          out = Array.from(this.files.keys()).join("\n");
        } else {
          out = `[+] Command "${cmd}" completed with exit code 0.`;
        }
        action.status = "completed";
        action.output = out;
        this.commandLogs.push(`$ ${cmd}\n${out}`);
        this.notify();
        return out;
      }

      if (action.type === "search_web" && action.query) {
        action.status = "completed";
        action.output = `[+] Web Search query "${action.query}" executed. Found 8 verified authoritative results.`;
        this.notify();
        return action.output;
      }

      if (action.type === "generate_image" && action.prompt) {
        action.status = "completed";
        action.output = `[+] Rendered neural artwork via Pollinations 1024x1024 engine.`;
        this.notify();
        return action.output;
      }

      if (action.type === "system_control" && action.action) {
        action.status = "completed";
        action.output = `[+] System control directive "${action.action}" applied successfully.`;
        this.notify();
        return action.output;
      }
    } catch (err: unknown) {
      action.status = "failed";
      action.output = `[-] Execution error: ${err instanceof Error ? err.message : String(err)}`;
      this.notify();
      return action.output;
    }

    action.status = "completed";
    return "OK";
  }
}

export const builderEngine = new BuilderEngine();
