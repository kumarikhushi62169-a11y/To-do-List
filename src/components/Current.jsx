import React from "react";
import { useSelector } from "react-redux";

const Current = () => {
  const current = useSelector((state) => state.current);
  if (!current) return null;
  return (
    <div className="bg-amber-400 cursor-pointer  text-black border-3 px-2 py-4 rounded-2xl w-75 flex flex-col items-center mt-5">
      <h1>Current City Weather</h1>
      <h1>City : {current?.name}</h1>
      <h2>Temp : {(current?.main?.temp - 273).toFixed(1)}°C</h2>
      <h3>Humidity : {current?.main?.humidity}</h3>
      <h4>Description : {current?.weather[0]?.description}</h4>
    </div>
  );
};

export default Current;
