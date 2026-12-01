export const CAMPAIGN_START = new Date("2026-11-26T19:00:00-03:00").getTime();
export const CAMPAIGN_DURATION_HOURS = 214;
export const CAMPAIGN_DURATION_SECONDS = CAMPAIGN_DURATION_HOURS * 60 * 60;
export const CAMPAIGN_END = CAMPAIGN_START + CAMPAIGN_DURATION_SECONDS * 1000;

export function getCampaignRemainingSeconds(now: number): number {
  return Math.min(
    CAMPAIGN_DURATION_SECONDS,
    Math.max(0, Math.ceil((CAMPAIGN_END - now) / 1000)),
  );
}

export function formatCampaignCountdown(remainingSeconds: number) {
  if (remainingSeconds > 48 * 3600) {
    const days = Math.ceil(remainingSeconds / 86400);

    return {
      time: `${String(days).padStart(2, "0")} DIAS`,
      label: `A campanha termina em ${days} dias.`,
      isDays: true,
    };
  }

  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;

  return {
    time: [
      String(hours).padStart(2, "0"),
      String(minutes).padStart(2, "0"),
      String(seconds).padStart(2, "0"),
    ].join(":"),
    label: `A campanha termina em ${hours} horas, ${minutes} minutos e ${seconds} segundos.`,
    isDays: false,
  };
}
