
const register = async (userData) => {
  // Get existing users (or empty array if none)
  let users = JSON.parse(localStorage.getItem("users")) || [];

  // Check if email already exists
  const userExists = users.find((u) => u.email === userData.email);
  if (userExists) {
    throw new Error("User already exists");
  }

  // Add new user
  users.push(userData);
  localStorage.setItem("users", JSON.stringify(users));

  // Save current logged-in user
  localStorage.setItem("user", JSON.stringify(userData));

  return userData;
};

// Login user
const login = async (userData) => {
  let users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(
    (u) => u.email === userData.email && u.password === userData.password
  );

  if (!user) {
    throw new Error("Invalid credentials");
  }

  // Save current logged-in user
  localStorage.setItem("user", JSON.stringify(user));

  return user;
};

// Logout user
const logout = () => {
  localStorage.removeItem("user");
};

const authService = {
  register,
  login,
  logout,
};

export default authService;
