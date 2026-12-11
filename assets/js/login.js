/* Demo sign-in: records which portal the visitor signed in to (this browser tab only),
   then opens that portal. Preview only — real access control must be enforced server-side. */
(function () {
  var role = document.body.getAttribute("data-login");
  var form = document.querySelector("form[data-signin]");
  if (!form) return;
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    sessionStorage.setItem("sv-auth", role);
    location.href = "app.html?role=" + role;
  });
})();
