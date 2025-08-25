const getPost = async (userId: string) => {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
  );

  const json = await res.json();

  return json;
};

const getAlbums = async (userId: string) => {
  const res = await fetch(
    `https://jsonplaceholder.typicode.com/albums?userId=${userId}`
  );

  const json = await res.json();

  return json;
};
export default async function userProfile({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const postsData = getPost(id);
  const albumsData = getAlbums(id);

  const [posts, albums] = await Promise.all([postsData, albumsData]);

  console.log({ albums, posts });

  return <></>;
}
