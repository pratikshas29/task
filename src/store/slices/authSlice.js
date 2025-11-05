import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as authApi from '../../api/authApi';

// Async thunks for authentication
export const loginAsync = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    try {
      const data = await authApi.login(credentials);
      // Store token in localStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const registerAsync = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      const data = await authApi.register(userData);
      // Store token in localStorage
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const logoutAsync = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      await authApi.logout();
      // Remove token from localStorage
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return true;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const verifyTokenAsync = createAsyncThunk(
  'auth/verifyToken',
  async (token, { rejectWithValue }) => {
    try {
      const data = await authApi.verifyToken(token);
      return data;
    } catch (error) {
      // Remove invalid token
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      return rejectWithValue(error.message);
    }
  }
);

// Initialize auth state from localStorage
const getInitialAuthState = () => {
  const token = localStorage.getItem('token');
  const userStr = localStorage.getItem('user');
  const user = userStr ? JSON.parse(userStr) : null;

  return {
    user,
    token,
    isAuthenticated: !!token && !!user,
    loading: {
      login: false,
      register: false,
      logout: false,
      verifyToken: false,
    },
    errors: {
      login: null,
      register: null,
      logout: null,
      verifyToken: null,
    },
  };
};

const initialState = getInitialAuthState();

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuthErrors: (state) => {
      state.errors = {
        login: null,
        register: null,
        logout: null,
        verifyToken: null,
      };
    },
    initializeAuth: (state) => {
      const token = localStorage.getItem('token');
      const userStr = localStorage.getItem('user');
      const user = userStr ? JSON.parse(userStr) : null;
      state.user = user;
      state.token = token;
      state.isAuthenticated = !!token && !!user;
    },
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(loginAsync.pending, (state) => {
        state.loading.login = true;
        state.errors.login = null;
      })
      .addCase(loginAsync.fulfilled, (state, action) => {
        state.loading.login = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.errors.login = null;
      })
      .addCase(loginAsync.rejected, (state, action) => {
        state.loading.login = false;
        state.errors.login = action.payload;
        state.isAuthenticated = false;
      });

    // Register
    builder
      .addCase(registerAsync.pending, (state) => {
        state.loading.register = true;
        state.errors.register = null;
      })
      .addCase(registerAsync.fulfilled, (state, action) => {
        state.loading.register = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.errors.register = null;
      })
      .addCase(registerAsync.rejected, (state, action) => {
        state.loading.register = false;
        state.errors.register = action.payload;
        state.isAuthenticated = false;
      });

    // Logout
    builder
      .addCase(logoutAsync.pending, (state) => {
        state.loading.logout = true;
        state.errors.logout = null;
      })
      .addCase(logoutAsync.fulfilled, (state) => {
        state.loading.logout = false;
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.errors.logout = null;
      })
      .addCase(logoutAsync.rejected, (state, action) => {
        state.loading.logout = false;
        state.errors.logout = action.payload;
      });

    // Verify Token
    builder
      .addCase(verifyTokenAsync.pending, (state) => {
        state.loading.verifyToken = true;
        state.errors.verifyToken = null;
      })
      .addCase(verifyTokenAsync.fulfilled, (state, action) => {
        state.loading.verifyToken = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.errors.verifyToken = null;
      })
      .addCase(verifyTokenAsync.rejected, (state, action) => {
        state.loading.verifyToken = false;
        state.errors.verifyToken = action.payload;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
      });
  },
});

export const { clearAuthErrors, initializeAuth } = authSlice.actions;
export default authSlice.reducer;

