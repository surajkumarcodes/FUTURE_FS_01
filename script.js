const contactForm = document.getElementById("contactForm");
const responseMsg = document.getElementById("responseMsg");
const submitBtn = contactForm.querySelector("button[type='submit']");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  submitBtn.disabled = true;
  submitBtn.innerHTML = `<span class="spinner"></span> Sending...`;

  const formData = {
    name: contactForm.name.value.trim(),
    email: contactForm.email.value.trim(),
    message: contactForm.message.value.trim()
  };

  try {
    const res = await fetch("http://localhost:5000/contact", {   // ✅ same route as backend
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const data = await res.json();

    if (res.ok) {
      responseMsg.textContent = data.message;
      responseMsg.style.color = "green";
      setTimeout(() => contactForm.reset(), 1000);
    } else {
      responseMsg.textContent = data.message;
      responseMsg.style.color = "red";
    }
  } catch (err) {
    responseMsg.textContent = "⚠️ Server not responding!";
    responseMsg.style.color = "red";
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = "Send";
  }
});
