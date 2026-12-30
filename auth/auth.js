// =========================================================
// AUTHENTICATION & CLOUD SAVE SYSTEM
// Connected to index.html (loads after game.js & menu.js)
// =========================================================

// --- 1. ACCOUNT MANAGEMENT ---
// Create a new user account and log them in
function signUp(username, password) {
  // TODO: Send username & password to auth service
}

// Log into an existing account
function logIn(username, password) {
  // TODO: Verify credentials, then call downloadProgress()
}

// Sign out and clear active session
function logOut() {
  // TODO: End user session and update UI
}

// Return the logged-in user object (or null if playing as guest)
function currentUser() {
  // TODO: Return active user info
}


// --- 2. CLOUD PROGRESS SYNC ---
// Note: The game saves local progress in localStorage under 3 keys:
//   1. 'fieldStats' -> Player stats object (ST in extras.js)
//   2. 'fieldAch'   -> Unlocked achievements object (AP in game.js)
//   3. 'fieldBoard' -> Top 10 leaderboard array (board in extras.js)

// Save local game data up to the user's cloud account
function uploadProgress() {
  // TODO: Read localStorage.getItem('fieldStats'), 'fieldAch', 'fieldBoard'
  // and save them to the database for currentUser()
}

// Load cloud data into localStorage and refresh the game UI
function downloadProgress() {
  // TODO: Fetch saved data from database, write to localStorage,
  // then call refreshAch() (from game.js) to update the medals UI
}


// --- 3. LOGIN UI & SCREEN CONTROLS ---
// Note: Player name input on the start screen has id="nm" ($('nm'))

// Open the login/signup popup modal
function showLoginPanel() {
  // TODO: Show #authPanel
}

// Close the login/signup popup modal
function hideLoginPanel() {
  // TODO: Hide #authPanel
}

// Display an error message (e.g., "Wrong password") inside #authError
function showAuthError(message) {
  // TODO: Set text of #authError and make it visible
}
