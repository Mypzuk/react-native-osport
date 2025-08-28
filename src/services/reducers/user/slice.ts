import { createSlice } from '@reduxjs/toolkit';
import { IUserState, reducerName as name } from './types';

import { resetAction, setPreviousRouteName, setUser, setUserId, setTokens } from './actions';

const initialState: IUserState = {
  tokens: {
    access_token: '',
    refresh_token: ''
  },
  user_id: 0,
  user: '',
  previousRouteName: ''
};

export const userSlice = createSlice({
  name,
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(resetAction, () => {
      return {
        ...initialState,
      };
    });
    builder.addCase(setUserId, (state, action) => {
      return {
        ...state,
        user_id: action.payload,
      };
    });
    builder.addCase(setTokens, (state, action) => {
      return {
        ...state,
        tokens: action.payload,
      };
    });
    builder.addCase(setUser, (state, action) => {
      return {
        ...state,
        user: action.payload,
      };
    });
    builder.addCase(setPreviousRouteName, (state, action) => {
      return {
        ...state,
        previousRouteName: action.payload,
      };
    });
  },
});

export default userSlice.reducer;
