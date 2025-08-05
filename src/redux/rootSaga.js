// src/redux/rootSaga.js
import { all } from 'redux-saga/effects';
import { watchFetchUser } from './user/userSaga';

export default function* rootSaga() {
  yield all([watchFetchUser()]);
}
