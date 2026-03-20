document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const toast = document.getElementById('success-toast');
  const srAnnouncer = document.getElementById('sr-announcer');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    let firstInvalidInput = null;

    const setError = (elementId, condition) => {
      const input = document.getElementById(elementId);
      const group = input.closest('.input-group') || input.closest('.checkbox-group');
      
      if (condition) {
        group.classList.add('error');
        input.setAttribute('aria-invalid', 'true');
        isValid = false;
        if (!firstInvalidInput) firstInvalidInput = input;
      } else {
        group.classList.remove('error');
        input.removeAttribute('aria-invalid');
      }
    };

    const getVal = (id) => document.getElementById(id).value.trim();

    srAnnouncer.textContent = '';

    setError('first-name', getVal('first-name') === '');
    setError('last-name', getVal('last-name') === '');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setError('email', !emailRegex.test(getVal('email')));

    const queryGroup = document.querySelector('.query-fieldset');
    const queryChecked = document.querySelector('input[name="queryType"]:checked');
    if (!queryChecked) {
      queryGroup.classList.add('error');
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = document.getElementById('general-enquiry');
    } else {
      queryGroup.classList.remove('error');
    }

    setError('message', getVal('message') === '');

    const consentInput = document.getElementById('consent');
    const consentGroup = consentInput.closest('.input-group');
    if (!consentInput.checked) {
      consentGroup.classList.add('error');
      consentInput.setAttribute('aria-invalid', 'true');
      isValid = false;
      if (!firstInvalidInput) firstInvalidInput = consentInput;
    } else {
      consentGroup.classList.remove('error');
      consentInput.removeAttribute('aria-invalid');
    }

    if (isValid) {
      srAnnouncer.textContent = 'Form submitted successfully. We will be in touch soon!';
      
      toast.classList.add('show');
      toast.setAttribute('aria-hidden', 'false');
      
      form.reset();
      document.querySelectorAll('.input-group').forEach(group => group.classList.remove('error'));

      setTimeout(() => {
        toast.classList.remove('show');
        toast.setAttribute('aria-hidden', 'true');
      }, 5000);
    } else {
      srAnnouncer.textContent = 'Form submission failed. Please correct the errors in the form.';
      if (firstInvalidInput) {
        firstInvalidInput.focus();
      }
    }
  });
});