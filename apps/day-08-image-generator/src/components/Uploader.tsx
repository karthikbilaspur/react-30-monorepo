import { useRef } from 'react'

type Props = {
  onUpload: (file: File) => void
}

export function Uploader({ onUpload }: Props) {
  const inputRef = useRef<HTMLInputElement>(null)

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file?.type.startsWith('image/')) onUpload(file)
  }

  return (
    <div
      className="uploader"
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={(e) => e.target.files?.[0] && onUpload(e.target.files[0])}
        hidden
      />
      <div className="upload-icon">📁</div>
      <p><strong>Click to upload</strong> or drag and drop</p>
      <span>PNG, JPG up to 10MB</span>
    </div>
  )
}