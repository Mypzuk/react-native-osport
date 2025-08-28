export const reducerName = 'competition';

export interface ICompetitionState {
  competitions: ICompetitionsData[];
  competition_id: number
}



export interface ICompetitionsData {
  coefficient: number
  competition_id: number
  created: string
  end_date: string
  password: string
  title: string
  type: string
  updated: string
  video_instruction: string
  status: string
  start_date: string
}
