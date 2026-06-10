type Props = {
  text: string
  size: number
}

export function QrDisplay({ text, size }: Props) {
  const qrUrl = text
    ? `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(text)}`
    : ''

  const downloadQr = () => {
    if (!qrUrl) return
    const a = document.createElement('a')
    a.href = qrUrl
    a.download = 'qrcode.png'
    a.click()
  }

  return (
    <div className="qr-panel">
      {text ? (
        <>
          <div className="qr-box" style={{ width: size, height: size }}>
            <img src={qrUrl} alt="Generated QR Code" width={size} height={size} />
          </div>
          <button onClick={downloadQr}>Download PNG</button>
        </>
      ) : (
        <div className="empty">Enter text to generate QR code</div>
      )}
    </div>
  )
}