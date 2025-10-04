import styled from '@emotion/styled';
import { Themes, ThemeWrapper } from '@shared/theme';
import { Toaster } from 'react-hot-toast';
const Container = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  flex-grow: 1;

  font-size: 5rem;
  color: var(--color-primary);
  background-color: var(--color-background);
`;
export const AppLayout = () => {

  return (
    <ThemeWrapper theme={Themes.GOLD} showSwitcher={true}>

    <Container>
      <h1>Desktop</h1>
    </Container>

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
        </ThemeWrapper>
  );
};
