import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as dataApi from '../../api/dataApi';

// Async thunks for fetching data
export const fetchPostsAsync = createAsyncThunk(
  'data/fetchPosts',
  async (_, { rejectWithValue }) => {
    try {
      const data = await dataApi.fetchPosts();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchPostAsync = createAsyncThunk(
  'data/fetchPost',
  async (id, { rejectWithValue }) => {
    try {
      const data = await dataApi.fetchPost(id);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchUsersAsync = createAsyncThunk(
  'data/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const data = await dataApi.fetchUsers();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchUserAsync = createAsyncThunk(
  'data/fetchUser',
  async (id, { rejectWithValue }) => {
    try {
      const data = await dataApi.fetchUser(id);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchCommentsAsync = createAsyncThunk(
  'data/fetchComments',
  async (postId, { rejectWithValue }) => {
    try {
      const data = await dataApi.fetchComments(postId);
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchAlbumsAsync = createAsyncThunk(
  'data/fetchAlbums',
  async (_, { rejectWithValue }) => {
    try {
      const data = await dataApi.fetchAlbums();
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  posts: [],
  post: null,
  users: [],
  user: null,
  comments: [],
  albums: [],
  loading: {
    posts: false,
    post: false,
    users: false,
    user: false,
    comments: false,
    albums: false,
  },
  errors: {
    posts: null,
    post: null,
    users: null,
    user: null,
    comments: null,
    albums: null,
  },
};

const dataSlice = createSlice({
  name: 'data',
  initialState,
  reducers: {
    clearPost: (state) => {
      state.post = null;
      state.comments = [];
      state.errors.post = null;
      state.errors.comments = null;
    },
    clearUser: (state) => {
      state.user = null;
      state.errors.user = null;
    },
    clearErrors: (state) => {
      state.errors = {
        posts: null,
        post: null,
        users: null,
        user: null,
        comments: null,
        albums: null,
      };
    },
  },
  extraReducers: (builder) => {
    // Fetch Posts
    builder
      .addCase(fetchPostsAsync.pending, (state) => {
        state.loading.posts = true;
        state.errors.posts = null;
      })
      .addCase(fetchPostsAsync.fulfilled, (state, action) => {
        state.loading.posts = false;
        state.posts = action.payload;
        state.errors.posts = null;
      })
      .addCase(fetchPostsAsync.rejected, (state, action) => {
        state.loading.posts = false;
        state.errors.posts = action.payload;
      });

    // Fetch Post
    builder
      .addCase(fetchPostAsync.pending, (state) => {
        state.loading.post = true;
        state.errors.post = null;
      })
      .addCase(fetchPostAsync.fulfilled, (state, action) => {
        state.loading.post = false;
        state.post = action.payload;
        state.errors.post = null;
      })
      .addCase(fetchPostAsync.rejected, (state, action) => {
        state.loading.post = false;
        state.errors.post = action.payload;
      });

    // Fetch Users
    builder
      .addCase(fetchUsersAsync.pending, (state) => {
        state.loading.users = true;
        state.errors.users = null;
      })
      .addCase(fetchUsersAsync.fulfilled, (state, action) => {
        state.loading.users = false;
        state.users = action.payload;
        state.errors.users = null;
      })
      .addCase(fetchUsersAsync.rejected, (state, action) => {
        state.loading.users = false;
        state.errors.users = action.payload;
      });

    // Fetch User
    builder
      .addCase(fetchUserAsync.pending, (state) => {
        state.loading.user = true;
        state.errors.user = null;
      })
      .addCase(fetchUserAsync.fulfilled, (state, action) => {
        state.loading.user = false;
        state.user = action.payload;
        state.errors.user = null;
      })
      .addCase(fetchUserAsync.rejected, (state, action) => {
        state.loading.user = false;
        state.errors.user = action.payload;
      });

    // Fetch Comments
    builder
      .addCase(fetchCommentsAsync.pending, (state) => {
        state.loading.comments = true;
        state.errors.comments = null;
      })
      .addCase(fetchCommentsAsync.fulfilled, (state, action) => {
        state.loading.comments = false;
        state.comments = action.payload;
        state.errors.comments = null;
      })
      .addCase(fetchCommentsAsync.rejected, (state, action) => {
        state.loading.comments = false;
        state.errors.comments = action.payload;
      });

    // Fetch Albums
    builder
      .addCase(fetchAlbumsAsync.pending, (state) => {
        state.loading.albums = true;
        state.errors.albums = null;
      })
      .addCase(fetchAlbumsAsync.fulfilled, (state, action) => {
        state.loading.albums = false;
        state.albums = action.payload;
        state.errors.albums = null;
      })
      .addCase(fetchAlbumsAsync.rejected, (state, action) => {
        state.loading.albums = false;
        state.errors.albums = action.payload;
      });
  },
});

export const { clearPost, clearUser, clearErrors } = dataSlice.actions;
export default dataSlice.reducer;

