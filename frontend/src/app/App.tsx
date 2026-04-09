import { Outlet } from 'react-router-dom';
import { Layout } from '../shared/ui/Layout';

export const App = (): JSX.Element => {
  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};
