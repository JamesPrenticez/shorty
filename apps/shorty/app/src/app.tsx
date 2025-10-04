import { Route, Routes } from 'react-router-dom';
import { Themes, ThemeWrapper } from '@shared/theme';
import { Toaster } from 'react-hot-toast';

import { Path } from '@shorty/models';
import { HomePage, NotFoundPage } from './pages';
import { Navbar } from './layout';
import styled from '@emotion/styled';
import { device } from '@shared/hooks';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background-color: var(--color-background);

  .row {
    display: flex;
    flex-grow: 1;
  }

  main {
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    height: calc(100dvh - 6rem); // deduct height of navbar
    overflow-y: auto;
    background-color: var(--color-background-medium);

    color: var(--color-text);
    font-size: 1.8rem;

    @media ${device.tablet} {
      height: calc(100dvh - 5rem); // deduct height of navbar
    }
  }
`;

export const App = () => {
  return (
    <ThemeWrapper theme={Themes.GOLD} showSwitcher={true}>
      <Container>
        <Navbar />
        <main>
          <Routes>
            <Route path={Path.HOME} element={<HomePage />} />
            <Route path="/*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: '#363636',
              color: '#fff',
              fontSize: '2rem',
            },
          }}
        />
      </Container>
    </ThemeWrapper>
  );
};
