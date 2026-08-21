// Where the email goes. Paste a form endpoint (Formspree, Buttondown,
// Mailchimp) here and the page posts to it. Left empty, the form opens
// the visitor's mail client instead, so the page works on day one.
var FORM_ENDPOINT = 'https://formspree.io/f/mkjwenge';
var FALLBACK_EMAIL = 'hello@fhapp.co';

var form = document.getElementById('signup');
var input = document.getElementById('email');
var button = document.getElementById('submit');
var status = document.getElementById('status');
var confirmBox = document.getElementById('confirm');
var confirmEmail = document.getElementById('confirm-email');

function say(message, kind) {
  status.textContent = message;
  status.className = 'status ' + kind;
}

// Replace the form with the confirmation card, then move focus to it so
// screen readers announce the result rather than leaving the user on a
// control that has vanished.
function showConfirmation(email) {
  confirmEmail.textContent = email;
  form.hidden = true;
  confirmBox.hidden = false;
  confirmBox.focus();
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
      showConfirmation(email);
    })
    .catch(function () {
      say('That did not send. Try again, or email ' + FALLBACK_EMAIL + '.', 'err');
    })
    .then(function () {
      button.disabled = false;
    });
});
