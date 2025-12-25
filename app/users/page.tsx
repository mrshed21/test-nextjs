
import Link from "next/link";



interface userInfo {
  id: number;
  name: string;
  username: string;
  email: string;
}

const fetchUserData = async (): Promise<userInfo[]> => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  
  return res.json();
};

export default async function page() {
 
  const users = await fetchUserData();
  return (
    <div className="flex  gap-5 flex-col w-[600px] m-auto p-4 ">
      {users.map((user) => (
        <Link href={`/users/${user.id}`}
          key={user.id}
          className="border border-gray-600 p-4 rounded hover:bg-gray-800 cursor-pointer active:scale-95 transition"  >
          <h2>{user.name}</h2>
        </Link>
      ))}
    </div>
  );
}
