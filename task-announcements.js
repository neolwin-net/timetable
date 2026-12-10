async function loadTaskAnnouncements() {
  const status = document.getElementById('task-announcements-status');
  const table = document.getElementById('task-announcements-table');
  const list = document.getElementById('task-announcements-list');

  try {
    const response = await fetch('./tasks.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error('Task file could not be loaded');

    const tasks = await response.json();
    if (!Array.isArray(tasks) || !tasks.every(task =>
      typeof task?.title === 'string' && task.title.trim() &&
      typeof task.subject === 'string' && task.subject.trim() &&
      typeof task.dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate) &&
      Number.isFinite(Date.parse(task.dueDate)) &&
      new Date(task.dueDate).toISOString().slice(0, 10) === task.dueDate
    )) {
      throw new Error('Invalid task file');
    }

    if (tasks.length === 0) {
      status.textContent = 'No tasks announced yet.';
      return;
    }

    const dateFormat = new Intl.DateTimeFormat('en-GB', {
      day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC'
    });
    const sortedTasks = tasks.toSorted((first, second) => first.dueDate.localeCompare(second.dueDate));
    sortedTasks.forEach(({ title, subject, dueDate }) => {
      const row = list.insertRow();
      const titleCell = row.insertCell();
      titleCell.textContent = title;
      row.insertCell().textContent = subject;

      const date = document.createElement('time');
      date.dateTime = dueDate;
      date.textContent = dateFormat.format(new Date(dueDate));
      row.insertCell().append(date);

      for (const cell of row.cells) {
        cell.style.padding = '10px 12px';
        cell.style.borderTop = '1px solid var(--border)';
      }
    });

    table.hidden = false;
    status.textContent = '';
  } catch {
    status.textContent = 'Task announcements are temporarily unavailable.';
  }
}

loadTaskAnnouncements();
