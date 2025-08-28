import {createSlice} from '@reduxjs/toolkit';
import { IResultDataState, IResultState, reducerName as name} from './types';

import {resetAction, setResultData} from './actions';

const initialState: IResultState = {
  data: {} as IResultDataState,
};

export const resultSlice = createSlice({
  name,
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(resetAction, () => {
      return {
        ...initialState,
      };
    });
    builder.addCase(setResultData, (state, action) => {
      return {
        ...state,
        data: action.payload,
      };
    });
  },
});

export default resultSlice.reducer;
