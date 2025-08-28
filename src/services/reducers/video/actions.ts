import { createAction } from "@reduxjs/toolkit";
import { reducerName } from "./types";
import { BASE_URL } from "../../../constants/api";
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { RootState } from "../../store";
import { setTokens } from "../user/actions";

export const resetAction = createAction(`${reducerName}/reset`);
export const setVideoData = createAction<string | null>('video/setVideoData');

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

export const videoApi = createApi({
  reducerPath: 'videoApi',
  baseQuery: baseQueryWithReauth,
  endpoints: (build) => ({
    sendVideo: build.mutation<number | any, { id: number, type: string, video: any }>({
      query: ({ id, type, video }) => {
        return ({
          url: `/video/?id=${id}&type=${type}`,
          method: 'POST',
          headers: {
            Accept: 'application/json',
          },
          body: video,
        })
      },
    }),
  }),
});