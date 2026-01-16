import { useSelector } from "react-redux";

const Forecast = () => {
  const forecast = useSelector((state) => state.forecast);
  if (!forecast) return null;
  return (
    <div className="bg-black    cursor-pointer  text-yellow-300 px-2 py-5 rounded w-11/12 flex flex-col items-center mt-5">
      <h1>Forecast 4 Days Weather</h1>
      <div className="grid grid-cols-5 gap-5">
        {forecast.map((item, index) => {
          return (
            <div
              key={index}
              className="border-3 h-fit border-sky-500 p-3 mt-5 rounded hover:scale-105 transition-all"
            >
              <h1 className="text-sm">Date : {item?.dt_txt}</h1>
              <h2> Temp : {(item?.main?.temp - 273).toFixed(1)}℃</h2>
              <h3>Humidity : {item?.main?.humidity}</h3>
              <h4>Description : {item?.weather[0]?.description}</h4>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Forecast;
