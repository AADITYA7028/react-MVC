// src/redux/user/userSaga.js
import { call, put, takeLatest } from 'redux-saga/effects';
import { fetchUserSuccess, fetchUserFailure, fetchUserRequest } from './userSlice';
import { getUsers } from '../../services/api';

function* fetchUsersSaga() {
  try {
    const users = yield call(getUsers);
    yield put(fetchUserSuccess(users));
  } catch (error) {
    yield put(fetchUserFailure(error.message));
  }
}

export function* watchFetchUser() {
  yield takeLatest(fetchUserRequest.type, fetchUsersSaga);
}
