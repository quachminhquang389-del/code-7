import React, { useEffect, useState } from 'react';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// Thành phần hiển thị trạng thái tải
const Loading: React.FC = () => (
  <div className="flex h-screen items-center justify-center p-4 text-center">
    Đang tải...
  </div>
);

// Thành phần hiển thị thông báo lỗi
const ErrorMessage: React.FC<{ message: string }> = ({ message }) => (
  <div className="flex h-screen items-center justify-center p-4 text-center text-red-600">
    Lỗi: {message}
  </div>
);

// Thành phần bảng hiển thị bài viết
const PostsTable: React.FC<{ posts: Post[] }> = ({ posts }) => (
  <div className="flex h-screen items-center justify-center bg-gray-50 p-4">
    <div className="w-full max-w-7xl overflow-auto rounded bg-white shadow-lg">
      <table className="min-w-full table-fixed border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="w-16 border border-gray-300 px-6 py-3 text-left">ID</th>
            <th className="w-1/4 border border-gray-300 px-6 py-3 text-left">Tiêu đề</th>
            <th className="border border-gray-300 px-6 py-3 text-left">Nội dung</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((post) => (
            <tr key={post.id} className="odd:bg-white even:bg-gray-50">
              <td className="border border-gray-300 px-6 py-3">{post.id}</td>
              <td className="border border-gray-300 px-6 py-3 font-semibold">{post.title}</td>
              <td className="border border-gray-300 px-6 py-3">{post.body}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Lấy dữ liệu bài viết khi component được mount
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users/1/posts')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Phản hồi mạng không hợp lệ');
        }
        return response.json();
      })
      .then((data: Post[]) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <Loading />;
  if (error) return <ErrorMessage message={error} />;

  return <PostsTable posts={posts} />;
};

export default App;
