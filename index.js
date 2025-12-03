function ago(input) {
  let date;
  
  if (input instanceof Date) {
    date = input;
  } else if (typeof input === 'number') {
    date = new Date(input);
  } else if (typeof input === 'string') {
    date = new Date(input);
  } else {
    throw new Error('Invalid input: must be a Date object, timestamp (ms), or date string');
  }
  
  if (isNaN(date.getTime())) {
    throw new Error('Invalid date');
  }
  
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const absDiffMs = Math.abs(diffMs);
  const isFuture = diffMs < 0;
  
  const seconds = Math.floor(absDiffMs / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);
  
  const format = (value, unit) => {
    const plural = value !== 1 ? 's' : '';
    if (isFuture) {
      return `in ${value} ${unit}${plural}`;
    }
    return `${value} ${unit}${plural} ago`;
  };
  
  if (seconds < 10) {
    return 'just now';
  } else if (seconds < 60) {
    return format(seconds, 'second');
  } else if (minutes < 60) {
    return format(minutes, 'minute');
  } else if (hours < 24) {
    return format(hours, 'hour');
  } else if (days === 1 && !isFuture) {
    return 'yesterday';
  } else if (days === 1 && isFuture) {
    return 'in 1 day';
  } else if (days < 7) {
    return format(days, 'day');
  } else if (weeks < 4) {
    return format(weeks, 'week');
  } else if (months < 12) {
    return format(months, 'month');
  } else {
    return format(years, 'year');
  }
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ago };
}

if (typeof exports !== 'undefined' && typeof module === 'undefined') {
  exports.ago = ago;
}

if (typeof window !== 'undefined') {
  window.AgoTime = { ago };
}
