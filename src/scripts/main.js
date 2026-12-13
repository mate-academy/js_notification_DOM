'use strict';

const pushNotification = (posTop, posRight, title, description, type) => {
  // write code here
  const notification = document.createElement('div');

  notification.classList.add('notification', type);
  notification.style.top = `${posTop}px`;
  notification.style.right = `${posRight}px`;

  const header = document.createElement('h2');

  header.textContent = title;
  header.className = 'title';

  const desc = document.createElement('p');

  (description[0].toUpperCase() + description.slice(1))
    .split('\n')
    .forEach((line) => {
      const lineDiv = document.createElement('div');

      lineDiv.append(line);
      desc.append(lineDiv);
    });

  notification.append(header, desc);

  document.body.append(notification);

  setTimeout(() => {
    notification.style.display = 'none';
  }, 2000);
};

pushNotification(
  10,
  10,
  'Title of Success notification',
  'notification example.\n ' +
    'Notification should contain title and description.',
  'success',
);

pushNotification(
  150,
  10,
  'Title of Error notification',
  'notification example.\n ' +
    'Notification should contain title and description.',
  'error',
);

pushNotification(
  290,
  10,
  'Title of Warning notification',
  'notification example.\n ' +
    'Notification should contain title and description.',
  'warning',
);
