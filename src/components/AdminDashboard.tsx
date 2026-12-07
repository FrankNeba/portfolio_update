"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { marked } from "marked";
import {
  BarChart3,
  Check,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  Heart,
  ImagePlus,
  Lock,
  LogOut,
  MessageSquare,
  Plus,
  Trash2,
} from "lucide-react";

type AdminPost = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  tags: string[];
  author: string;
  coverImage?: string;
  coverAlt?: string;
  published: boolean;
  views: number;
  likes: number;
  commentCount: number;
  date: string;
};

type AdminComment = {
  id: number;
  postId: number;
  name: string;
  email: string;
  comment: string;
  approved: boolean;
  createdAt: string;
  postTitle: string;
  postSlug: string;
};

type AdminProject = {
  id: number;
  slug: string;
  name: string;
  category: string;
  role: string;
  period: string;
  status: string;
  summary: string;
  description?: string;
  image?: string;
  highlights: string[];
  tech: string[];
  featured: boolean;
  sortOrder: number;
  links?: { live?: string; github?: string };
};

type Analytics = {
  totalPosts: number;
  publishedPosts: number;
  totalViews: number;
  totalLikes: number;
  totalComments: number;
};

type Tab = "analytics" | "posts" | "projects" | "comments" | "editor" | "project-editor";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function AdminDashboard({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(false);

  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<Tab>("analytics");
  const [analytics, setAnalytics] = useState<Analytics>({
    totalPosts: 0,
    publishedPosts: 0,
    totalViews: 0,
    totalLikes: 0,
    totalComments: 0,
  });
  const [posts, setPosts] = useState<AdminPost[]>([]);
  const [projects, setProjects] = useState<AdminProject[]>([]);
  const [comments, setComments] = useState<AdminComment[]>([]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // Post editor state
  const [editingId, setEditingId] = useState<number | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [excerpt, setExcerpt] = useState("");
  const [tagsInput, setTagsInput] = useState("");
  const [author, setAuthor] = useState("Ngwa Frank Neba");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [coverImage, setCoverImage] = useState("");
  const [coverAlt, setCoverAlt] = useState("");
  const [published, setPublished] = useState(true);
  const [body, setBody] = useState("");
  const [previewMode, setPreviewMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Project editor state
  const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
  const [pName, setPName] = useState("");
  const [pSlug, setPSlug] = useState("");
  const [pCategory, setPCategory] = useState("Products");
  const [pRole, setPRole] = useState("");
  const [pPeriod, setPPeriod] = useState("");
  const [pStatus, setPStatus] = useState("Active");
  const [pSummary, setPSummary] = useState("");
  const [pDescription, setPDescription] = useState("");
  const [pImage, setPImage] = useState("");
  const [pTech, setPTech] = useState("");
  const [pHighlights, setPHighlights] = useState("");
  const [pLiveUrl, setPLiveUrl] = useState("");
  const [pGithubUrl, setPGithubUrl] = useState("");
  const [pFeatured, setPFeatured] = useState(false);
  const [pSortOrder, setPSortOrder] = useState(0);
  const [uploadingProjectId, setUploadingProjectId] = useState<number | null>(null);

  async function loadDashboard() {
    setLoading(true);
    try {
      const [postsRes, projectsRes] = await Promise.all([
        fetch("/api/admin/posts", { cache: "no-store" }),
        fetch("/api/admin/projects", { cache: "no-store" }),
      ]);
      if (postsRes.status === 401 || projectsRes.status === 401) {
        setAuthenticated(false);
        return;
      }
      if (!postsRes.ok) throw new Error("Failed to load");
      const data = await postsRes.json();
      setAnalytics(data.analytics);
      setPosts(data.posts || []);
      setComments(data.comments || []);
      if (projectsRes.ok) {
        const pData = await projectsRes.json();
        setProjects(pData.projects || []);
      }
    } catch {
      setStatusMessage("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!authenticated) return;
    let active = true;
    Promise.all([
      fetch("/api/admin/posts", { cache: "no-store" }),
      fetch("/api/admin/projects", { cache: "no-store" }),
    ])
      .then(async ([postsRes, projectsRes]) => {
        if (!active) return;
        if (postsRes.status === 401 || projectsRes.status === 401) {
          setAuthenticated(false);
          return;
        }
        if (!postsRes.ok) throw new Error("Failed to load");
        const data = await postsRes.json();
        if (!active) return;
        setAnalytics(data.analytics);
        setPosts(data.posts || []);
        setComments(data.comments || []);
        if (projectsRes.ok) {
          const pData = await projectsRes.json();
          if (active) setProjects(pData.projects || []);
        }
      })
      .catch(() => {
        if (active) setStatusMessage("Failed to load dashboard data.");
      });
    return () => {
      active = false;
    };
  }, [authenticated]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setAuthError(null);
    setAuthLoading(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setAuthError("Incorrect admin password.");
        return;
      }
      setPassword("");
      setAuthenticated(true);
    } catch {
      setAuthError("Could not reach server.");
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
  }

  function startNewPost() {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setSlugEdited(false);
    setExcerpt("");
    setTagsInput("");
    setAuthor("Ngwa Frank Neba");
    setDate(new Date().toISOString().slice(0, 10));
    setCoverImage("");
    setCoverAlt("");
    setPublished(true);
    setBody("");
    setPreviewMode(false);
    setTab("editor");
  }

  function startEditPost(post: AdminPost) {
    setEditingId(post.id);
    setTitle(post.title);
    setSlug(post.slug);
    setSlugEdited(true);
    setExcerpt(post.excerpt);
    setTagsInput(post.tags.join(", "));
    setAuthor(post.author);
    setDate(post.date);
    setCoverImage(post.coverImage || "");
    setCoverAlt(post.coverAlt || "");
    setPublished(post.published);
    setBody(post.body);
    setPreviewMode(false);
    setTab("editor");
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setStatusMessage(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setStatusMessage(data.error || "Image upload failed.");
        return;
      }
      setCoverImage(data.url);
      if (!coverAlt) setCoverAlt(title || file.name);
      setStatusMessage("Cover image uploaded to Neon S3 storage.");
    } catch {
      setStatusMessage("Network error during upload.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleSavePost(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatusMessage(null);
    const payload = {
      title,
      slug: slug || slugify(title),
      excerpt,
      body,
      tags: tagsInput
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      author,
      date,
      coverImage,
      coverAlt,
      published,
    };

    try {
      const url = editingId ? `/api/admin/posts/${editingId}` : "/api/admin/posts";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMessage(data.error || "Could not save post.");
        return;
      }
      setStatusMessage(editingId ? "Post updated." : "Post created.");
      await loadDashboard();
      setTab("posts");
    } catch {
      setStatusMessage("Failed to save post.");
    } finally {
      setSaving(false);
    }
  }

  async function handleTogglePublish(post: AdminPost) {
    const res = await fetch(`/api/admin/posts/${post.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ published: !post.published }),
    });
    if (res.ok) {
      await loadDashboard();
    }
  }

  async function handleDeletePost(post: AdminPost) {
    if (!confirm(`Delete "${post.title}" and all its comments?`)) return;
    const res = await fetch(`/api/admin/posts/${post.id}`, { method: "DELETE" });
    if (res.ok) {
      setStatusMessage(`Deleted "${post.title}".`);
      await loadDashboard();
    }
  }

  async function handleToggleComment(c: AdminComment) {
    const res = await fetch(`/api/admin/comments/${c.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approved: !c.approved }),
    });
    if (res.ok) {
      await loadDashboard();
    }
  }

  async function handleDeleteComment(c: AdminComment) {
    if (!confirm(`Delete comment by ${c.name}?`)) return;
    const res = await fetch(`/api/admin/comments/${c.id}`, { method: "DELETE" });
    if (res.ok) {
      await loadDashboard();
    }
  }

  function startNewProject() {
    setEditingProjectId(null);
    setPName("");
    setPSlug("");
    setPCategory("Products");
    setPRole("");
    setPPeriod("2026");
    setPStatus("Active");
    setPSummary("");
    setPDescription("");
    setPImage("");
    setPTech("");
    setPHighlights("");
    setPLiveUrl("");
    setPGithubUrl("");
    setPFeatured(false);
    setPSortOrder(projects.length);
    setTab("project-editor");
  }

  function startEditProject(p: AdminProject) {
    setEditingProjectId(p.id);
    setPName(p.name);
    setPSlug(p.slug);
    setPCategory(p.category || "Products");
    setPRole(p.role);
    setPPeriod(p.period);
    setPStatus(p.status);
    setPSummary(p.summary);
    setPDescription(p.description || "");
    setPImage(p.image || "");
    setPTech((p.tech || []).join(", "));
    setPHighlights((p.highlights || []).join("\n"));
    setPLiveUrl(p.links?.live || "");
    setPGithubUrl(p.links?.github || "");
    setPFeatured(Boolean(p.featured));
    setPSortOrder(p.sortOrder || 0);
    setTab("project-editor");
  }

  async function handleQuickProjectImageUpload(
    project: AdminProject,
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingProjectId(project.id);
    setStatusMessage(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "projects");
      const upRes = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const upData = await upRes.json();
      if (!upRes.ok) {
        setStatusMessage(upData.error || "Image upload failed.");
        return;
      }
      const patchRes = await fetch(`/api/admin/projects/${project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: upData.url }),
      });
      if (!patchRes.ok) {
        setStatusMessage("Uploaded to S3, but failed to save project image.");
        return;
      }
      setStatusMessage(`Updated image for "${project.name}".`);
      await loadDashboard();
    } catch {
      setStatusMessage("Network error while updating project image.");
    } finally {
      setUploadingProjectId(null);
      e.target.value = "";
    }
  }

  async function handleEditorProjectImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setStatusMessage(null);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("folder", "projects");
      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setStatusMessage(data.error || "Image upload failed.");
        return;
      }
      setPImage(data.url);
      setStatusMessage("Project image uploaded to Neon S3.");
    } catch {
      setStatusMessage("Network error during upload.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleSaveProject(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setStatusMessage(null);
    const payload = {
      name: pName,
      slug: pSlug || slugify(pName),
      category: pCategory,
      role: pRole,
      period: pPeriod,
      status: pStatus,
      summary: pSummary,
      description: pDescription,
      image: pImage,
      tech: pTech.split(",").map((t) => t.trim()).filter(Boolean),
      highlights: pHighlights.split("\n").map((h) => h.trim()).filter(Boolean),
      liveUrl: pLiveUrl,
      githubUrl: pGithubUrl,
      featured: pFeatured,
      sortOrder: pSortOrder,
    };
    try {
      const url = editingProjectId
        ? `/api/admin/projects/${editingProjectId}`
        : "/api/admin/projects";
      const method = editingProjectId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMessage(data.error || "Could not save project.");
        return;
      }
      setStatusMessage(editingProjectId ? "Project updated." : "Project created.");
      await loadDashboard();
      setTab("projects");
    } catch {
      setStatusMessage("Failed to save project.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteProject(p: AdminProject) {
    if (!confirm(`Delete project "${p.name}"?`)) return;
    const res = await fetch(`/api/admin/projects/${p.id}`, { method: "DELETE" });
    if (res.ok) {
      setStatusMessage(`Deleted "${p.name}".`);
      await loadDashboard();
    }
  }

  if (!authenticated) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-5 py-16">
        <form
          onSubmit={handleLogin}
          className="w-full rounded-xl border border-border bg-paper-raised p-7 shadow-sm"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
            <Lock size={18} />
          </div>
          <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight">
            Admin Sign In
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Enter your admin password to manage blog posts, comments, and analytics.
          </p>

          <label className="mt-6 block text-sm">
            <span className="text-ink-soft">Password</span>
            <input
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
            />
          </label>

          {authError && (
            <p className="mt-3 text-sm text-danger" role="alert">
              {authError}
            </p>
          )}

          <button
            type="submit"
            disabled={authLoading}
            className="mt-5 w-full rounded-md bg-accent px-4 py-2.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            {authLoading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    );
  }

  const maxViews = Math.max(1, ...posts.map((p) => p.views));

  return (
    <div className="w-full px-5 py-10 sm:px-8 lg:px-12 xl:px-16">
      <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">
            Admin / Blog &amp; Analytics
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Content Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/blog/"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-paper-raised px-3.5 py-2 text-xs font-medium text-ink-soft hover:border-accent/50 hover:text-ink"
          >
            View Blog
            <ExternalLink size={13} />
          </Link>
          <button
            type="button"
            onClick={startNewPost}
            className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3.5 py-2 text-xs font-medium text-accent-ink hover:opacity-90"
          >
            <Plus size={14} />
            New Post
          </button>
          <button
            type="button"
            onClick={startNewProject}
            className="inline-flex items-center gap-1.5 rounded-md border border-accent/40 bg-accent-soft px-3.5 py-2 text-xs font-medium text-accent hover:bg-accent hover:text-accent-ink"
          >
            <Plus size={14} />
            New Project
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-paper-raised px-3.5 py-2 text-xs font-medium text-ink-soft hover:text-danger"
          >
            <LogOut size={13} />
            Sign out
          </button>
        </div>
      </div>

      {statusMessage && (
        <div className="mt-5 flex items-center justify-between rounded-lg border border-accent/35 bg-accent-soft px-4 py-3 text-sm text-accent">
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="font-mono text-xs underline"
          >
            dismiss
          </button>
        </div>
      )}

      {/* KPI Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-paper-raised p-5">
          <div className="flex items-center justify-between text-ink-soft">
            <span className="font-mono text-xs uppercase tracking-wider">Posts</span>
            <FileText size={16} className="text-accent" />
          </div>
          <p className="mt-3 font-mono text-3xl font-semibold">{analytics.totalPosts}</p>
          <p className="mt-1 text-xs text-ink-soft">
            {analytics.publishedPosts} published &middot; {analytics.totalPosts - analytics.publishedPosts} drafts
          </p>
        </div>

        <div className="rounded-xl border border-border bg-paper-raised p-5">
          <div className="flex items-center justify-between text-ink-soft">
            <span className="font-mono text-xs uppercase tracking-wider">Total Views</span>
            <Eye size={16} className="text-accent" />
          </div>
          <p className="mt-3 font-mono text-3xl font-semibold">
            {analytics.totalViews.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-ink-soft">Across all articles</p>
        </div>

        <div className="rounded-xl border border-border bg-paper-raised p-5">
          <div className="flex items-center justify-between text-ink-soft">
            <span className="font-mono text-xs uppercase tracking-wider">Total Likes</span>
            <Heart size={16} className="text-accent" />
          </div>
          <p className="mt-3 font-mono text-3xl font-semibold">
            {analytics.totalLikes.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-ink-soft">Reader appreciation</p>
        </div>

        <div className="rounded-xl border border-border bg-paper-raised p-5">
          <div className="flex items-center justify-between text-ink-soft">
            <span className="font-mono text-xs uppercase tracking-wider">Comments</span>
            <MessageSquare size={16} className="text-accent" />
          </div>
          <p className="mt-3 font-mono text-3xl font-semibold">
            {analytics.totalComments.toLocaleString()}
          </p>
          <p className="mt-1 text-xs text-ink-soft">Reader discussions</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mt-8 flex flex-wrap gap-2 border-b border-border pb-3">
        {(
          [
            ["analytics", "Analytics", BarChart3],
            ["posts", `Posts (${posts.length})`, FileText],
            ["projects", `Projects (${projects.length})`, FolderKanban],
            ["comments", `Comments (${comments.length})`, MessageSquare],
            ["editor", editingId ? "Edit Post" : "New Post", Edit3],
            ["project-editor", editingProjectId ? "Edit Project" : "New Project", FolderKanban],
          ] as const
        ).map(([key, label, Icon]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 font-mono text-xs font-medium transition-colors ${
              tab === key
                ? "bg-accent text-accent-ink"
                : "border border-border bg-paper-raised text-ink-soft hover:text-ink"
            }`}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </div>

      {loading && posts.length === 0 ? (
        <p className="mt-8 font-mono text-sm text-ink-soft">Loading dashboard...</p>
      ) : null}

      {/* Analytics Tab */}
      {tab === "analytics" && (
        <div className="mt-6 space-y-6">
          <div className="rounded-xl border border-border bg-paper-raised p-6">
            <h2 className="font-display text-lg font-semibold">Post Performance</h2>
            <p className="mt-1 text-sm text-ink-soft">
              Views, likes, comments, and engagement rate per article.
            </p>

            <div className="mt-6 space-y-5">
              {posts.map((post) => {
                const pct = Math.round((post.views / maxViews) * 100);
                const eng =
                  post.views > 0
                    ? Math.round(((post.likes + post.commentCount) / post.views) * 100)
                    : 0;
                return (
                  <div key={post.id} className="space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-display text-sm font-semibold">
                          {post.title}
                        </p>
                        <p className="font-mono text-[11px] text-ink-soft">
                          /{post.slug} &middot; {post.date}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink-soft">
                        <span>{post.views} views</span>
                        <span>{post.likes} likes</span>
                        <span>{post.commentCount} comments</span>
                        <span className="rounded border border-border bg-paper-subtle/60 px-2 py-0.5 text-accent">
                          {eng}% eng
                        </span>
                      </div>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-paper-subtle">
                      <div
                        className="h-full rounded-full bg-accent transition-all duration-500"
                        style={{ width: `${Math.max(pct, post.views > 0 ? 3 : 0)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Posts Tab */}
      {tab === "posts" && (
        <div className="mt-6 space-y-4">
          {posts.map((post) => (
            <div
              key={post.id}
              className="flex flex-col gap-4 rounded-xl border border-border bg-paper-raised p-5 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="flex min-w-0 items-start gap-4">
                {post.coverImage && (
                  <img
                    src={post.coverImage}
                    alt={post.coverAlt || post.title}
                    className="hidden h-16 w-28 shrink-0 rounded-md border border-border object-cover sm:block"
                  />
                )}
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${
                        post.published
                          ? "border-accent/35 bg-accent-soft text-accent"
                          : "border-border bg-paper-subtle text-ink-soft"
                      }`}
                    >
                      {post.published ? "Published" : "Draft"}
                    </span>
                    <span className="font-mono text-xs text-ink-soft">{post.date}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-semibold">
                    {post.title}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-3 font-mono text-xs text-ink-soft">
                    <span>{post.views} views</span>
                    <span>{post.likes} likes</span>
                    <span>{post.commentCount} comments</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {post.published && (
                  <Link
                    href={`/blog/${post.slug}/`}
                    target="_blank"
                    className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs text-ink-soft hover:border-accent/50 hover:text-ink"
                  >
                    <ExternalLink size={12} />
                    View
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => startEditPost(post)}
                  className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs text-ink-soft hover:border-accent/50 hover:text-ink"
                >
                  <Edit3 size={12} />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleTogglePublish(post)}
                  className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs text-ink-soft hover:border-accent/50 hover:text-ink"
                >
                  {post.published ? <EyeOff size={12} /> : <Check size={12} />}
                  {post.published ? "Unpublish" : "Publish"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDeletePost(post)}
                  className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs text-danger hover:border-danger"
                >
                  <Trash2 size={12} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Projects Tab */}
      {tab === "projects" && (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {projects.map((p) => (
            <div
              key={p.id}
              className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-paper-raised p-5"
            >
              <div className="flex flex-col gap-4 sm:flex-row">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.name}
                    className="aspect-[16/9] w-full shrink-0 rounded-lg border border-border object-cover sm:h-24 sm:w-40"
                  />
                ) : (
                  <div className="flex aspect-[16/9] w-full shrink-0 items-center justify-center rounded-lg border border-border bg-paper-subtle font-mono text-xs text-ink-soft sm:h-24 sm:w-40">
                    No image
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded border border-border bg-paper-subtle/60 px-2 py-0.5 font-mono text-[10px] text-ink-soft">
                      {p.category}
                    </span>
                    <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-ink-soft">
                      {p.status}
                    </span>
                    {p.featured && (
                      <span className="rounded-full border border-accent/35 bg-accent-soft px-2 py-0.5 font-mono text-[10px] text-accent">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="mt-1.5 font-display text-base font-semibold">{p.name}</h3>
                  <p className="mt-0.5 font-mono text-xs text-ink-soft">
                    {p.role} &middot; {p.period}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3">
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-accent/40 bg-accent-soft px-3 py-1.5 font-mono text-xs font-medium text-accent hover:bg-accent hover:text-accent-ink">
                  <ImagePlus size={12} />
                  <span>
                    {uploadingProjectId === p.id ? "Uploading..." : "Change Image"}
                  </span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    disabled={uploadingProjectId === p.id}
                    onChange={(e) => handleQuickProjectImageUpload(p, e)}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => startEditProject(p)}
                  className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs text-ink-soft hover:border-accent/50 hover:text-ink"
                >
                  <Edit3 size={12} />
                  Edit
                </button>
                <button
                  type="button"
                  onClick={() => handleDeleteProject(p)}
                  className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5 font-mono text-xs text-danger hover:border-danger"
                >
                  <Trash2 size={12} />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Project Editor Tab */}
      {tab === "project-editor" && (
        <form
          onSubmit={handleSaveProject}
          className="mt-6 rounded-xl border border-border bg-paper-raised p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <h2 className="font-display text-lg font-semibold">
              {editingProjectId ? `Edit Project: ${pName}` : "Create New Project"}
            </h2>
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={pFeatured}
                onChange={(e) => setPFeatured(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
              <span>Featured on Home</span>
            </label>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="text-ink-soft">Project Name</span>
              <input
                type="text"
                required
                value={pName}
                onChange={(e) => {
                  setPName(e.target.value);
                  if (!editingProjectId) setPSlug(slugify(e.target.value));
                }}
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
              />
            </label>
            <label className="block text-sm">
              <span className="text-ink-soft">Slug</span>
              <input
                type="text"
                required
                value={pSlug}
                onChange={(e) => setPSlug(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 font-mono text-sm outline-none focus:border-accent"
              />
            </label>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-4">
            <label className="block text-sm">
              <span className="text-ink-soft">Category</span>
              <input
                type="text"
                required
                value={pCategory}
                onChange={(e) => setPCategory(e.target.value)}
                placeholder="Products"
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
              />
            </label>
            <label className="block text-sm">
              <span className="text-ink-soft">Role</span>
              <input
                type="text"
                required
                value={pRole}
                onChange={(e) => setPRole(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
              />
            </label>
            <label className="block text-sm">
              <span className="text-ink-soft">Period</span>
              <input
                type="text"
                required
                value={pPeriod}
                onChange={(e) => setPPeriod(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
              />
            </label>
            <label className="block text-sm">
              <span className="text-ink-soft">Status</span>
              <input
                type="text"
                required
                value={pStatus}
                onChange={(e) => setPStatus(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
              />
            </label>
          </div>

          <label className="mt-5 block text-sm">
            <span className="text-ink-soft">Summary</span>
            <textarea
              required
              rows={2}
              value={pSummary}
              onChange={(e) => setPSummary(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
            />
          </label>

          <label className="mt-5 block text-sm">
            <span className="text-ink-soft">Detailed Description</span>
            <textarea
              rows={3}
              value={pDescription}
              onChange={(e) => setPDescription(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
            />
          </label>

          <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_auto]">
            <label className="block text-sm">
              <span className="text-ink-soft">Project Image URL (or upload to Neon S3)</span>
              <input
                type="text"
                value={pImage}
                onChange={(e) => setPImage(e.target.value)}
                placeholder="/api/media/projects/..."
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 font-mono text-xs outline-none focus:border-accent"
              />
            </label>
            <div className="flex items-end">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border bg-paper-subtle/60 px-4 py-2.5 text-sm font-medium hover:border-accent/50">
                <ImagePlus size={15} className="text-accent" />
                <span>{uploading ? "Uploading..." : "Upload Image"}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleEditorProjectImageUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {pImage && (
            <img
              src={pImage}
              alt={pName || "Project preview"}
              className="mt-4 h-32 w-56 rounded-lg border border-border object-cover"
            />
          )}

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="text-ink-soft">Tech Stack (comma-separated)</span>
              <input
                type="text"
                value={pTech}
                onChange={(e) => setPTech(e.target.value)}
                placeholder="Next.js, Django, PostgreSQL"
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
              />
            </label>
            <label className="block text-sm">
              <span className="text-ink-soft">Sort Order</span>
              <input
                type="number"
                value={pSortOrder}
                onChange={(e) => setPSortOrder(Number(e.target.value))}
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 font-mono text-sm outline-none focus:border-accent"
              />
            </label>
          </div>

          <label className="mt-5 block text-sm">
            <span className="text-ink-soft">Highlights (one per line)</span>
            <textarea
              rows={3}
              value={pHighlights}
              onChange={(e) => setPHighlights(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
            />
          </label>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="text-ink-soft">Live URL</span>
              <input
                type="url"
                value={pLiveUrl}
                onChange={(e) => setPLiveUrl(e.target.value)}
                placeholder="https://..."
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 font-mono text-xs outline-none focus:border-accent"
              />
            </label>
            <label className="block text-sm">
              <span className="text-ink-soft">GitHub URL</span>
              <input
                type="url"
                value={pGithubUrl}
                onChange={(e) => setPGithubUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 font-mono text-xs outline-none focus:border-accent"
              />
            </label>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {saving ? "Saving..." : editingProjectId ? "Update Project" : "Create Project"}
            </button>
            <button
              type="button"
              onClick={() => setTab("projects")}
              className="rounded-md border border-border px-4 py-2.5 text-sm text-ink-soft hover:text-ink"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Comments Tab */}
      {tab === "comments" && (
        <div className="mt-6 space-y-4">
          {comments.length === 0 ? (
            <div className="rounded-xl border border-border bg-paper-raised p-6 text-sm text-ink-soft">
              No comments yet.
            </div>
          ) : (
            comments.map((c) => (
              <div
                key={c.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-paper-raised p-5 sm:flex-row sm:items-start"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-sm font-semibold">{c.name}</span>
                    <span className="font-mono text-xs text-ink-soft">({c.email})</span>
                    <span
                      className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                        c.approved
                          ? "border-accent/35 bg-accent-soft text-accent"
                          : "border-border bg-paper-subtle text-ink-soft"
                      }`}
                    >
                      {c.approved ? "Visible" : "Hidden"}
                    </span>
                  </div>
                  <p className="mt-1 font-mono text-[11px] text-ink-soft">
                    On: {c.postTitle} &middot; {new Date(c.createdAt).toLocaleString()}
                  </p>
                  <p className="mt-2.5 whitespace-pre-wrap text-sm leading-relaxed text-ink-soft">
                    {c.comment}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleComment(c)}
                    className="rounded-md border border-border px-3 py-1.5 font-mono text-xs text-ink-soft hover:border-accent/50 hover:text-ink"
                  >
                    {c.approved ? "Hide" : "Approve"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteComment(c)}
                    className="rounded-md border border-border px-3 py-1.5 font-mono text-xs text-danger hover:border-danger"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Editor Tab */}
      {tab === "editor" && (
        <form
          onSubmit={handleSavePost}
          className="mt-6 rounded-xl border border-border bg-paper-raised p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            <h2 className="font-display text-lg font-semibold">
              {editingId ? "Edit Blog Post" : "Create New Blog Post"}
            </h2>
            <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="h-4 w-4 accent-[var(--accent)]"
              />
              <span>Published</span>
            </label>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="text-ink-soft">Title</span>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!slugEdited) setSlug(slugify(e.target.value));
                }}
                placeholder="Post title"
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
              />
            </label>

            <label className="block text-sm">
              <span className="text-ink-soft">Slug</span>
              <input
                type="text"
                required
                value={slug}
                onChange={(e) => {
                  setSlugEdited(true);
                  setSlug(slugify(e.target.value));
                }}
                placeholder="post-url-slug"
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 font-mono text-sm outline-none focus:border-accent"
              />
            </label>
          </div>

          <label className="mt-5 block text-sm">
            <span className="text-ink-soft">Excerpt</span>
            <textarea
              required
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Short summary for cards and SEO previews"
              className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
            />
          </label>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <label className="block text-sm">
              <span className="text-ink-soft">Tags (comma-separated)</span>
              <input
                type="text"
                value={tagsInput}
                onChange={(e) => setTagsInput(e.target.value)}
                placeholder="Security, AI, Backend"
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
              />
            </label>

            <label className="block text-sm">
              <span className="text-ink-soft">Author</span>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 outline-none focus:border-accent"
              />
            </label>

            <label className="block text-sm">
              <span className="text-ink-soft">Publish Date</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 font-mono text-sm outline-none focus:border-accent"
              />
            </label>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_auto]">
            <label className="block text-sm">
              <span className="text-ink-soft">Cover Image URL (or upload to Neon S3)</span>
              <input
                type="text"
                value={coverImage}
                onChange={(e) => setCoverImage(e.target.value)}
                placeholder="/api/media/blog/..."
                className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2.5 font-mono text-xs outline-none focus:border-accent"
              />
            </label>

            <div className="flex items-end">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-border bg-paper-subtle/60 px-4 py-2.5 text-sm font-medium hover:border-accent/50">
                <ImagePlus size={15} className="text-accent" />
                <span>{uploading ? "Uploading..." : "Upload Image"}</span>
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {coverImage && (
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <img
                src={coverImage}
                alt={coverAlt || "Cover preview"}
                className="h-24 w-44 rounded-lg border border-border object-cover"
              />
              <label className="block flex-1 text-sm">
                <span className="text-ink-soft">Cover Image Alt Text</span>
                <input
                  type="text"
                  value={coverAlt}
                  onChange={(e) => setCoverAlt(e.target.value)}
                  placeholder="Describe the cover image"
                  className="mt-1.5 w-full rounded-md border border-border bg-transparent px-3.5 py-2 outline-none focus:border-accent"
                />
              </label>
            </div>
          )}

          <div className="mt-6">
            <div className="flex items-center justify-between">
              <span className="text-sm text-ink-soft">Markdown Body</span>
              <button
                type="button"
                onClick={() => setPreviewMode((v) => !v)}
                className="font-mono text-xs text-accent hover:underline"
              >
                {previewMode ? "Switch to Write" : "Preview Markdown"}
              </button>
            </div>

            {previewMode ? (
              <div
                className="prose-content mt-2 min-h-[320px] rounded-lg border border-border bg-paper p-5"
                dangerouslySetInnerHTML={{
                  __html: marked.parse(body || "*Nothing to preview yet.*", {
                    async: false,
                  }) as string,
                }}
              />
            ) : (
              <textarea
                required
                rows={14}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write your article in Markdown..."
                className="mt-2 w-full rounded-md border border-border bg-transparent px-3.5 py-3 font-mono text-sm leading-relaxed outline-none focus:border-accent"
              />
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {saving ? "Saving..." : editingId ? "Update Post" : "Publish Post"}
            </button>
            <button
              type="button"
              onClick={() => setTab("posts")}
              className="rounded-md border border-border px-4 py-2.5 text-sm text-ink-soft hover:text-ink"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
