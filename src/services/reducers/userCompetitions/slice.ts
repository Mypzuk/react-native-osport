import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {ICompetitionsData} from '../competition/types';
import {IUserCompetitionsState} from './types';

const initialState: IUserCompetitionsState = {
  competitions: [],
};

const userCompetitionsSlice = createSlice({
  name: 'userCompetitions',
  initialState,
  reducers: {
    setUserCompetitions: (
      state,
      action: PayloadAction<ICompetitionsData[]>,
    ) => {
      state.competitions = action.payload;
    },
  },
});

export const {setUserCompetitions} = userCompetitionsSlice.actions;

export default userCompetitionsSlice.reducer;
