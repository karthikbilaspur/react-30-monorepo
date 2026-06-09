type Props = {
  content: string
}

// Simple markdown to HTML - swap with marked.js or remark later
function parseMarkdown(text: string): string {
  return text
   .replace(/^# (.*$)/gim, '<h1>$1</h1>')
   .replace(/^## (.*$)/gim, '<h2>$1</h2>')
   .replace(/^### (.*$)/gim, '<h3>$1</h3>')
   .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
   .replace(/\*(.*?)\*/gim, '<em>$1</em>')
   .replace(/^- (.*$)/gim, '<li>$1</li>')
   .replace(/(<li>.*<\/li>)/gims, '<ul>$1</ul>')
   .replace(/\n/gim, '<br>')
}

export function Preview({ content }: Props) {
  return (
    <div className="preview">
      <div
        className="preview-content"
        dangerouslySetInnerHTML={{ __html: parseMarkdown(content) || '<p class="placeholder">Preview</p>' }}
      />
    </div>
  )
}