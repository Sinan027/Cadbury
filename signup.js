  //  menu
    const mobileMenu = document.getElementById("mobileMenu");
    const openMenu = document.getElementById("openMenu");
    const closeMenu = document.getElementById("closeMenu");

    function openMobileMenu(){
      mobileMenu.classList.add("show");
      mobileMenu.setAttribute("aria-hidden","false");
      document.body.style.overflow = "hidden";
    }

    function closeMobileMenu(){
      mobileMenu.classList.remove("show");
      mobileMenu.setAttribute("aria-hidden","true");
      document.body.style.overflow = "";
    }

    openMenu.addEventListener("click", openMobileMenu);
    closeMenu.addEventListener("click", closeMobileMenu);

    document.addEventListener("keydown", (e) => {
      if(e.key === "Escape") closeMobileMenu();
    });

    // Signup validation
    document.getElementById("signupForm").addEventListener("submit", function (e) {
      e.preventDefault();
      const email = document.getElementById("email").value;
      const password = document.getElementById("password").value;

      if (password.length < 6) {
        alert("Password must be at least 6 characters");
        return;
      }
      alert("Signup successful 🎉\nEmail: " + email);
    });