type Props = {
  text: string
  size: number
  onTextChange: (value: string) => void
  onSizeChange: (value: number) => void
}

export function QrInput({ text, size, onTextChange, onSizeChange }: Props) {
  return (
    <div className="input-panel">
      <div className="field">
        <label>Text or URL</label>
        <textarea
          value={text}
          onChange={(e) => onTextChange(e.target.value)}
          placeholder="Enter text, URL, email, phone..."
          rows={3}
        />
      </div>

      <div className="field">
        <label>Size: {size}px</label>
        <input
          type="range"
          min="128"
          max="400"
          step="8"
          value={size}
          onChange={(e) => onSizeChange(Number(e.target.value))}
        />
      </div>
    </div>
  )
}