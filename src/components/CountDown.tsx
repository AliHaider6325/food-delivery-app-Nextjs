"use client";

import dynamic from "next/dynamic";

// Dynamically import Countdown to ensure it's only loaded client-side
const Countdown = dynamic(() => import("react-countdown"), { ssr: false });

const CountDown = () => {
  const endingDate = new Date("2025-07-29");

  return (
    <div className="text-5xl font-bold text-yellow-300">
      <Countdown date={endingDate} />
    </div>
  );
};

export default CountDown;
