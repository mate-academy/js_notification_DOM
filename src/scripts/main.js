'use strict';

const pushNotification = (posTop, posRight, title, description, type) => {
  const blockElement = document.createElement('div');
  const titleElement = document.createElement('h2');
  const descriptionElement = document.createElement('p');

  blockElement.setAttribute('class', `notification ${type}`);
  titleElement.setAttribute('class', 'title');

  blockElement.style.width = 'fit-content';
  blockElement.style.height = 'fit-content';
  blockElement.style.top = `${posTop}px`;
  blockElement.style.right = `${posRight}px`;

  titleElement.textContent = `${title}`;
  descriptionElement.textContent = `${description}`;

  document.body.append(blockElement);

  blockElement.append(titleElement);
  blockElement.append(descriptionElement);

  setTimeout(() => {
    blockElement.style.visibility = 'hidden';
  }, 2000);
};

pushNotification(
  10,
  10,
  'Title of Success message',
  'Message example.\n ' + 'Notification should contain title and description.',
  'success',
);

pushNotification(
  150,
  10,
  'Title of Error message',
  'Message example.\n ' + 'Notification should contain title and description.',
  'error',
);

pushNotification(
  290,
  10,
  'Title of Warning message',
  'Message example.\n ' + 'Notification should contain title and description.',
  'warning',
);
