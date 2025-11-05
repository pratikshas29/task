import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPostsAsync } from '../../../store/slices/dataSlice';
import Loader from '../../../components/common/Loader';
import { Link } from 'react-router-dom';

const Posts = () => {
  const dispatch = useDispatch();
  const { posts, loading, errors } = useSelector((state) => state.data);

  useEffect(() => {
    dispatch(fetchPostsAsync());
  }, [dispatch]);

  if (loading.posts) {
    return <Loader />;
  }

  if (errors.posts) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-red-800 mb-4">Error Loading Posts</h2>
          <p className="text-red-600 mb-4">{errors.posts}</p>
          <button
            onClick={() => dispatch(fetchPostsAsync())}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          All Posts
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <h2 className="text-xl font-semibold text-gray-800 mb-3 line-clamp-2">
                {post.title}
              </h2>
              <p className="text-gray-600 mb-4 line-clamp-3">{post.body}</p>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500">Post ID: {post.id}</span>
                <Link
                  to={`/posts/${post.id}`}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Posts;

