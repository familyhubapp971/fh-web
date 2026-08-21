// Where the email goes. Paste a form endpoint (Formspree, Buttondown,
// Mailchimp) here and the page posts to it. Left empty, the form opens
// the visitor's mail client instead, so the page works on day one.
var FORM_ENDPOINT = 'https://formspree.io/f/mkjwenge';
var FALLBACK_EMAIL = 'hello@fhapp.co';

var form = document.getElementById('signup');
var input = document.getElementById('email');
var button = document.getElementById('submit');
var status = document.getElementById('status');

document.getElementById('jump').addEventListener('click', function () {
  input.scrollIntoView({ behavior: 'smooth', block: 'center' });
  input.focus({ preventScroll: true });
});

function say(message, kind) {
  status.textContent = message;
  status.className = 'status ' + kind;
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  var email = input.value.trim();

  if (!email || !input.checkValidity()) {
    say('That email does not look right. Mind checking it?', 'err');
    input.focus();
    return;
  }

  if (!FORM_ENDPOINT) {
    window.location.href =
      'mailto:' +
      FALLBACK_EMAIL +
      '?subject=' +
      encodeURIComponent('Early access please') +
      '&body=' +
      encodeURIComponent('Add me to the FamilyHub list: ' + email);
    say('Opening your email app so you can send it over.', 'ok');
    return;
  }

  button.disabled = true;
  say('Sending...', 'ok');

  fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ email: email }),
  })
    .then(function (response) {
      if (!response.ok) throw new Error('bad status');
      form.reset();
      say('You are on the list. We will be in touch.', 'ok');
    })
    .catch(function () {
      say('That did not send. Try again, or email ' + FALLBACK_EMAIL + '.', 'err');
    })
    .then(function () {
      button.disabled = false;
    });
});
