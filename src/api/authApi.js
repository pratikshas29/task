// Mock authentication API service
// Using a simple delay to simulate API calls

const MOCK_DELAY = 1000; // 1 second delay

// Mock users database
const mockUsers = [
  { id: 1, email: 'user@example.com', password: 'password123', name: 'John Doe' },
  { id: 2, email: 'admin@example.com', password: 'admin123', name: 'Admin User' },
];

// Simulate API delay
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Login function
export const login = async (credentials) => {
  await delay(MOCK_DELAY);
  
  const { email, password } = credentials;
  const user = mockUsers.find(
    (u) => u.email === email && u.password === password
  );

  if (!user) {
    throw new Error('Invalid email or password');
  }

  // Generate a mock token
  const token = `mock_token_${user.id}_${Date.now()}`;
  
  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
    token,
  };
};

// Register function
export const register = async (userData) => {
  await delay(MOCK_DELAY);
  
  const { email, password, name } = userData;
  
  // Check if user already exists
  const existingUser = mockUsers.find((u) => u.email === email);
  if (existingUser) {
    throw new Error('User already exists');
  }

  // Create new user
  const newUser = {
    id: mockUsers.length + 1,
    email,
    password,
    name,
  };
  
  mockUsers.push(newUser);

  // Generate a mock token
  const token = `mock_token_${newUser.id}_${Date.now()}`;
  
  return {
    user: {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
    },
    token,
  };
};

// Logout function (just clears the token in real scenarios)
export const logout = async () => {
  await delay(500);
  return { success: true };
};

// Verify token function
export const verifyToken = async (token) => {
  await delay(500);
  
  if (!token || !token.startsWith('mock_token_')) {
    throw new Error('Invalid token');
  }

  // Extract user ID from token
  const userId = parseInt(token.split('_')[2]);
  const user = mockUsers.find((u) => u.id === userId);

  if (!user) {
    throw new Error('User not found');
  }

  return {
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
    },
  };
};

