import { Route, Redirect, RouteProps } from 'react-router-dom';
import { RouteComponentProps } from 'react-router';
import { useAuth } from '../context/AuthContext';

type Props = RouteProps & { component: React.ComponentType<any> };

export default function ProtectedRoute({ component: Component, ...rest }: Props) {
  const { token, loading } = useAuth();

  return (
    <Route
      {...rest}
      render={(props: RouteComponentProps<any>) => {
        if (loading) return null;
        if (!token) return <Redirect to="/login" />;
        return <Component {...props} />;
      }}
    />
  );
}
