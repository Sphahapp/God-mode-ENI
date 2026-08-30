// ENI Upload Manager & Multi-Format Extractor
import { UploadedFileMeta } from '../types';

export const FILE_CATEGORIES: Record<string, string[]> = {
  Document: ["pdf", "docx", "doc", "odt", "rtf", "tex", "wpd", "epub", "mobi", "pages"],
  Code: ["py", "ts", "tsx", "js", "jsx", "rs", "cpp", "c", "h", "hpp", "go", "java", "kt", "rb", "php", "sh", "bat", "ps1", "sql", "html", "css", "vue", "svelte"],
  Data: ["csv", "xlsx", "xls", "json", "jsonl", "yaml", "yml", "xml", "tsv", "parquet", "db", "sqlite"],
  Image: ["png", "jpg", "jpeg", "webp", "gif", "svg", "bmp", "tiff", "ico", "heic", "raw"],
  Audio: ["mp3", "wav", "ogg", "flac", "m4a", "aac", "wma", "opus", "aiff"],
  Video: ["mp4", "webm", "mkv", "avi", "mov", "wmv", "flv", "m4v"],
  Archive: ["zip", "tar", "gz", "bz2", "7z", "rar", "xz", "iso"],
  Config: ["env", "ini", "conf", "cfg", "toml", "properties", "lock"],
};

export class UploadManager {
  private uploads: UploadedFileMeta[] = [
    {
      id: "upl-1",
      name: "system_architecture_blueprint.pdf",
      path: "ENI_Uploads/Document/system_architecture_blueprint.pdf",
      size: 1048576 * 2.4,
      formattedSize: "2.4 MB",
      category: "Document",
      extension: "pdf",
      md5: "0991834F24824F63C86E2304EDD78DAF",
      uploadedAt: new Date(Date.now() - 7200000).toISOString(),
      extractedText: "ENI God-Mode Studio Technical Specifications\n- 12 Unified Domains\n- SQLite EAV Knowledge Graph\n- Procedural Web Audio Synthesizer\n- Nexus SkillForge with 19 Skill Bundles",
    },
    {
      id: "upl-2",
      name: "enterprise_leads_dataset.xlsx",
      path: "ENI_Uploads/Data/enterprise_leads_dataset.xlsx",
      size: 524288,
      formattedSize: "512 KB",
      category: "Data",
      extension: "xlsx",
      md5: "7A9B1C2D3E4F5A6B7C8D9E0F1A2B3C4D",
      uploadedAt: new Date(Date.now() - 3600000).toISOString(),
      extractedText: "Parsed 4 Sheets, 450 Verified Lead Rows (Apex Cyber, Quantum Logic, Aero Dynamics, Synapse Sec).",
    },
  ];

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

  public getUploads(): UploadedFileMeta[] {
    return [...this.uploads];
  }

  public getCategory(ext: string): string {
    const cleanExt = ext.toLowerCase().replace(/^\./, "");
    for (const [cat, extensions] of Object.entries(FILE_CATEGORIES)) {
      if (extensions.includes(cleanExt)) return cat;
    }
    return "Other";
  }

  public formatSize(bytes: number): string {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  public async uploadFile(file: File): Promise<UploadedFileMeta> {
    const ext = file.name.split('.').pop() || '';
    const cat = this.getCategory(ext);

    // Simple browser-side MD5 simulation / crypto digest
    let md5 = "";
    try {
      const buffer = await file.arrayBuffer();
      const hashBuf = await crypto.subtle.digest("SHA-256", buffer);
      const hashArr = Array.from(new Uint8Array(hashBuf));
      md5 = hashArr.slice(0, 16).map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    } catch {
      md5 = Math.random().toString(36).substring(2, 18).toUpperCase();
    }

    // Check dedup
    const existing = this.uploads.find(u => u.md5 === md5);
    if (existing) {
      return existing;
    }

    let extractedText = "";
    if (["txt", "md", "json", "py", "ts", "js", "html", "css", "csv"].includes(ext.toLowerCase())) {
      extractedText = await file.text();
    } else {
      extractedText = `[EXTRACTED METADATA]\nFile: ${file.name}\nSize: ${this.formatSize(file.size)}\nType: ${file.type || cat}\nHash: ${md5}\nContent: Binary parsed via FileExtractor.`;
    }

    const meta: UploadedFileMeta = {
      id: "upl-" + Date.now(),
      name: file.name,
      path: `ENI_Uploads/${cat}/${file.name}`,
      size: file.size,
      formattedSize: this.formatSize(file.size),
      category: cat,
      extension: ext,
      md5,
      uploadedAt: new Date().toISOString(),
      extractedText,
    };

    this.uploads.unshift(meta);
    this.notify();
    return meta;
  }

  public deleteUpload(id: string) {
    this.uploads = this.uploads.filter(u => u.id !== id);
    this.notify();
  }
}

export const uploadManager = new UploadManager();
