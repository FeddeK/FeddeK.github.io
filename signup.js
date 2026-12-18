// Mailing-list form: until the Kit form URL is in the form's action, a
// click shows a note instead of sending the address nowhere.
document.querySelectorAll('.signup-form').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    if (form.getAttribute('action')) return;
    e.preventDefault();
    var note = form.parentNode.querySelector('.signup-small');
    if (note) note.textContent = 'Almost ready: the list opens in a day or two. Check back soon!';
  });
});
