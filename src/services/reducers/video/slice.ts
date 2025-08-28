import {createSlice} from '@reduxjs/toolkit';
import { IVideoState, reducerName as name} from './types';

import {resetAction, setVideoData} from './actions';

const initialState: IVideoState = {
  data: '',
  videoData: '',
};

export const videoSlice = createSlice({
  name,
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(resetAction, () => {
      return {
        ...initialState,
      };
    });
    builder.addCase(setVideoData, (state, action) => {
      return {
        ...state,
        videoData: action.payload,
      };
    });
  },
});

export default videoSlice.reducer;
