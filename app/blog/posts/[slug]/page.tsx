export default async function Post({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div className="min-h-screen bg-slate-500">
      <h1 className="text-3xl font-bold text-blue-500">
        {slug}
      </h1>
    </div>
  );
}