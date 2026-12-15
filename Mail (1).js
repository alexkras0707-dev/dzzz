function sendMail() {
  var body =
    "User Name: " +
    document.getElementById("username").value +
    "%0D%0AEmail: " +
    document.getElementById("email").value;
  window.location.href =
    "mailto:rfunn2021@gmail.com?subject=Happy New Year&body=" + body;
}
