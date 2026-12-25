import { MotionConfig } from 'motion/react';
import { Provider } from 'react-redux';
import { AppRouter } from '@/routes/AppRouter';
import { store } from '@/store';

export default function App() {
  return (
    <Provider store={store}>
      <MotionConfig reducedMotion="user">
        <AppRouter />
      </MotionConfig>
    </Provider>
  );
}
