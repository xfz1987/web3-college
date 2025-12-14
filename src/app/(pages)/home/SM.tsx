import { api } from '@/trpc/server';

export default async function SM() {
  await new Promise(resolve => setTimeout(resolve, 2000));
  const data = await api.user.whoami('test');

  return (
    <div>
      <h2>who ami: {data.name}</h2>
    </div>
  );
}
