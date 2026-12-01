"use client";

import { useEffect, useState } from "react";
import {
  CAMPAIGN_DURATION_SECONDS,
  formatCampaignCountdown,
  getCampaignRemainingSeconds,
} from "./gavionsBlackFridayCampaign";
import styles from "./GavionsBlackFridayBanner.module.css";

export function GavionsBlackFridayCountdown() {
  // The server and the first client render share the same initial value.
  const [remainingSeconds, setRemainingSeconds] = useState(CAMPAIGN_DURATION_SECONDS);

  useEffect(() => {
    const updateCountdown = () => {
      setRemainingSeconds(getCampaignRemainingSeconds(Date.now()));
    };

    updateCountdown();
    const intervalId = window.setInterval(updateCountdown, 1000);

    return () => window.clearInterval(intervalId);
  }, []);

  const countdown = formatCampaignCountdown(remainingSeconds);
  const [hours, minutes, seconds] = countdown.time.split(":");

  return (
    <div
      className={styles.badgeCountdown}
      data-countdown-format={countdown.isDays ? "days" : "time"}
      role="timer"
      aria-live="off"
      aria-label={countdown.label}
    >
      <span className={styles.countdownHeading} aria-hidden="true">TERMINA EM</span>
      <span className={styles.countdownDigits} aria-hidden="true">
        {countdown.isDays ? (
          <span className={styles.countdownDays}>{countdown.time}</span>
        ) : (
          <><span>{hours}</span><span>:</span><span>{minutes}</span><span>:</span><span>{seconds}</span></>
        )}
      </span>
      <span className={styles.countdownLabels} aria-hidden="true">
        <span>HOR</span><span>MIN</span><span>SEG</span>
      </span>
    </div>
  );
}
