import Link from "next/link";
interface PageProps {
  params: Promise<{ post: string }>;
}
interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

export default async function page({ params }: PageProps) {
  const { post } = await params;
  const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${post}`);
  const postData: Post = await res.json();
  console.log(postData);
  return (
    <div className="w-[800px] m-auto p-4 flex flex-col gap-4">
        <Link href={`/users/${postData.userId}`} className="border border-amber-300 p-2 rounded hover:bg-amber-300 hover:text-black transition">Back to User Posts</Link>
      <h1 className="text-2xl font-bold mb-4">Post Details</h1>
      <h2 className="text-xl font-semibold mb-2">{postData.title}</h2>
      <p className="text-base">{postData.body}</p>
    </div>
  );
}
