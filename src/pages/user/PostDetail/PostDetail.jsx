import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { fetchPostAsync, fetchCommentsAsync } from '../../../store/slices/dataSlice';
import Loader from '../../../components/common/Loader';

const PostDetail = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { post, comments, loading, errors } = useSelector((state) => state.data);

  useEffect(() => {
    if (id) {
      dispatch(fetchPostAsync(id));
      dispatch(fetchCommentsAsync(id));
    }
  }, [dispatch, id]);

  if (loading.post || loading.comments) {
    return <Loader />;
  }

  if (errors.post) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md w-full text-center">
          <h2 className="text-2xl font-bold text-red-800 mb-4">Error Loading Post</h2>
          <p className="text-red-600 mb-4">{errors.post}</p>
          <Link
            to="/posts"
            className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Back to Posts
          </Link>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Post not found</h2>
          <Link
            to="/posts"
            className="inline-block px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Back to Posts
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/posts"
          className="text-blue-600 hover:text-blue-800 mb-4 inline-block"
        >
          ← Back to Posts
        </Link>
        
        <article className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">{post.title}</h1>
          <p className="text-gray-600 text-lg leading-relaxed mb-6">{post.body}</p>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>Post ID: {post.id}</span>
            <span>User ID: {post.userId}</span>
          </div>
        </article>

        <section className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            Comments ({comments.length})
          </h2>
          
          {errors.comments ? (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-600">Error loading comments: {errors.comments}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className="border-l-4 border-blue-500 pl-4 py-3 bg-gray-50 rounded"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-gray-800">{comment.name}</h3>
                    <span className="text-sm text-gray-500">#{comment.id}</span>
                  </div>
                  <p className="text-gray-600 mb-2">{comment.body}</p>
                  <p className="text-sm text-gray-500">{comment.email}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default PostDetail;

