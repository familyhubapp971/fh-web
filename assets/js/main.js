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
var shareBtn = document.getElementById('share');
var shareStatus = document.getElementById('share-status');
var closeBtn = document.getElementById('confirm-close');

// A CDN caches this file and the HTML independently, so a visitor can get
// this script from one deploy and the markup from another. When that
// happens an element referenced here may not exist. Check before wiring
// anything up: an uncaught error here stops the whole file, and a form
// with no submit handler quietly falls back to a native GET, which posts
// the address into the URL bar and captures nothing.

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

// Dismissing brings the form back rather than leaving a gap, so a second
// person in the household can add their address, and the page returns to
// the height it had before submitting.
function dismissConfirmation() {
  confirmBox.hidden = true;
  if (shareStatus) shareStatus.textContent = '';
  form.hidden = false;
  form.reset();
  if (status) {
    status.textContent = '';
    status.className = 'status';
  }
  input.focus();
}

if (form && input && button && status) {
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
}

// Share sheet on phones, clipboard everywhere else. Both can be refused
// (permission denied, or the user dismissing the sheet), so neither path
// is allowed to leave the button looking broken.
if (shareBtn && shareStatus) {
  shareBtn.addEventListener('click', function () {
    var share = {
      title: 'FamilyHub',
      text: 'Your whole family, finally in sync. I just joined the early access list.',
      url: 'https://fhapp.co/',
    };

    if (navigator.share) {
      navigator.share(share).catch(function () {
        /* Dismissing the share sheet is a normal choice, not an error. */
      });
      return;
    }

    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(share.url)
        .then(function () {
          shareStatus.textContent = 'Link copied. Thank you.';
        })
        .catch(function () {
          shareStatus.textContent = 'Copy this link: ' + share.url;
        });
      return;
    }

    shareStatus.textContent = 'Copy this link: ' + share.url;
  });
}

if (closeBtn && confirmBox && form && input) {
  closeBtn.addEventListener('click', dismissConfirmation);

  confirmBox.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') dismissConfirmation();
  });
}
