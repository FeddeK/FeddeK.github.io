// Mailing-list form (Kit form 10355434).
//
// The address is sent to Kit in the background, so the page stays where it is
// and the note under the form says what happens next. If that can't be done
// (an old browser, Kit not answering), the form is sent the normal way and Kit
// sends people back to /?joined#list, where the same note is shown.
// After the confirm link in Kit's email, Kit can send people to
// /?confirmed#list (set in Kit), which shows "You're on the list".

function signupNote(form, text) {
  var note = form.parentNode.querySelector('.signup-small');
  if (note) note.textContent = text;
}

document.querySelectorAll('.signup-form').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    var action = form.getAttribute('action');
    if (!action) {
      e.preventDefault();
      signupNote(form, 'Almost ready: the list opens in a day or two. Check back soon!');
      return;
    }
    if (!window.fetch || !window.FormData) return; // send it the normal way
    e.preventDefault();

    var button = form.querySelector('button');
    var input = form.querySelector('input[type=email]');
    if (button) button.disabled = true;
    signupNote(form, 'Sending...');

    fetch(action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (data) {
          return { ok: res.ok, data: data };
        });
      })
      .then(function (r) {
        if (button) button.disabled = false;
        if (r.ok && r.data.status !== 'failed') {
          if (input) input.value = '';
          signupNote(form, "Almost there: check your inbox and click the link to confirm.");
        } else {
          var msgs = r.data.errors && r.data.errors.messages;
          signupNote(form, msgs && msgs.length ? msgs.join(' ') : 'That didn\'t work. Check the address and try again.');
        }
      })
      .catch(function () {
        // Couldn't reach Kit from the page: send the form the normal way
        if (button) button.disabled = false;
        form.submit();
      });
  });
});

// Back from Kit (the normal way, or after confirming): say so, then tidy the
// address bar and scroll to the sign-up box.
(function () {
  var q = location.search;
  var text = null;
  if (/[?&]confirmed\b/.test(q)) text = "You're on the list. Thanks!";
  else if (/[?&]joined\b/.test(q)) text = "Almost there: check your inbox and click the link to confirm.";
  if (!text) return;
  document.querySelectorAll('.signup-form').forEach(function (form) { signupNote(form, text); });
  if (history.replaceState) history.replaceState(null, '', location.pathname + '#list');
  var box = document.getElementById('list');
  if (box) box.scrollIntoView();
})();
