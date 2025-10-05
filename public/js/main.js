document.getElementById("contactForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = {
    name: e.target.name.value,
    email: e.target.email.value,
    message: e.target.message.value
  };

  try {
    const res = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    const text = await res.text();
    document.getElementById("responseMessage").innerText = text;
    e.target.reset();
  } catch (err) {
    document.getElementById("responseMessage").innerText = "❌ Failed to send message!";
  }
});
