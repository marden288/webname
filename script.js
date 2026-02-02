// Contact Form - Send via mailto with user inputs
function sendEmail(event) {
  event.preventDefault(); // Prevent default form submit

  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    alert('Please fill in all fields!');
    return false;
  }

  const subject = encodeURIComponent(`Portfolio Message from ${name}`);
  const body = encodeURIComponent(
    `Hi Marden,\n\n` +
    `Name: ${name}\n` +
    `Email: ${email}\n\n` +
    `Message:\n${message}\n\n` +
    `Best regards,\n${name}`
  );

  const mailtoLink = `mailto:hello@marden.dev?subject=${subject}&body=${body}`;
  window.location.href = mailtoLink;

  // Optional: Clear form after "send"
  document.getElementById('contactForm').reset();
  alert('Opening your email app... Thank you!');

  return false;
}