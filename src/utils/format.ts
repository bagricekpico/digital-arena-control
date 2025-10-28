export const formatDuration = (seconds: number) => {
  const date = new Date(0);
  date.setSeconds(Math.floor(seconds));
  const iso = date.toISOString().substring(11, 19);
  return seconds >= 3600 ? iso : iso.substring(3);
};

export const formatBytes = (bytes: number) => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const value = bytes / Math.pow(k, i);
  return `${value.toFixed(1)} ${sizes[i]}`;
};
