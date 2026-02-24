import React from "react";
import {
  WiDaySunny,
  WiCloudy,
  WiFog,
  WiRain,
  WiShowers,
  WiSnow,
  WiThunderstorm,
  WiNa,
} from "react-icons/wi";

const WeatherIcon = ({ weatherCode, className = "text-5xl text-yellow-400" }) => {
  const group = Math.floor(weatherCode / 100);

  switch (group) {
    case 2:
      return <WiThunderstorm className={className} />;

    case 3:
      return <WiShowers className={className} />;

    case 5:
      return <WiRain className={className} />;

    case 6:
      return <WiSnow className={className} />;

    case 7:
      return <WiFog className={className} />;

    case 8:
      return weatherCode === 800 ? (
        <WiDaySunny className={className} />
      ) : (
        <WiCloudy className={className} />
      );

    default:
      return <WiNa className={className} />;
  }
};

export default WeatherIcon;
