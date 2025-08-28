import {combineReducers, configureStore, EnhancedStore} from '@reduxjs/toolkit';
import {
  persistReducer,
  persistStore,
  Persistor,
  PERSIST,
  REHYDRATE,
  REGISTER,
} from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import userStateReducer from './reducers/user/reducer';
import competetionStateReducer from './reducers/competition/reducer';
import resultStateReducer from './reducers/result/reducer';
import videoStateReducer from './reducers/video/reducer';
import {competetionApi} from './reducers/competition/actions';
import {userApi} from './reducers/user/actions';
import {resultApi} from './reducers/result/actions';
import {videoApi} from './reducers/video/actions';
import userCompetitionsReducer from './reducers/userCompetitions/slice';

const rootReducer = combineReducers({
  user: userStateReducer,
  competetion: competetionStateReducer,
  result: resultStateReducer,
  video: videoStateReducer,
  userCompetitions: userCompetitionsReducer,
  [userApi.reducerPath]: userApi.reducer,
  [competetionApi.reducerPath]: competetionApi.reducer,
  [resultApi.reducerPath]: resultApi.reducer,
  [videoApi.reducerPath]: videoApi.reducer,
});

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whiteList: ['auth'],
};
const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store: EnhancedStore<RootState> = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [
          PERSIST,
          REHYDRATE,
          REGISTER,
          'user/setUser',
          'competition/setCompetition',
        ],
      },
      immutableCheck: false,
    }).concat(
      competetionApi.middleware,
      userApi.middleware,
      videoApi.middleware,
      resultApi.middleware,
    ),
});

export const persistor: Persistor = persistStore(store);

export type RootState = ReturnType<typeof rootReducer>;
export type AppStore = typeof store;
export type AppDispatch = typeof store.dispatch;
