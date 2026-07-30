const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showFieldError(formMessage, input, text) {
  formMessage.textContent = text;
  formMessage.classList.remove("hidden");
  formMessage.classList.remove("text-green-600");
  formMessage.classList.add("text-red-600");

  input.classList.add("border-red-500");
  input.focus();
}

export function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const subject = document.getElementById("subject");
  const message = document.getElementById("message");
  const formMessage = document.getElementById("form-message");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    [name, email, subject, message].forEach((input) => input.classList.remove("border-red-500"));
    formMessage.classList.add("hidden");
    formMessage.classList.remove("text-red-600", "text-green-600");

    if (name.value.trim() === "") {
      return showFieldError(formMessage, name, "Please enter your name.");
    }

    if (!EMAIL_PATTERN.test(email.value.trim())) {
      return showFieldError(formMessage, email, "Please enter a valid email address.");
    }

    if (subject.value.trim() === "") {
      return showFieldError(formMessage, subject, "Please enter a subject.");
    }

    if (message.value.trim() === "") {
      return showFieldError(formMessage, message, "Please enter your message.");
    }

    formMessage.textContent = "Thank you! Your message has been sent successfully.";
    formMessage.classList.remove("hidden", "text-red-600");
    formMessage.classList.add("text-green-600");

    form.reset();
  });
}
