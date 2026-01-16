import {
  FETCH_WEATHER_CITY,
  FETCH_WEATHER_CURRENT,
  FETCH_WEATHER_ERROR,
  FETCH_WEATHER_FORECAST,
  FETCH_WEATHER_PENDING,
} from "../constants/weatherConstants";

const initialState = {
  city: "agra",
  current: null,
  forecast: null,
  loading: false,
  error: null,
};

export const weatherReducer = (state = initialState, action) => {
  if (action.type === FETCH_WEATHER_PENDING) {
    return {
      ...state,
      loading: true,
    };
  } else if (action.type === FETCH_WEATHER_CURRENT) {
    return {
      ...state,
      loading: false,
      current: action.payload,
    };
  } else if (action.type === FETCH_WEATHER_FORECAST) {
    return {
      ...state,
      loading: false,
      forecast: action.payload,
    };
  } else if (action.type === FETCH_WEATHER_ERROR) {
    return {
      ...state,
      loading: false,
      error: action.payload,
    };
  } else if (action.type === FETCH_WEATHER_CITY) {
    return {
      ...state,
      loading: false,
      city: action.payload,
    };
  } else {
    return state;
  }
};
