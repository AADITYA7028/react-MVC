import { useSelector } from 'react-redux';

const useUser = () => {
  const user = useSelector((state) => state.user.user);
  const loading = useSelector((state) => state.user.loading);
  const error = useSelector((state) => state.user.error);

  return { user, loading, error };
};

export default useUser;
