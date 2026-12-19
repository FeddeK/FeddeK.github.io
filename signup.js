// Mailing-list form (Kit form 10355434). The form posts straight to Kit;
// Kit then sends people back to https://studiocisko.com/?joined#list
// (set under the form's settings in Kit: after subscribing, redirect to URL).
document.querySelectorAll('.signup-form').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    if (form.getAttribute('action')) return;
    e.preventDefault();
    var note = form.parentNode.querySelector('.signup-small');
    if (note) note.textContent = 'Almost ready: the list opens in a day or two. Check back soon!';
  });
});

// Back from Kit: say what happens next, then tidy the address bar.
if (/[?&]joined\b/.test(location.search)) {
  document.querySelectorAll('.signup-form').forEach(function (form) {
    var note = form.parentNode.querySelector('.signup-small');
    if (note) note.textContent = "You're nearly on the list: check your inbox and click the link to confirm.";
  });
  if (history.replaceState) history.replaceState(null, '', location.pathname + location.hash);
}
