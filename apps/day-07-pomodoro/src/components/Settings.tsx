type Props = {
  work: number
  breakTime: number
  longBreak: number
  onWorkChange: (val: number) => void
  onBreakChange: (val: number) => void
  onLongBreakChange: (val: number) => void
}

export function Settings({ 
  work, breakTime, longBreak, 
  onWorkChange, onBreakChange, onLongBreakChange 
}: Props) {
  return (
    <div className="settings">
      <h3>Settings</h3>
      <div className="setting-row">
        <label>Work</label>
        <input 
          type="number" 
          min="1" 
          max="60"
          value={work} 
          onChange={e => onWorkChange(Number(e.target.value))}
        />
      </div>
      <div className="setting-row">
        <label>Break</label>
        <input 
          type="number" 
          min="1" 
          max="30"
          value={breakTime} 
          onChange={e => onBreakChange(Number(e.target.value))}
        />
      </div>
      <div className="setting-row">
        <label>Long Break</label>
        <input 
          type="number" 
          min="1" 
          max="60"
          value={longBreak} 
          onChange={e => onLongBreakChange(Number(e.target.value))}
        />
      </div>
    </div>
  )
}