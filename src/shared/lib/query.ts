const ONE_MINUTE = 60 * 1000;
const THIRTY_MINUTES = ONE_MINUTE * 30;
const FIVE_MINUTES = ONE_MINUTE * 5;
const ONE_HOUR = ONE_MINUTE * 60;
export const STALE_TIME = 30 * 1000;

export enum StaleTime {
  Default = FIVE_MINUTES,
  FeedSettings = ONE_MINUTE,
  Tooltip = THIRTY_MINUTES,
  OneMinute = ONE_MINUTE,
  OneHour = ONE_HOUR,
  Base = STALE_TIME,
  OneDay = ONE_HOUR * 24,
}

export enum RequestKey {}

export const generateQueryKey = (
  name: RequestKey,
  ...additional: unknown[]
): [RequestKey, ...unknown[]] => {
  return [name, ...additional];
};
