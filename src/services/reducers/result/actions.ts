import { createAction } from "@reduxjs/toolkit";
import { IAllResultState, ICompetitionRatingState, IResultDataState, IUserCompetitionsState, reducerName } from "./types";
import { BASE_URL } from "../../../constants/api";
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from "../../store";
import { setTokens } from "../user/actions";

export const resetAction = createAction(`${reducerName}/reset`);
export const setResultData = createAction<IResultDataState>(`${reducerName}/setResultData`);

const refreshAccessToken = async (refresh_token: string) => {
  if(refresh_token){
    const response = await fetch(`${BASE_URL}/auth/refresh?refresh_token=${refresh_token}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json, */*; q=0.01',
        'Content-Type': 'application/json; charset=UTF-8',
      },
    });
    const data = await response.json();
    if (response.ok) {
      return data.access_token;
    } else {
      throw new Error('Failed to refresh access token');
    }
  }
};

const baseQueryWithReauth = async (args: any, api: any, extraOptions: any) => {
  let result = await fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).user.tokens.access_token;
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  })(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    const refreshToken = (api.getState() as RootState).user.tokens.refresh_token;
    if (refreshToken) {
      try {
        const newAccessToken = await refreshAccessToken(refreshToken);
        api.dispatch(setTokens({ access_token: newAccessToken, refresh_token: refreshToken }));

        result = await fetchBaseQuery({
          baseUrl: BASE_URL,
          prepareHeaders: (headers, { getState }) => {
            const token = (getState() as RootState).user.tokens.access_token;
            if (token) {
              headers.set('Authorization', `Bearer ${token}`);
            }
            return headers;
          },
        })(args, api, extraOptions);
      } catch (error) {
        api.dispatch(resetAction());
      }
    } else {
      api.dispatch(resetAction());
    }
  }
  return result;
};

export const resultApi = createApi({
  reducerPath: 'resultApi',
  baseQuery: baseQueryWithReauth,
  endpoints: build => ({
    addResult: build.mutation<IResultDataState, { video: string, count: number, points: number, status: string, competition_id: number, user_id: number }>({
      query: result => {
        return ({
          url: '/result/',
          method: 'POST',
          headers: {
            Accept: 'application/json, */*; q=0.01',
            'Content-Type': 'application/json; charset=UTF-8',
          },
          body: result
        })
      },
    }),
    editResult: build.mutation<any, { result_id: number, count: number }>({
      query: result => {
        return ({
          url: `/result/${result.result_id}`,
          method: 'PUT',
          headers: {
            Accept: 'application/json, */*; q=0.01',
            'Content-Type': 'application/json; charset=UTF-8',
          },
          body: {
            count: result.count,
          }
        })
      },
    }),
    nullifyResult: build.mutation<any, { result_id: number }>({
      query: result => ({
        url: `/result/${result.result_id}/nullify`,
        method: 'POST',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
        body: result
      }),
    }),
    deleteResult: build.mutation<any, { result_id: number }>({
      query: result => ({
        url: `/result/${result.result_id}`,
        method: 'DELETE',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
        body: result
      }),
    }),
    getAllUserResult: build.mutation<IResultDataState[], { user_id: number }>({
      query: result => ({
        url: `result/user/${result.user_id}`,
        method: 'GET',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getUserResult: build.mutation<any, { user_id: number, competition_id: number }>({
      query: result => {
        return ({
          url: `/result/user/${result.user_id}/commpetition/${result.competition_id}`,
          method: 'GET',
          headers: {
            Accept: 'application/json, */*; q=0.01',
            'Content-Type': 'application/json; charset=UTF-8',
          },
        })
      },
    }),
    getAllResults: build.mutation<IAllResultState[], void>({
      query: () => ({
        url: `/result/`,
        method: 'GET',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getCompetitionResult: build.mutation<any, { competition_id: number }>({
      query: result => ({
        url: `/result/commpetition/${result.competition_id}`,
        method: 'GET',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getCompetitionMembers: build.mutation<any, { competition_id: number }>({
      query: result => ({
        url: `result/commpetition/${result.competition_id}/participants`,
        method: 'GET',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    checkStatus: build.mutation<any, { competition_id: number, user_id: number }>({
      query: result => {
        return ({
          url: `result/commpetition/${result.competition_id}/user/${result.user_id}/status`,
          method: 'GET',
          headers: {
            Accept: 'application/json, */*; q=0.01',
            'Content-Type': 'application/json; charset=UTF-8',
          },
        })
      },
    }),
    getRatingUsers: build.mutation<ICompetitionRatingState[], { competition_id: number }>({
      query: result => ({
        url: `result/commpetition/${result.competition_id}/rating`,
        method: 'GET',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getAllRating: build.mutation<any, void>({
      query: () => ({
        url: `/rating`,
        method: 'GET',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getAllUserCompetitions: build.mutation<IUserCompetitionsState[], { user_id: number }>({
      query: result => ({
        url: `result/user/${result.user_id}/competitions`,
        method: 'GET',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    deniedVideoResult: build.mutation<IUserCompetitionsState[], { new_count : number, count: number, competition_id: number, user_id: number,points: 0,status: string,video: string }>({
      query: result => {
        return({
        url: `result/denied-result?new_count=${result.new_count}`,
        method: 'POST',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
        body: result
      })},
    }),
  }),
});
