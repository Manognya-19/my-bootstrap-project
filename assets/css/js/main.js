// small helpers: set year and form validation + simple client alert
document.addEventListener('DOMContentLoaded', function () {
  // set year
  const y = new Date().getFullYear();
  document.getElementById('year')?.textContent = y;
  document.getElementById('year-about')?.textContent = y;
  document.getElementById('year-contact')?.textContent = y;

  // Bootstrap form validation
  var forms = document.querySelectorAll('.needs-validation');
  Array.prototype.slice.call(forms).forEach(function (form) {
    form.addEventListener('submit', function (event) {
      const alertBox = document.getElementById('formAlert');
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
        form.classList.add('was-validated');
        if (alertBox) {
          alertBox.innerHTML = '<div class="alert alert-danger">Please complete required fields.</div>';
        }
      } else {
        // if using Formspree or similar, allow default submit. Otherwise show friendly message:
        if (alertBox) {
          alertBox.innerHTML = '<div class="alert alert-success">Thanks — your message is being sent.</div>';
        }
        // Allow form to submit normally to action URL (if configured).
      }
    }, false);
  });
});

document.querySelectorAll('.view-btn').forEach(btn => {
  btn.addEventListener('click', e => {
    e.preventDefault(); // <- this will block navigation
  });
});
