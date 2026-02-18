document.getElementById("feedbackForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const popup = document.getElementById("successMsg");
  popup.classList.add("show");
  setTimeout(() => {
    popup.classList.remove("show");
  }, 2000);

  const feedback = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    role: document.getElementById("role").value,
    category: document.getElementById("category").value,
    rating: document.getElementById("rating").value,
    message: document.getElementById("message").value,
    contactBack: document.getElementById("contactBack").checked,
    time: new Date().toLocaleString()
  };

  fetch("http://localhost:5000/feedback", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(feedback)
  })
  .then(res => {
    if(res.ok){
      document.getElementById("feedbackForm").reset();
    } else {
      alert("Error submitting feedback");
    }
  })
  .catch(err => {
    alert("Server not running or network error");
    console.error(err);
  });
});
