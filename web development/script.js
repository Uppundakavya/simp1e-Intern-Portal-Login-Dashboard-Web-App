const app = document.getElementById("app");

let internData = null;

function renderLogin() {
  app.innerHTML = `
    <div class="container">
      <h2>Intern Login</h2>
      <form id="loginForm">
        <label for="username">Username</label>
        <input type="text" id="username" required placeholder="Enter your username"/>

        <label for="password">Password</label>
        <input type="password" id="password" required placeholder="Enter your password"/>

        <button type="submit">Login</button>
      </form>
    </div>
  `;

  document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const referral = username.toLowerCase().replace(/\s+/g, "") + "2025";

    internData = {
      name: username,
      referralCode: referral,
      donationsRaised: 1250,
      rewards: [
        "Badge: First Donation",
        "Certificate of Achievement",
        "Top Fundraiser Award",
      ],
    };

    renderDashboard();
  });
}

function renderDashboard() {
  app.innerHTML = `
    <div class="dashboard">
      <h2>Intern Dashboard</h2>

      <div class="section blue">
        <h3>Intern Details</h3>
        <p><strong>Name:</strong> ${internData.name}</p>
        <p><strong>Referral Code:</strong> ${internData.referralCode}</p>
      </div>

      <div class="section green">
        <h3>Donations</h3>
        <p style="font-size: 24px; font-weight: bold;">$${
          internData.donationsRaised
        }</p>
        <p>Total Donations Raised</p>
      </div>

      <div class="section purple">
        <h3>Rewards & Unlockables</h3>
        <ul>
          ${internData.rewards.map((reward) => `<li>${reward}</li>`).join("")}
        </ul>
      </div>

      <button class="logout" onclick="handleLogout()">Logout</button>
    </div>
  `;
}

function handleLogout() {
  internData = null;
  renderLogin();
}

// Initial render
renderLogin();
