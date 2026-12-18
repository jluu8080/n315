import { signUp } from "../services/auth";

export default function createAccount()
{
    return`
    <main class="createAccountPage">
      <div class="logoContainer">
        <a href="#home">
          <div class="logo">
            <img src="src/assets/images/companyLogo.png" />
          </div>
        </a>
      </div>

      <section class="authSection">
        <div class="authSection_left">
          
          <div class="authSection_content">
            <p class="authSection_title">Sign Up</p>

            <div class="authSection_inputsContainer">
              <input 
                type="email" 
                name="Email Input"  class="authSection_emailInput" id="emailInput"
                placeholder="Enter email address*"
              >

              <input
                  type="password"
                  name="password"
                  class="authSection_passwordInput"
                  id="passwordInput"
                  placeholder="Enter password*"
              >

              <input
                  type="password"
                  name="password"
                  class="authSection_passwordInput"
                  id="passwordConfirmInput"
                  placeholder="Enter password*"
              >

              <button class="authSection_authBtn">Continue</button>

              <p class="authSection_error"></p>
            </div>

            <div class="authSection_redirect">
              <p>Don't have an account? <a href="#createAccount">Create an account</a>
              </p>
            </div>
          </div>

        </div>

        <div class="authSection_right">
          <img 
          src="src/assets/images/priceLockImage.avif" alt="Price Lock Image 2027"
          class="authSection_img"
          >
        </div>
      </section>

      <p class="disclaimer">
        By clicking "Sign Up", I accept Keurig
        <a href="#">Terms of Use</a> and <a href="#">Privacy Policy</a>
      </p>
    </main>
    `
}

export function initCreateAccount() {
  const btn = document.querySelector(".createAccountPage .authSection_authBtn");

  const errorBox = document.querySelector(".authSection_error");

  btn.addEventListener("click", async (e) => {
    e.preventDefault();

    const email = document.getElementById("emailInput").value.trim();
    
    const password = document.getElementById("passwordInput").value;

    const confirm = document.getElementById("passwordConfirmInput").value;
    
    if (password !== confirm) {
      errorBox.textContent = "Passwords don't match.";
      return;
    }

    if (!email || !password) {
      errorBox.textContent = "Please enter an email and password.";
      return;
    }

    try 
    {
      btn.disabled = true;
      await signUp(email, password);

      window.location.hash = "#home";
    } 
    catch (err)
    {
      errorBox.textContent = err.message;
    }
    finally 
    {
      btn.disabled = false;
    }
  });
}