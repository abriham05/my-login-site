document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevents the page from refreshing

    const usernameInput = document.getElementById('username').value;
    const passwordInput = document.getElementById('password').value;
    const messageElement = document.getElementById('message');

    // Simple hardcoded credentials for demonstration
    const correctUsername = "admin";
    const correctPassword = "password123";

    messageElement.classList.remove('hidden', 'success', 'error');

    if (usernameInput === correctUsername && passwordInput === correctPassword) {
        messageElement.textContent = "Login Successful! Welcome.";
        messageElement.classList.add('success');
    } else {
        messageElement.textContent = "Invalid username or password.";
        messageElement.classList.add('error');
    }
});