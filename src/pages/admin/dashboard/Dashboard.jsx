import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchPostsAsync, fetchUsersAsync } from '../../../store/slices/dataSlice';
import { logoutAsync } from '../../../store/slices/authSlice';
import Loader from '../../../components/common/Loader';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const { posts, users, loading } = useSelector((state) => state.data);

  useEffect(() => {
    // Redirect if not authenticated
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    // Fetch data
    dispatch(fetchPostsAsync());
    dispatch(fetchUsersAsync());
  }, [dispatch, navigate, isAuthenticated]);

  const handleLogout = async () => {
    await dispatch(logoutAsync());
    navigate('/login');
  };

  if (!isAuthenticated) {
    return null;
  }

  if (loading.posts || loading.users) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-600 mt-2">Welcome back, {user?.name || user?.email}!</p>
          </div>
          {/* <button
            onClick={handleLogout}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
          >
            Logout
          </button> */}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-600 mb-2">Total Posts</h3>
            <p className="text-3xl font-bold text-blue-600">{posts.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-600 mb-2">Total Users</h3>
            <p className="text-3xl font-bold text-green-600">{users.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-600 mb-2">Your Email</h3>
            <p className="text-sm text-gray-800 truncate">{user?.email}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-semibold text-gray-600 mb-2">Status</h3>
            <p className="text-sm text-green-600 font-medium">Authenticated</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Posts</h2>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {posts.slice(0, 5).map((post) => (
                <div key={post.id} className="border-l-4 border-blue-500 pl-4 py-2">
                  <h3 className="font-semibold text-gray-800 mb-1 line-clamp-1">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-2">{post.body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Users</h2>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {users.slice(0, 5).map((user) => (
                <div key={user.id} className="border-l-4 border-green-500 pl-4 py-2">
                  <h3 className="font-semibold text-gray-800 mb-1">{user.name}</h3>
                  <p className="text-sm text-gray-600">{user.email}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

