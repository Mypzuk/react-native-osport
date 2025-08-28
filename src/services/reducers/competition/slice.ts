import {createSlice} from '@reduxjs/toolkit';
import { ICompetitionState, reducerName as name} from './types';

import {resetAction, setCompetitionId} from './actions';

const initialState: ICompetitionState = {
  competitions: [],
  competition_id: 0
};

export const competitionSlice = createSlice({
  name,
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(resetAction, () => {
      return {
        ...initialState,
      };
    });
    builder.addCase(setCompetitionId, (state, action) => {
      return {
        ...state,
        competition_id: action.payload,
      };
    });
  },
});

export default competitionSlice.reducer;
