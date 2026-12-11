'use client';

import { Provider } from 'react-redux';
import { store } from './Index';

export default function ReduxProvider({ children }: { children: React.ReactNode }) {
  return <Provider store={store}>{children}</Provider>;
}
