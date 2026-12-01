'use strict';

const pushNotification = (posTop, posRight, title, description, type) => {

  const wrapper  = document.createElement('div');
  wrapper.classList.add('notification', type); 

  wrapper.style.top = `${posTop}px`; 
  wrapper.style.right = `${posRight}px`;


  const heading = document.createElement('h2');
  heading.classList.add('title');
  heading.textContent = title;

  const bodyText = document.createElement('p');
  bodyText.textContent = description;

  wrapper.append(heading, bodyText);
  document.body.append(wrapper);

  setTimeout(() => {
      wrapper.style.visibility = 'hidden'; 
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
