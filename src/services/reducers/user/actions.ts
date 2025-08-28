import { createAction } from "@reduxjs/toolkit";
import { ILoginErrorResponse, ILoginState, IRegistrationErrorResponse, IRegistrationState, ISuccessResponse, IUser, reducerName } from "./types";
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { BASE_URL } from "../../../constants/api";
import { RootState } from "../../store";

export const resetAction = createAction(`${reducerName}/reset`);

export const setUserId = createAction<number>(`${reducerName}/setUserId`);
export const setUser = createAction<string>(`${reducerName}/setUser`);
export const setTokens = createAction<{ access_token: string, refresh_token: string }>(`${reducerName}/setTokens`);

export const setPreviousRouteName = createAction<string | null>(`${reducerName}/setPreviousRouteName`);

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

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: baseQueryWithReauth,
  endpoints: build => ({
    registrationPost: build.mutation<any, { login: string, email: string, password: string }>({
      query: registrationData => {
        return ({
          url: '/user/',
          method: 'POST',
          headers: {
            Accept: 'application/json, */*; q=0.01',
            'Content-Type': 'application/json; charset=UTF-8',
          },
          body: registrationData
        })
      },
    }),
    registrationPatch: build.mutation<ISuccessResponse | IRegistrationErrorResponse, { id: number, first_name: string, last_name: string, birth_date: string, sex: string }>({
      query: registrationData => {
        return ({
          url: `/user/${registrationData.id}`,
          method: 'PATCH',
          headers: {
            Accept: 'application/json, */*; q=0.01',
            'Content-Type': 'application/json; charset=UTF-8',
          },
          body: {
            first_name: registrationData.first_name,
            last_name: registrationData.last_name,
            birth_date: registrationData.birth_date,
            sex: registrationData.sex
          }
        })
      },
    }),
    loginGet: build.mutation<ISuccessResponse | ILoginErrorResponse, ILoginState>({
      query: loginData => {
        const params = new URLSearchParams();
        params.append('grant_type', '');
        params.append('username', loginData.username || '');
        params.append('password', loginData.password || '');
        params.append('scope', '');
        params.append('client_id', '');
        params.append('client_secret', '');

        return {
          url: '/auth/login',
          method: 'POST',
          headers: {
            Accept: 'application/json, */*; q=0.01',
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: params.toString(),
        }
      },
    }),
    refreshToken: build.mutation<ISuccessResponse | ILoginErrorResponse, string>({
      query: regreshData => {
        return ({
          url: '/auth/refresh',
          method: 'POST',
          headers: {
            Accept: 'application/json, */*; q=0.01',
            'Content-Type': 'application/json; charset=UTF-8',
          },
          body: regreshData
        })
      },
    }),
    getUserId: build.mutation<IUser, { user_id: number }>({
      query: user => {
        return ({
          url: `/user/${user.user_id}/`,
          method: 'GET',
          headers: {
            Accept: 'application/json, */*; q=0.01',
            'Content-Type': 'application/json; charset=UTF-8',
          },
        })
      },
    }),
    deleteUserId: build.mutation<any, { user_id: number }>({
      query: user => ({
        url: `/user/${user.user_id}`,
        method: 'DELETE',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    getUsers: build.mutation<IUser[], void>({
      query: () => ({
        url: `/user/`,
        method: 'GET',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
      }),
    }),
    patchUserBirth: build.mutation<any, { user_id: number, new_birth_date: string }>({
      query: user => ({
        url: `/user/${user.user_id}/birthdate`,
        method: 'PATCH',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
        body: user
      }),
    }),
    patchUserDimensions: build.mutation<any, { user_id: number, first_name: string, last_name: string, height: string, weight: string }>({
      query: user => {
        return ({
          url: `/user/${user.user_id}/height-weight`,
          method: 'PATCH',
          headers: {
            Accept: 'application/json, */*; q=0.01',
            'Content-Type': 'application/json; charset=UTF-8',
          },
          body: {
            first_name: user.first_name,
            last_name: user.last_name,
            height: user.height,
            weight: user.weight,
          }
        })
      },
    }),
    checkUserPassword: build.mutation<any, { user_id: number, password: string }>({
      query: user => {
        return ({
          url: `/user/${user.user_id}/check-password`,
          method: 'POST',
          headers: {
            Accept: 'application/json, */*; q=0.01',
            'Content-Type': 'application/json; charset=UTF-8',
          },
          body: {
            password: user.password,
          }
        })
      },
    }),
    changeUserPassword: build.mutation<any, { user_id: number, password: string }>({
      query: user => ({
        url: `/user/${user.user_id}/change-password`,
        method: 'PATCH',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
        body: {
          password: user.password,
        }
      }),
    }),
    getUserProfile: build.mutation<{ competitions: number, current_experience: number, first_name: string, last_name: string, level: number, rank: string }, { user_id: number }>({
      query: user => ({
        url: `/user/profile?user_id=${user.user_id}`,
        method: 'GET',
        headers: {
          Accept: 'application/json, */*; q=0.01',
          'Content-Type': 'application/json; charset=UTF-8',
        },
      }),
    }),
  }),
});
