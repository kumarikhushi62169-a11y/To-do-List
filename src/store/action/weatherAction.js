import axios from "axios";
import {useDispatch} from "react-redux" 

import {
  FETCH_WEATHER_CITY,
  FETCH_WEATHER_CURRENT,
  FETCH_WEATHER_ERROR,
  FETCH_WEATHER_FORECAST,
  FETCH_WEATHER_PENDING,
} from "../constants/weatherConstants";

const API_KEY = "1b58c32e780e1a62254fb8e00c83dca6";
export const fetchWeatherPending = () => {
  return {
    type: FETCH_WEATHER_PENDING,
  };
};

export const fetchWeatherCurrent = (data) => {
  return {
    type: FETCH_WEATHER_CURRENT,
    payload: data,
  };
};

export const fetchWeatherForecast = (data) => {
  return {
    type: FETCH_WEATHER_FORECAST,
    payload: data,
  };
};

export const fetchWeatherError = (error) => {
  return {
    type: FETCH_WEATHER_ERROR,
    payload: error,
  };
};

export const fetchWeatherCity = (city) => {
  return {
    type: FETCH_WEATHER_CITY,
    payload: city,
  };
};

export const fetchWeatherData = (city) => {
  return async (dispatch) => {
    dispatch(fetchWeatherPending());
    try {
      const res = await axios(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
      );
      dispatch(fetchWeatherCurrent(res.data));
      // dispatch(fetchWeatherCity());
      const forecast = await axios(
        `https://pro.openweathermap.org/data/2.5/forecast/?q=${city}&appid=${API_KEY}`
      );

      dispatch(fetchWeatherForecast(forecast.data.list));
    } catch (error) {
      dispatch(fetchWeatherError("something went wrong"));
      console.log(error);
    }
  };
};

// 1b58c32e780e1a62254fb8e00c83dca6;
