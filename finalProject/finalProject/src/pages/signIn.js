import { login } from "../services/auth";

export default function signIn()
{
    return`
    <main class="signInPage">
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
            <p class="authSection_title">Sign In</p>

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
        By clicking "Continue", I accept Keurig
        <a href="#">Terms of Use</a> and <a href="#">Privacy Policy</a>
      </p>
    </main>
    `;
}

export function initSignIn() {
  const btn = document.querySelector(".signInPage .authSection_authBtn");

  const errorBox = document.querySelector(".signInPage .authSection_error");

  btn.addEventListener("click", async (e) => {
    e.preventDefault();

    const email = document.getElementById("emailInput").value.trim();
    
    const password = document.getElementById("passwordInput").value;

    if (!email || !password) {
      errorBox.textContent = "Please enter an email and password.";
      return;
    }

    try 
    {
      btn.disabled = true;
      await login(email, password);
      window.location.hash = "#home";
    } 
    catch (err) 
    {
      errorBox.textContent = "Incorrect email or password.";
      console.log(err.message);
    } 
    finally 
    {
      btn.disabled = false;
    }
  });
}