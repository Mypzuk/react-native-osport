import {createAction} from '@reduxjs/toolkit';
import {ICompetitionsData, reducerName} from './types';
import {BASE_URL} from '../../../constants/api';
import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';
import {RootState} from '../../store';
import {setTokens} from '../user/actions';

export const resetAction = createAction(`${reducerName}/reset`);
export const setCompetitionId = createAction<number>(
  `${reducerName}/setCompetitionId`,
);

const refreshAccessToken = async (refresh_token: string) => {
  if (refresh_token) {
    const response = await fetch(
      `${BASE_URL}/auth/refresh?refresh_token=${refresh_token}`,
      {
        method: 'POST',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
      },
    );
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
    prepareHeaders: (headers, {getState}) => {
      const token = (getState() as RootState).user.tokens.access_token;
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  })(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    const refreshToken = (api.getState() as RootState).user.tokens
      .refresh_token;
    if (refreshToken) {
      try {
        const newAccessToken = await refreshAccessToken(refreshToken);
        api.dispatch(
          setTokens({
            access_token: newAccessToken,
            refresh_token: refreshToken,
          }),
        );

        result = await fetchBaseQuery({
          baseUrl: BASE_URL,
          prepareHeaders: (headers, {getState}) => {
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

export const competetionApi = createApi({
  reducerPath: 'competetionApi',
  baseQuery: baseQueryWithReauth,
  endpoints: build => ({
    addCompetetion: build.mutation<
      any,
      {
        title: string;
        type: string;
        password: string;
        coefficient: number;
        video_instruction: string;
        end_date: string;
      }
    >({
      query: competetion => ({
        url: '/competition/',
        method: 'POST',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
        body: competetion,
      }),
    }),
    deleteCompetetion: build.mutation<any, {competition_id: number}>({
      query: competetion => ({
        url: `/competition/${competetion.competition_id}`,
        method: 'DELETE',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
        body: competetion,
      }),
    }),
    editCompetetion: build.mutation<
      any,
      {
        competition_id: number;
        title: string;
        type: string;
        password: string;
        video_instruction: string;
        end_date: string;
      }
    >({
      query: competetion => ({
        url: `/competition/${competetion.competition_id}`,
        method: 'PUT',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
        body: {
          title: competetion.title,
          type: competetion.type,
          password: competetion.title,
          video_instruction: competetion.video_instruction,
          end_date: competetion.end_date,
        },
      }),
    }),
    putCompetetion: build.mutation<ICompetitionsData, {competition_id: number}>(
      {
        query: competetion => ({
          url: `/competition/${competetion.competition_id}`,
          method: 'PUT',
          headers: {
            Accept: 'application/json, */*; q=0.01',
            'Content-Type': 'application/json; charset=UTF-8',
          },
        }),
      },
    ),
    getCompetetion: build.query<ICompetitionsData, {competition_id: number}>({
      query: competetion => ({
        url: `/competition/${competetion.competition_id}`,
        method: 'GET',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getFirstCompetetion: build.mutation<any, void>({
      query: () => ({
        url: `/competition/first-id`,
        method: 'GET',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getCompetetions: build.mutation<ICompetitionsData[], void>({
      query: () => ({
        url: '/competition/',
        method: 'GET',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    checkWhiteList: build.mutation<
      string | boolean,
      {user_id: string; competition_id: string}
    >({
      query: check => ({
        url: '/whitelist/check',
        method: 'POST',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
        body: check,
      }),
    }),
  }),
});
