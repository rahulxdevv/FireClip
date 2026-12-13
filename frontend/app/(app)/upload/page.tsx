"use client";

import { useRouter, useSearchParams } from "next/navigation";
import * as React from "react";
import { FileVideo, Link2, UploadCloud, X } from "lucide-react";
import { FaTwitch, FaYoutube } from "react-icons/fa6";
import { SiKick } from "react-icons/si";
import { Button, Field, Input, Panel, Progress, Select, Switch, Tabs } from "@/components/ui";
import { Alert } from "@/components/ui";
import { api, ApiError, errorMessage } from "@/lib/api";
import { useApi } from "@/lib/hooks";
import { toast, useSessionStore } from "@/lib/stores";
import { formatBytes } from "@/lib/format";
import type { Campaign, ProjectItem, Video } from "@/lib/types";

const ACCEPT =
  ".mp4,.mov,.mkv,.webm,.avi,.m4v,.mpg,.mpeg,.flv,.ts,.mp3,.wav,.m4a,.aac,.ogg,.flac,.opus";

function detectPlatform(value: string) {
  if (/youtu\.?be|youtube\.com/i.test(value)) return "youtube";
  if (/twitch\.tv/i.test(value)) return "twitch";
  if (/kick\.com/i.test(value)) return "kick";
  return "direct";
}

function AddVideoContent() {
  const router = useRouter();
  const params = useSearchParams();
  const initialUrl = params.get("url") || "";
  const initialTab = params.get("tab") === "url" || initialUrl ? "url" : "file";

  const [tab, setTab] = React.useState(initialTab);
  const workspaceId = useSessionStore((state) => state.activeWorkspaceId);
  const projects = useApi<ProjectItem[]>("/api/projects");
  const campaigns = useApi<Campaign[]>("/api/campaigns");

  // Shared metadata
  const [title, setTitle] = React.useState("");
  const [projectId, setProjectId] = React.useState("");
  const [campaignId, setCampaignId] = React.useState("");

  // Upload state
  const [file, setFile] = React.useState<File | null>(null);
  const [autoPipeline, setAutoPipeline] = React.useState(true);
  const [dragging, setDragging] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [uploading, setUploading] = React.useState(false);
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Import state
  const [url, setUrl] = React.useState(initialUrl);
  const [importing, setImporting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);

  const platform = detectPlatform(url);

  function pick(selected: File | null | undefined) {
    if (!selected) return;
    setFile(selected);
    if (!title) setTitle(selected.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " "));
    setError(null);
    setProgress(0);
  }

  async function handleUpload(event: React.FormEvent) {
    event.preventDefault();
    if (!file || !workspaceId) return;
    setUploading(true);
    setError(null);
    setProgress(0);

    const form = new FormData();
    form.append("file", file);
    if (title.trim()) form.append("title", title.trim());
    if (projectId) form.append("project_id", projectId);
    if (campaignId) form.append("campaign_id", campaignId);
    form.append("auto_pipeline", String(autoPipeline));

    try {
      const video = await new Promise<Video>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", "/api/videos/upload");
        xhr.withCredentials = true;
        xhr.setRequestHeader("X-Workspace-Id", workspaceId);
        xhr.upload.onprogress = (uploadEvent) => {
          if (uploadEvent.lengthComputable) {
            setProgress((uploadEvent.loaded / uploadEvent.total) * 100);
          }
        };
        xhr.onload = () => {
          let payload: unknown = null;
          try {
            payload = JSON.parse(xhr.responseText);
          } catch {
            payload = null;
          }
          if (xhr.status >= 200 && xhr.status < 300) {
            resolve(payload as Video);
          } else {
            const detail =
              payload && typeof payload === "object" && "detail" in payload
                ? String((payload as { detail: unknown }).detail)
                : "Upload failed";
            reject(new ApiError(xhr.status, detail));
          }
        };
        xhr.onerror = () => reject(new ApiError(0, "Upload connection failed"));
        xhr.send(form);
      });
      toast("Upload complete", "success");
      router.push(`/videos/${video.id}`);
    } catch (err) {
      setError(errorMessage(err));
      setUploading(false);
    }
  }

  async function handleImport(event: React.FormEvent) {
    event.preventDefault();
    if (!url.trim()) return;
    setImporting(true);
    setError(null);
    try {
      const video = await api.post<Video>("/api/videos/import", {
        url: url.trim(),
        project_id: projectId || null,
        campaign_id: campaignId || null,
        title: title.trim() || null,
      });
      toast("Import started", "success");
      router.push(`/videos/${video.id}`);
    } catch (err) {
      setError(errorMessage(err));
      setImporting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <h1 className="font-display text-[26px] font-semibold leading-tight tracking-[-0.025em] text-paper">
          Add video
        </h1>
        <p className="mt-1 text-[13.5px] text-muted">
          Upload a local file or paste a public YouTube, Twitch, or Kick link
        </p>
      </header>

      <Tabs
        value={tab}
        onValueChange={(next) => {
          setTab(next);
          setError(null);
        }}
        tabs={[
          { value: "file", label: "Upload file" },
          { value: "url", label: "Import URL" },
        ]}
      />

      <Panel className="p-6">
        {tab === "file" ? (
          <form onSubmit={handleUpload} className="space-y-5">
            <div
              onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(event) => {
                event.preventDefault();
                setDragging(false);
                pick(event.dataTransfer.files?.[0]);
              }}
              className={`rounded-[14px] bg-ink-850 p-6 transition-colors ${
                dragging ? "ring-2 ring-flame-500/50" : ""
              }`}
            >
              <input
                ref={inputRef}
                type="file"
                accept={ACCEPT}
                className="hidden"
                onChange={(event) => pick(event.target.files?.[0])}
              />
              {file ? (
                <div className="flex items-start gap-4">
                  <FileVideo className="mt-0.5 h-5 w-5 shrink-0 text-muted" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-medium text-paper">{file.name}</p>
                    <p className="mt-0.5 font-mono text-[11.5px] tabular-nums text-faint">
                      {formatBytes(file.size)}
                    </p>
                    {uploading ? (
                      <div className="mt-3 space-y-1.5">
                        <Progress value={progress} />
                        <p className="font-mono text-[11px] tabular-nums text-faint">
                          {progress >= 100 ? "Finalizing…" : `${Math.round(progress)}%`}
                        </p>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setFile(null);
                          setTitle("");
                          setProgress(0);
                        }}
                        className="mt-2 inline-flex items-center gap-1 text-[12px] text-faint hover:text-rose"
                      >
                        <X className="h-3.5 w-3.5" /> Remove
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center py-8 text-center">
                  <UploadCloud className="mb-3 h-6 w-6 text-faint" />
                  <p className="text-[14px] font-medium text-paper">Drop a video or audio file here</p>
                  <p className="mt-1 text-[12.5px] text-muted">MP4, MOV, MKV, WebM, MP3, WAV</p>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="mt-4"
                    onClick={() => inputRef.current?.click()}
                  >
                    Browse files
                  </Button>
                </div>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Title">
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Optional"
                  maxLength={300}
                />
              </Field>
              <Field label="Project">
                <Select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
                  <option value="">No project</option>
                  {(projects.data || []).map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Campaign">
                <Select value={campaignId} onChange={(e) => setCampaignId(e.target.value)}>
                  <option value="">No campaign</option>
                  {(campaigns.data || [])
                    .filter((item) => item.status !== "archived")
                    .map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                </Select>
              </Field>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <Switch
                checked={autoPipeline}
                onCheckedChange={setAutoPipeline}
                label="Transcribe & find clips automatically"
              />
              <Button type="submit" loading={uploading} disabled={!file}>
                <UploadCloud className="h-4 w-4" />
                Upload video
              </Button>
            </div>

            {error ? <Alert>{error}</Alert> : null}
          </form>
        ) : (
          <form onSubmit={handleImport} className="space-y-5">
            <Field label="Video URL">
              <div className="relative">
                <Link2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
                <Input
                  className="pl-9 pr-24 font-mono text-[13px]"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  required
                  minLength={8}
                />
                {url ? (
                  <span className="pointer-events-none absolute right-2.5 top-1/2 inline-flex -translate-y-1/2 items-center gap-1.5 rounded-full bg-ink-800 px-2.5 py-1 text-[11px] font-medium capitalize text-paper">
                    {platform === "youtube" ? (
                      <FaYoutube className="h-3 w-3 text-[#FF0000]" />
                    ) : platform === "twitch" ? (
                      <FaTwitch className="h-3 w-3 text-[#9146FF]" />
                    ) : platform === "kick" ? (
                      <SiKick className="h-3 w-3 text-[#53FC18]" />
                    ) : null}
                    {platform}
                  </span>
                ) : null}
              </div>
            </Field>

            <div className="grid gap-4 sm:grid-cols-3">
              <Field label="Title">
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Optional"
                  maxLength={300}
                />
              </Field>
              <Field label="Project">
                <Select value={projectId} onChange={(e) => setProjectId(e.target.value)}>
                  <option value="">No project</option>
                  {(projects.data || []).map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.name}
                    </option>
                  ))}
                </Select>
              </Field>
              <Field label="Campaign">
                <Select value={campaignId} onChange={(e) => setCampaignId(e.target.value)}>
                  <option value="">No campaign</option>
                  {(campaigns.data || [])
                    .filter((item) => item.status !== "archived")
                    .map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                </Select>
              </Field>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-3 text-[12px] text-faint">
                <span className="inline-flex items-center gap-1.5">
                  <FaYoutube className="h-3.5 w-3.5 text-[#FF0000]" /> YouTube
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FaTwitch className="h-3.5 w-3.5 text-[#9146FF]" /> Twitch
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <SiKick className="h-3.5 w-3.5 text-[#53FC18]" /> Kick
                </span>
              </div>
              <Button type="submit" loading={importing} disabled={!url.trim()}>
                <Link2 className="h-4 w-4" />
                Import video
              </Button>
            </div>

            {error ? <Alert>{error}</Alert> : null}
          </form>
        )}
      </Panel>
    </div>
  );
}

export default function UploadPage() {
  return (
    <React.Suspense fallback={null}>
      <AddVideoContent />
    </React.Suspense>
  );
}
