type Props = {
  quality: number
  onQualityChange: (val: number) => void
  onCompress: () => void
  onReset: () => void
  loading: boolean
}

export function Controls({ quality, onQualityChange, onCompress, onReset, loading }: Props) {
  return (
    <div className="controls">
      <div className="quality-control">
        <label>Quality: {Math.round(quality * 100)}%</label>
        <input
          type="range"
          min="0.1"
          max="1"
          step="0.05"
          value={quality}
          onChange={(e) => onQualityChange(Number(e.target.value))}
        />
        <div className="quality-labels">
          <span>Smaller</span>
          <span>Better</span>
        </div>
      </div>

      <div className="actions">
        <button className="primary" onClick={onCompress} disabled={loading}>
          {loading? 'Compressing...' : 'Compress'}
        </button>
        <button className="secondary" onClick={onReset}>
          New Image
        </button>
      </div>
    </div>
  )
}