/*
 * File Media Gallery — Obsidian plugin.
 *
 * File context menu (right-click a note):
 *   - "Show all media from the file" — opens a gallery tab listing every media
 *     file the note references, from BOTH:
 *       • vault files  — embeds ![[img.png]] / ![](img.png) and links [[img.png]]
 *       • external URLs — markdown links/embeds to http(s) URLs (e.g. S3),
 *         parsed from the raw markdown:  ![alt](https://…/clip.mp4)  /
 *         [caption](https://…/file.pdf)  — and bare http(s) URLs.
 *
 * Per-type tabs (All / Images / Video / Audio / PDF / Files — only the types
 * present show). Click a thumbnail for a fullscreen lightbox with prev/next
 * (arrow keys), Esc / click-outside to close. Non-previewable attachments
 * (pptx, docx, zip, …) appear in "Files" and open externally.
 *
 * No network calls of its own, no settings, no data. (External media is loaded
 * directly by the browser from its URL, e.g. your public-read S3 objects.)
 */

const { Plugin, ItemView, TFile, getLinkpath } = require("obsidian");

const VIEW_TYPE = "file-media-gallery-view";

const EXT = {
  image: ["png", "jpg", "jpeg", "gif", "webp", "svg", "avif", "bmp", "ico"],
  video: ["mp4", "webm", "mov", "ogv", "mkv", "m4v"],
  audio: ["mp3", "wav", "ogg", "m4a", "flac", "aac", "opus", "3gp"],
  pdf: ["pdf"],
};
// Non-media attachments still worth listing (shown in "Files", open externally).
const DOC = ["pptx", "ppt", "doc", "docx", "odt", "odp", "ods", "xls", "xlsx",
  "csv", "txt", "rtf", "json", "zip", "rar", "7z", "gz", "tar", "epub", "apk"];
const TYPE_LABEL = { image: "Images", video: "Video", audio: "Audio", pdf: "PDF", file: "Files" };
const TYPE_ORDER = ["image", "video", "audio", "pdf", "file"];

function mediaType(ext) {
  ext = (ext || "").toLowerCase();
  for (const t of ["image", "video", "audio", "pdf"]) if (EXT[t].includes(ext)) return t;
  return null;
}
function classify(ext) {
  return mediaType(ext) || (DOC.includes((ext || "").toLowerCase()) ? "file" : null);
}
function linkpathOf(raw) {
  try {
    if (typeof getLinkpath === "function") return getLinkpath(raw);
  } catch (e) { /* fall through */ }
  return raw.split("#")[0].split("|")[0];
}
function urlInfo(url) {
  const path = url.split("#")[0].split("?")[0];
  let name = path.split("/").pop() || url;
  try { name = decodeURIComponent(name); } catch (e) { /* keep raw */ }
  const ext = (name.includes(".") ? name.split(".").pop() : "").toLowerCase();
  return { ext, name };
}
// Pull http(s) URLs out of raw markdown — from `](url)` (robust to brackets in
// the link text) and from bare URLs.
function extractExternalUrls(md) {
  const out = [];
  for (const m of md.matchAll(/\]\(\s*(https?:\/\/[^)\s]+)/g)) out.push(m[1]);
  for (const m of md.matchAll(/(?<![\w(])(https?:\/\/[^\s)>\]"'`]+)/g)) out.push(m[1]);
  return out;
}

class MediaGalleryView extends ItemView {
  constructor(leaf, plugin) {
    super(leaf);
    this.plugin = plugin;
    this.filePath = "";
    this.items = [];
    this.activeTab = "all";
    this.lightboxEl = null;
    this.lbKey = null;
  }

  getViewType() { return VIEW_TYPE; }
  getDisplayText() {
    const n = this.filePath ? this.filePath.split("/").pop().replace(/\.md$/, "") : "";
    return n ? `Media: ${n}` : "Media gallery";
  }
  getIcon() { return "image"; }
  getState() { return { filePath: this.filePath }; }

  async setState(state, result) {
    this.filePath = (state && state.filePath) || "";
    await super.setState(state, result);
    await this.render();
  }
  async onOpen() {
    this.addAction("refresh-cw", "Refresh", () => this.render());
  }
  async onClose() { this.closeLightbox(); }

  // ─── Collect media: vault files (metadata cache) + external URLs (raw md) ──

  async collect() {
    const items = [];
    const file = this.app.vault.getAbstractFileByPath(this.filePath);
    if (!(file instanceof TFile)) return items;

    const seen = new Set();
    const add = (type, url, name, vaultFile) => {
      const key = vaultFile ? "v:" + vaultFile.path : "u:" + url;
      if (seen.has(key)) return;
      seen.add(key);
      items.push({ type, url, name, vaultFile: vaultFile || null });
    };

    // 1) vault media via the metadata cache (embeds + links → TFile)
    const cache = this.app.metadataCache.getFileCache(file);
    const refs = [];
    if (cache) {
      for (const e of cache.embeds || []) refs.push(e.link);
      for (const l of cache.links || []) refs.push(l.link);
    }
    for (const raw of refs) {
      if (!raw) continue;
      const lp = linkpathOf(raw);
      let t = this.app.metadataCache.getFirstLinkpathDest(lp, file.path);
      if (!t) {
        try { t = this.app.metadataCache.getFirstLinkpathDest(decodeURIComponent(lp), file.path); }
        catch (e) { /* ignore */ }
      }
      if (t instanceof TFile) {
        const type = mediaType(t.extension);
        if (type) add(type, this.app.vault.getResourcePath(t), t.name, t);
      }
    }

    // 2) external (http) media/attachment URLs from the raw markdown
    let content = "";
    try { content = await this.app.vault.cachedRead(file); } catch (e) { /* ignore */ }
    for (const url of extractExternalUrls(content)) {
      const { ext, name } = urlInfo(url);
      const type = classify(ext);
      if (type) add(type, url, name, null);
    }
    return items;
  }

  // ─── Render ───────────────────────────────────────────────────────────────

  async render() {
    this.closeLightbox();
    const c = this.contentEl;
    c.empty();
    c.addClass("fmg-root");

    if (!this.filePath) { c.createEl("p", { text: "No note selected." }); return; }

    c.createDiv({ cls: "fmg-loading", text: "Scanning for media…" });
    this.items = await this.collect();
    c.empty();
    c.addClass("fmg-root");

    const header = c.createDiv({ cls: "fmg-header" });
    const base = this.filePath.split("/").pop().replace(/\.md$/, "");
    header.createEl("h2", { text: base });
    header.createEl("div", {
      cls: "fmg-count",
      text: this.items.length === 1 ? "1 media item" : `${this.items.length} media items`,
    });

    if (!this.items.length) {
      c.createEl("p", {
        cls: "fmg-empty",
        text: "No media or attachments referenced in this note (vault files or http links).",
      });
      return;
    }

    const counts = { all: this.items.length };
    for (const t of TYPE_ORDER) counts[t] = this.items.filter((i) => i.type === t).length;
    if (this.activeTab !== "all" && !counts[this.activeTab]) this.activeTab = "all";

    const tabs = c.createDiv({ cls: "fmg-tabs" });
    const makeTab = (key, label, n) => {
      const b = tabs.createEl("button", {
        cls: "fmg-tab" + (this.activeTab === key ? " is-active" : ""),
      });
      b.createSpan({ text: label });
      b.createSpan({ cls: "fmg-tab-count", text: ` ${n}` });
      b.addEventListener("click", () => { this.activeTab = key; this.render(); });
    };
    makeTab("all", "All", counts.all);
    for (const t of TYPE_ORDER) if (counts[t]) makeTab(t, TYPE_LABEL[t], counts[t]);

    const shown = this.activeTab === "all"
      ? this.items
      : this.items.filter((i) => i.type === this.activeTab);

    const grid = c.createDiv({ cls: "fmg-grid" });
    shown.forEach((item, idx) => {
      const tile = grid.createDiv({ cls: `fmg-tile fmg-${item.type}` });
      tile.setAttribute("title", item.name);
      if (item.type === "image") {
        const img = tile.createEl("img", { cls: "fmg-thumb" });
        img.loading = "lazy";
        img.src = item.url;
      } else if (item.type === "video") {
        const v = tile.createEl("video", { cls: "fmg-thumb" });
        v.src = item.url;
        v.muted = true;
        v.preload = "metadata";
        tile.createDiv({ cls: "fmg-badge", text: "▶" });
      } else {
        const icon = item.type === "audio" ? "♪" : item.type === "pdf" ? "PDF" : "📎";
        tile.createDiv({ cls: "fmg-fileicon", text: icon });
        tile.createDiv({ cls: "fmg-filename", text: item.name });
      }
      tile.addEventListener("click", () => this.openLightbox(shown, idx));
    });
  }

  // ─── Lightbox ───────────────────────────────────────────────────────────────

  openLightbox(list, index) {
    this.closeLightbox();
    this.lbList = list;
    this.lbIndex = index;

    const ov = document.body.createDiv({ cls: "fmg-lightbox" });
    this.lightboxEl = ov;
    const stage = ov.createDiv({ cls: "fmg-lb-stage" });
    const cap = ov.createDiv({ cls: "fmg-lb-caption" });
    ov.createDiv({ cls: "fmg-lb-close", text: "✕" })
      .addEventListener("click", () => this.closeLightbox());
    const prev = ov.createDiv({ cls: "fmg-lb-nav fmg-lb-prev", text: "‹" });
    const next = ov.createDiv({ cls: "fmg-lb-nav fmg-lb-next", text: "›" });

    const show = () => {
      stage.empty();
      const it = this.lbList[this.lbIndex];
      if (it.type === "image") {
        stage.createEl("img", { cls: "fmg-lb-media" }).src = it.url;
      } else if (it.type === "video") {
        const v = stage.createEl("video", { cls: "fmg-lb-media" });
        v.src = it.url; v.controls = true; v.autoplay = true;
      } else if (it.type === "audio") {
        const box = stage.createDiv({ cls: "fmg-lb-filebox" });
        box.createDiv({ cls: "fmg-lb-fileicon", text: "♪" });
        box.createDiv({ cls: "fmg-lb-filename", text: it.name });
        const a = box.createEl("audio", { cls: "fmg-lb-audio" });
        a.src = it.url; a.controls = true; a.autoplay = true;
      } else if (it.type === "pdf") {
        stage.createEl("iframe", { cls: "fmg-lb-media fmg-lb-pdf" }).src = it.url;
      } else {
        const box = stage.createDiv({ cls: "fmg-lb-filebox" });
        box.createDiv({ cls: "fmg-lb-fileicon", text: "📎" });
        box.createDiv({ cls: "fmg-lb-filename", text: it.name });
        const open = box.createEl("button", { cls: "fmg-lb-open", text: "Open externally" });
        open.addEventListener("click", (e) => {
          e.stopPropagation();
          if (it.vaultFile) this.app.workspace.getLeaf(true).openFile(it.vaultFile);
          else window.open(it.url, "_blank");
        });
      }
      cap.setText(`${this.lbIndex + 1} / ${this.lbList.length} — ${it.name}`);
      const multi = this.lbList.length > 1 ? "visible" : "hidden";
      prev.style.visibility = multi;
      next.style.visibility = multi;
    };
    const go = (d) => {
      this.lbIndex = (this.lbIndex + d + this.lbList.length) % this.lbList.length;
      show();
    };

    prev.addEventListener("click", (e) => { e.stopPropagation(); go(-1); });
    next.addEventListener("click", (e) => { e.stopPropagation(); go(1); });
    ov.addEventListener("click", (e) => { if (e.target === ov) this.closeLightbox(); });
    this.lbKey = (e) => {
      if (e.key === "Escape") this.closeLightbox();
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
    };
    document.addEventListener("keydown", this.lbKey);
    show();
  }

  closeLightbox() {
    if (this.lbKey) { document.removeEventListener("keydown", this.lbKey); this.lbKey = null; }
    if (this.lightboxEl) { this.lightboxEl.remove(); this.lightboxEl = null; }
  }
}

class FileMediaGallery extends Plugin {
  async onload() {
    this.registerView(VIEW_TYPE, (leaf) => new MediaGalleryView(leaf, this));

    this.registerEvent(
      this.app.workspace.on("file-menu", (menu, file) => {
        if (file instanceof TFile && file.extension === "md") {
          menu.addItem((item) =>
            item.setTitle("Show all media from the file")
              .setIcon("image")
              .onClick(() => this.openFor(file)),
          );
        }
      }),
    );

    this.addCommand({
      id: "show-media-active-note",
      name: "Show all media from the active note",
      checkCallback: (checking) => {
        const f = this.app.workspace.getActiveFile();
        if (!f || f.extension !== "md") return false;
        if (!checking) this.openFor(f);
        return true;
      },
    });
  }

  async openFor(file) {
    const leaf = this.app.workspace.getLeaf(true);
    await leaf.setViewState({
      type: VIEW_TYPE,
      active: true,
      state: { filePath: file.path },
    });
    this.app.workspace.revealLeaf(leaf);
  }
}

module.exports = FileMediaGallery;

/* nosourcemap */