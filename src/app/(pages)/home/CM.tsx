'use client';

import { api } from '@/trpc/react';

export const CM = () => {
  const userQuery = api.user.whoami.useQuery('test');

  return (
    <div>
      <h2>who ami: {userQuery.data?.name || 'somebody'}</h2>
    </div>
  );
}