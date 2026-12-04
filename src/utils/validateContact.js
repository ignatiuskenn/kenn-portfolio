// Pure validation logic for the Contact form fields (returns an object of error messages by field)

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values) {
  const errors = {};
  const name = (values.name || '').trim();
  const email = (values.email || '').trim();
  const message = (values.message || '').trim();

  if (!name) {
    errors.name = 'Please enter your name.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address (for example, name@company.com).';
  }

  if (!message) {
    errors.message = 'Please include a short message.';
  } else if (message.length < 10) {
    errors.message = 'Please write at least 10 characters so I know how to help.';
  }

  return errors;
}
