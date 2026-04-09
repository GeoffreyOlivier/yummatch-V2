import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Props = {
  children: ReactNode;
};

export const Layout = ({ children }: Props): JSX.Element => {
  return (
    <div style={{ maxWidth: 960, margin: '0 auto', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', gap: 16, padding: '16px 0' }}>
        <Link to="/">Search</Link>
        <Link to="/profile">Profile</Link>
      </header>
      <main>{children}</main>
    </div>
  );
};
