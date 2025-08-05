import { fetchUsersRequest } from '../store/slices/userSlice'
import { useDispatch } from 'react-redux'

export const useUserController = () => {
  const dispatch = useDispatch()

  const loadUsers = () => {
    dispatch(fetchUsersRequest())
  }

  return { loadUsers }
}
