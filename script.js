// The record only turns when the visitor also has a way to stop it.
const record = document.querySelector('.tilt');
const button = document.querySelector('.deck button');

button.hidden = false;
record.classList.add('spin');
button.addEventListener('click', () => {
  button.textContent = record.classList.toggle('spin') ? 'Stop the record' : 'Play the record';
});
