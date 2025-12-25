import Link from "next/link";

interface HomePageProps {
  id: number;
  title: string;
  body: string;
  userId: number;
}
interface UserProps {
  id: number;
  name: string;
  username: string;
  email: string;
}

const HomePage = async () => {
  const users = await fetch("https://jsonplaceholder.typicode.com/users");
  const userData = await users.json();

  const data = await fetch("https://jsonplaceholder.typicode.com/posts");
  const res: HomePageProps[] = await data.json();

  const filteredData = res.filter((item) => item.userId == 1);

  console.log(userData);
  return (
    <div className="grid grid-cols-1 md:grid-cols-[1fr_3fr]  p-4 ">
      <div className="f">
        <aside>
          <h2 className="p-4 bg-gray-800 rounded my-2 ">Post Page</h2>
          <p className="p-4 bg-gray-800 rounded my-2 ">
            Users: total {userData.length}
          </p>
          {userData.map((user: UserProps) => (
            <div   key={user.id} >
              <Link
                href={`users/${user.id}`}
        
                className="mb-4 p-2 block border border-gray-600 rounded hover:bg-gray-800 transition"
              >
                <h3 className="font-bold">{user.name}</h3>
                <p className="text-sm">{user.email}</p>
              </Link>
            </div>
          ))}
        </aside>
      </div>
      <div className="flex  flex-wrap">
        {data &&
          filteredData.map((item: HomePageProps) => (
            <div
              key={item.id}
              className="m-4 p-4 w-[250px] border rounded shadow"
            >
              <p>{item.id}</p>
              <h2>{item.title}</h2>
              <h3>{item.body}</h3>
            </div>
          ))}
      </div>
    </div>
  );
};

export default HomePage;
