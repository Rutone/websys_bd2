import { FiFileText, FiImage, FiLink, FiVideo } from "react-icons/fi";

function decodeHtml(value) {
  return String(value || "")
    .replaceAll("&amp;", "&")
    .replaceAll("&quot;", '"')
    .replaceAll("&#39;", "'")
    .replaceAll("&lt;", "<")
    .replaceAll("&gt;", ">");
}

function extractLinks(content) {
  const source = decodeHtml(content);
  const links = [];
  const seen = new Set();
  const iframeRegex = /<iframe[^>]*\ssrc=["']([^"']+)["'][^>]*>/gi;
  const urlRegex = /https?:\/\/[^\s"'<>]+/gi;

  for (const match of source.matchAll(iframeRegex)) {
    if (!seen.has(match[1])) {
      seen.add(match[1]);
      links.push(match[1]);
    }
  }
  for (const match of source.matchAll(urlRegex)) {
    if (!seen.has(match[0])) {
      seen.add(match[0]);
      links.push(match[0]);
    }
  }
  return links;
}

function toEmbedUrl(url) {
  if (!url) return "";
  const watchMatch = url.match(/youtube\.com\/watch\?v=([^&]+)/i);
  if (watchMatch) return `https://www.youtube.com/embed/${watchMatch[1]}`;

  const shortMatch = url.match(/youtu\.be\/([^?&]+)/i);
  if (shortMatch) return `https://www.youtube.com/embed/${shortMatch[1]}`;

  if (/youtube\.com\/embed\//i.test(url)) return url;
  return "";
}

function parseStructuredContent(content) {
  try {
    const parsed = JSON.parse(content);
    if (parsed && parsed.kind === "team2-submission") return parsed;
  } catch {
    // Legacy submissions are plain strings.
  }
  return null;
}

function formatBytes(bytes) {
  if (!bytes) return "0 KB";
  const units = ["B", "KB", "MB", "GB"];
  let size = bytes;
  let unit = 0;
  while (size >= 1024 && unit < units.length - 1) {
    size /= 1024;
    unit += 1;
  }
  return `${size.toFixed(unit === 0 ? 0 : 1)} ${units[unit]}`;
}

function AttachmentLink({ icon: Icon, title, url, file }) {
  const href = url || file?.dataUrl;
  if (!href && !file) return null;

  return (
    <a
      href={href || "#"}
      target="_blank"
      rel="noreferrer"
      download={file?.name}
      className="flex items-center gap-3 rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm font-black text-blue-700 transition hover:bg-blue-50 hover:underline"
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0">
        <span className="block text-slate-950">{title}</span>
        <span className="block truncate text-xs font-semibold text-slate-500">
          {file ? `${file.name} (${formatBytes(file.size)})` : url}
        </span>
      </span>
    </a>
  );
}

function StructuredPreview({ data }) {
  const embedUrl = toEmbedUrl(data.youtubeUrl);

  return (
    <div className="space-y-4">
      {data.text && (
        <div className="rounded-2xl bg-blue-50 p-4">
          <div className="mb-2 flex items-center gap-2 text-sm font-black text-blue-700">
            <FiFileText className="h-4 w-4" />
            Текст хариулт
          </div>
          <p className="whitespace-pre-wrap text-sm font-medium leading-7 text-slate-700">{data.text}</p>
        </div>
      )}

      {embedUrl && (
        <div className="rounded-2xl border border-blue-100 bg-white p-3">
          <div className="mb-3 flex items-center gap-2 px-1 text-sm font-black text-blue-700">
            <FiVideo className="h-4 w-4" />
            YouTube видео
          </div>
          <iframe
            src={embedUrl}
            title="YouTube даалгаврын видео"
            className="h-64 w-full rounded-2xl border border-blue-100 bg-white"
            allowFullScreen
            loading="lazy"
          />
        </div>
      )}

      {(data.imageFile?.dataUrl || data.imageUrl) && (
        <div className="rounded-2xl border border-blue-100 bg-white p-3">
          <div className="mb-3 flex items-center gap-2 px-1 text-sm font-black text-blue-700">
            <FiImage className="h-4 w-4" />
            Зураг {data.imageFile?.name ? `- ${data.imageFile.name}` : ""}
          </div>
          <img
            src={data.imageFile?.dataUrl || data.imageUrl}
            alt="Даалгаврын зураг"
            className="max-h-80 w-full rounded-2xl border border-blue-100 object-contain"
          />
        </div>
      )}

      <AttachmentLink
        icon={FiLink}
        title="PPT/PDF/бусад файл"
        url={data.fileUrl}
        file={data.attachmentFile || data.file}
      />
    </div>
  );
}

export default function ContentPreview({ content }) {
  const structured = parseStructuredContent(content);
  if (structured) return <StructuredPreview data={structured} />;

  const links = extractLinks(content);
  const plain = decodeHtml(content).replace(/<[^>]+>/g, "").trim();

  return (
    <div className="space-y-3">
      {plain && (
        <p className="whitespace-pre-wrap rounded-2xl bg-blue-50 p-4 text-sm font-medium leading-7 text-slate-700">
          {plain}
        </p>
      )}

      {links.map((url) => {
        const embed = toEmbedUrl(url);
        return (
          <div key={url} className="space-y-2">
            <a
              href={url}
              target="_blank"
              rel="noreferrer"
              className="block break-all rounded-2xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue-700 hover:underline"
            >
              {url}
            </a>
            {embed && (
              <iframe
                src={embed}
                title={url}
                className="h-56 w-full rounded-2xl border border-blue-100 bg-white"
                allowFullScreen
                loading="lazy"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
