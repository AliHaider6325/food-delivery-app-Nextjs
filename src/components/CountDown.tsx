"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Dynamically import Countdown to ensure it's only loaded client-side
const Countdown = dynamic(() => import("react-countdown"), { ssr: false });

const CountDown = () => {
  const [showCountdown, setShowCountdown] = useState(false);
  const endingDate = new Date("2025-07-29");

  useEffect(() => {
    // Ensure this only runs on the client
    setShowCountdown(true);
  }, []);

  if (!showCountdown) return null;

  return (
    <div className="text-5xl font-bold text-yellow-300">
      <Countdown date={endingDate} />
    </div>
  );
};

export default CountDown;
