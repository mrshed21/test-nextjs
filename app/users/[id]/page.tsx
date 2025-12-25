import Link from "next/link";

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}
interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function page({ params }: PageProps) {
  const { id } = await params;

  const response = await fetch("https://jsonplaceholder.typicode.com/posts");
  const posts: Post[] = await response.json();

  const userPosts = posts.filter((post) => post.userId === parseInt(id));

  return (
    <div className="w-[800px] m-auto p-4 flex flex-col gap-4">
      <Link
        href="/users"
        className="border border-amber-300 p-2 rounded hover:bg-amber-300 hover:text-black transition"
      >
        Back to Users
      </Link>
      <h1>User ID: {id}</h1>
      <h2>Posts by this user:</h2>

      {userPosts.length > 0 ? (
        <div>
          {userPosts.map((post) => (
            <div key={post.id}  className="block border border-gray-600 rounded p-4 my-2 hover:bg-amber-300 hover:text-black transition">
              <Link
                href={`/users/${id}/${post.id}`}
               
              >
                <h3>{post.title}</h3>
                <p>{post.body}</p>
              </Link>
            </div>
          ))}
        </div>
      ) : (
        <p>No posts found for this user.</p>
      )}
    </div>
  );
}
