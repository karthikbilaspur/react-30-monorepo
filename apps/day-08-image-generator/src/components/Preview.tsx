import type { ImageData } from '../App'

type Props = {
  original: ImageData
  compressed: ImageData | null
  savings: number
  onDownload: () => void
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return bytes + ' B'
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
  return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
}

export function Preview({ original, compressed, savings, onDownload }: Props) {
  return (
    <div className="preview-grid">
      <div className="preview-card">
        <h3>Original</h3>
        <img src={original.url} alt="Original" />
        <div className="meta">{formatBytes(original.size)}</div>
      </div>

      {compressed && (
        <div className="preview-card">
          <h3>Compressed</h3>
          <img src={compressed.url} alt="Compressed" />
          <div className="meta">
            {formatBytes(compressed.size)}
            <span className="savings">-{savings}%</span>
          </div>
          <button onClick={onDownload}>Download</button>
        </div>
      )}
    </div>
  )
}