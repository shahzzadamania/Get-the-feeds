export const stepAgents = [
  "nora",
  "nora",
  "maher",
  "maher",
  "sara",
  "maher",
  "adam",
];
export function replayStepStatus(
  index: number,
  step: number,
  variant: string,
  skipped = false,
  saved = false,
) {
  if (index === 0 && (saved || variant === "oriane-unreachable"))
    return "Saved results";
  if (index === 5 && skipped) return "Skipped";
  if (index === step && variant === "stopped") return "Stopped";
  if (index === 1 && variant === "few-videos-found") return "Needs your OK";
  if (index === 5 && variant === "agent-failed") return "Failed";
  return index < step ? "Done" : index === step ? "Working" : "Waiting";
}
