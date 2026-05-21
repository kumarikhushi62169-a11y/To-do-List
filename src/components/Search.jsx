import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchWeatherCity,
  fetchWeatherData,
} from "../store/action/weatherAction";

const Search = () => {
  const city = useSelector((state) => state.city);
  const dispatch = useDispatch();
  const handleSearch = (e) => {
    dispatch(fetchWeatherCity(e.target.value));
  };
  const handleSubmit = () => {
    dispatch(fetchWeatherData(city));
   console.log(handleSubmit);
  };
  return (
    <div className="flex flex-col items-center gap-4">
      <h1 className="text-5xl">Search</h1>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="searchbar..."
          className="border-3 border-slate-950 bg-white rounded-2xl w-100 py-2 px-3"
          value={city}
          onChange={handleSearch}
        />
        <button
          onClick={handleSubmit}
          className="text-black border-3 text-xl cursor-pointer hover:bg-emerald-600 active:scale-95 bg-emerald-400 px-12 py-2 rounded-2xl"
        >
          Click
        </button>
      </div>
    </div>
  );
};

export default Search;

