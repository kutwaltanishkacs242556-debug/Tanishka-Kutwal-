
export type UserAccount = {
  fullName: string;
  email: string;
  phone: string;
  password: string;
};

const USERS_KEY = "nova-users";
const SESSION_KEY = "nova-current-user";

export function getUsers(): UserAccount[] {
  if (typeof window === "undefined") return [];

  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
}

export function registerUser(user: UserAccount) {
  const users = getUsers();

  const existingUser = users.find(
    (item) => item.email.toLowerCase() === user.email.toLowerCase()
  );

  if (existingUser) {
    return { success: false, message: "This email is already registered. Please login." };
  }

  users.push(user);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return { success: true, message: "Account created successfully!" };
}

export function loginUser(email: string, password: string) {
  const users = getUsers();

  const user = users.find(
    (item) =>
      item.email.toLowerCase() === email.toLowerCase() &&
      item.password === password
  );

  if (!user) {
    return { success: false, message: "Invalid email or password." };
  }

  localStorage.setItem(
    SESSION_KEY,
    JSON.stringify({
      fullName: user.fullName,
      email: user.email,
    })
  );

  return { success: true, message: "Login successful!" };
}

export function logoutUser() {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SESSION_KEY);
  }
}
