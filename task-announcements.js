async function loadTaskAnnouncements() {
  const status = document.getElementById('task-announcements-status');
  const list = document.getElementById('task-announcements-list');

  try {
    const response = await fetch('./tasks.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error('Task file could not be loaded');

    const tasks = await response.json();
    if (!Array.isArray(tasks) || !tasks.every(task =>
      typeof task?.title === 'string' && task.title.trim() &&
      (task.details === undefined || typeof task.details === 'string')
    )) {
      throw new Error('Invalid task file');
    }

    if (tasks.length === 0) {
      status.textContent = 'No tasks announced yet.';
      return;
    }

    const items = tasks.map(({ title, details }) => {
      const item = document.createElement('li');
      const heading = document.createElement('strong');
      heading.textContent = title;
      item.append(heading);
      if (details) {
        const description = document.createElement('p');
        description.textContent = details;
        item.append(description);
      }
      return item;
    });

    list.append(...items);
    list.hidden = false;
    status.textContent = '';
  } catch {
    status.textContent = 'Task announcements are temporarily unavailable.';
  }
}

loadTaskAnnouncements();
