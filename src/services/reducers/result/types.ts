export const reducerName = 'result';

export interface IResultState {
  data: IResultDataState
}

export interface IAllResultState {
  competition_id: number
  user_id: number
  count: number
  status: string
  updated: string
  result_id: number
  video: string
  points: number
  created: string
}

export interface IUserCompetitionsState {
  title: string
  count: number
  members: number
  place: number
  end_date: string
}

export interface ICompetitionRatingState {
  result_id: number
  video: string
  points: any
  created: string
  user_id: number
  competition_id: number
  count: number
  status: string
  updated: string
  type: string
}
export interface IResultDataState {
  result_id: number
  video: string
  points: any
  created: string
  user_id: number
  competition_id: number
  count: number
  updated: string
  type?: string
  status: string
}

