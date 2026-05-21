  import React, { useEffect } from "react";
  import { useDispatch, useSelector } from "react-redux";
  import { fetchWeatherData } from "./store/action/weatherAction";
  import Search from "./components/Search";
  import Current from "./components/Current";
  import Forecast from "./components/Forecast";
  // import Navbar from  "./components/Navbar";

  
  const App = () => {
    const city = useSelector((state) => state.city);
    const dispatch = useDispatch();
    useEffect(() => {
      dispatch(fetchWeatherData(city));   
    }, []);
    return (
      <div className=" bg-teal-500 flex flex-col items-center py-5">
        {/* <Navbar /> */}
        <Search />
        <Current />
        
        <Forecast />
      </div>
    );
  };
  
  export default App;
  