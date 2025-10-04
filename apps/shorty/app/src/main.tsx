import * as ReactDOM from 'react-dom/client';
import '@shared/assets/styles/styles.css';
import { AppLayout } from './app';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
    <AppLayout/>
);
