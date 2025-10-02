import { Provider } from 'react-redux';
import { store } from './providers/store';
import { AppRouter } from './providers/router';

export function App() {
  return (
    <Provider store={store}>
      <AppRouter />
    </Provider>
  );
}
