import { redirect } from 'react-router-dom';

import { useAuthStore } from '../stores/useAuthStore';

export async function requireAuthLoader() {
  await useAuthStore.getState().fetchMe();

  if (useAuthStore.getState().status !== 'authenticated') {
    throw redirect('/login');
  }

  return null;
}