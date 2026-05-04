// Get references to form and error message container
const form = document.getElementById('signupForm');
const errorMessage = document.getElementById('errorMessage');

/**
 * Function to validate password based on given rules:
 * 1. At least 8 characters long
 * 2. Cannot consist of only integers
 * 3. Must contain both uppercase and lowercase letters
 */
function validatePassword(password) {
  if (password.length < 8) {
    return "Password must be at least 8 characters long.";
  }
  if (/^\d+$/.test(password)) {
    return "Password cannot consist of only numbers.";
  }
  if (!( /[a-z]/.test(password) && /[A-Z]/.test(password) )) {
    return "Password must contain both uppercase and lowercase letters.";
  }
  return null; // No error
}

// Event listener for form submission
form.addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent actual form submission

  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;

  // Always log entered values to console
  console.log("Username:", username);
  console.log("Password:", password);

  // Validate password
  const validationError = validatePassword(password);

  if (validationError) {
    // Show error message in UI
    errorMessage.textContent = validationError;

    // Show pop-up alert
    alert(validationError);

    // Prevent registration (do not proceed further)
    return;
  }

  // Clear error message if password is valid
  errorMessage.textContent = "";

  // Show success message
  alert("Registration successful!");
});
