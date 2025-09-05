const form = document.getElementById("contact_form");

form.addEventListener("submit", function(event) {
  event.preventDefault(); 

  const name = document.getElementById("firstname_input").value.trim();
  const email = document.getElementById("email_input").value.trim();

  if (!name || !email) {
    Swal.fire({
      icon: 'error',
      title: 'Oops...',
      text: 'Please fill in all fields!',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true
    });
  } else {
    Swal.fire({
      icon: 'success',
      title: 'Message Sent!',
      text: 'Thanks for completing the form. We’ll be in touch soon!',
      toast: true,
      position: 'top-end',
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true
    });

    form.reset(); 
  }
});
