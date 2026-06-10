* { box-sizing: border-box; margin: 0; padding: 0; }

.app {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: system-ui, sans-serif;
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.calendar-header h1 {
  font-size: 1.75rem;
}

.calendar-controls {
  display: flex;
  gap: 0.5rem;
}

.calendar-controls button {
  padding: 8px 16px;
  border: 2px solid #ddd;
  background: white;
  border-radius: 8px;
  cursor: pointer;
  font-size: 14px;
}

.calendar-controls button:hover {
  border-color: #1db954;
}

.calendar {
  border: 1px solid #ddd;
  border-radius: 12px;
  overflow: hidden;
}

.weekdays {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  background: #f8f8f8;
  border-bottom: 1px solid #ddd;
}

.weekdays div {
  padding: 12px;
  text-align: center;
  font-weight: 600;
  font-size: 0.875rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
}

.day-cell {
  min-height: 120px;
  border-right: 1px solid #eee;
  border-bottom: 1px solid #eee;
  padding: 8px;
  cursor: pointer;
  transition: background 0.1s;
}

.day-cell:hover {
  background: #f9f9f9;
}

.day-cell.other-month {
  background: #fafafa;
  color: #aaa;
}

.day-cell.today.day-number {
  background: #1db954;
  color: white;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.day-number {
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 4px;
}

.events {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.event {
  font-size: 0.75rem;
  padding: 2px 6px;
  border-radius: 4px;
  color: white;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
}

.event:hover {
  opacity: 0.8;
}

.event-more {
  font-size: 0.7rem;
  color: #666;
  padding: 2px 6px;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
}

.modal {
  background: white;
  border-radius: 12px;
  max-width: 500px;
  width: 100%;
  position: relative;
}

.close {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(0,0,0,0.5);
  color: white;
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  font-size: 24px;
  cursor: pointer;
}

.modal-content {
  padding: 2rem;
}

.modal-content h2 {
  margin-bottom: 1.5rem;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.form input,.form textarea {
  width: 100%;
  padding: 12px;
  border: 2px solid #ddd;
  border-radius: 8px;
  font-size: 16px;
  font-family: inherit;
}

.form input:focus,.form textarea:focus {
  outline: none;
  border-color: #1db954;
}

.colors {
  display: flex;
  gap: 0.5rem;
}

.color-dot {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 3px solid transparent;
  cursor: pointer;
}

.color-dot.selected {
  border-color: #000;
}

.actions {
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
  margin-top: 0.5rem;
}

.actions button {
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
}

.actions.save {
  background: #1db954;
  color: white;
}

.actions.delete {
  background: #e50914;
  color: white;
}

@media (max-width: 768px) {
.day-cell {
    min-height: 80px;
  }
.event {
    font-size: 0.65rem;
  }
}

@media (prefers-color-scheme: dark) {
  body { background: #0f0f0f; color: white; }
.calendar { border-color: #333; }
.weekdays { background: #1a1a1a; border-color: #333; }
.day-cell { border-color: #222; }
.day-cell:hover { background: #1a1a1a; }
.day-cell.other-month { background: #0a0a0a; }
.modal { background: #1a1a1a; }
.form input,.form textarea { background: #0f0f0f; border-color: #333; color: white; }
.calendar-controls button { background: #1a1a1a; border-color: #333; color: white; }
}