import {ICompetitionsData} from '../competition/types';

export interface IUserCompetitionsState {
  competitions: ICompetitionsData[];
}

export interface IUserCompetitionsResponse {
  data: ICompetitionsData[];
  message: string;
}
