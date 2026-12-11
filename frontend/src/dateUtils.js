export function formatDisplayDateTime(isoString) {
  if (!isoString) return "";
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return "";
  const pad = (n) => String(n).padStart(2, "0");
  const day = pad(d.getDate());
  const month = pad(d.getMonth() + 1);
  const year = d.getFullYear();
  let hours = d.getHours();
  const minutes = pad(d.getMinutes());
  const meridiem = hours >= 12 ? "PM" : "AM";
  hours = hours % 12;
  if (hours === 0) hours = 12;
  return `${day}/${month}/${year} ${pad(hours)}:${minutes} ${meridiem}`;
}

export function isoToPickerParts(isoString) {
  if (!isoString) {
    return { date: "", hour: "07", minute: "00", meridiem: "PM" };
  }
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) {
    return { date: "", hour: "07", minute: "00", meridiem: "PM" };
  }
  const pad = (n) => String(n).padStart(2, "0");
  const date = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  let h = d.getHours();
  const meridiem = h >= 12 ? "PM" : "AM";
  h = h % 12;
  if (h === 0) h = 12;
  return {
    date,
    hour: pad(h),
    minute: pad(d.getMinutes()),
    meridiem,
  };
}

export function pickerPartsToIso({ date, hour, minute, meridiem }) {
  if (!date) return "";
  const [yearStr, monthStr, dayStr] = date.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  let h24 = Number(hour || 12) % 12;
  if (meridiem === "PM") {
    h24 += 12;
  }
  const min = Number(minute || 0);
  const localDate = new Date(year, month - 1, day, h24, min, 0, 0);
  if (Number.isNaN(localDate.getTime())) return "";
  return localDate.toISOString();
}

export function formatCountdown(isoString) {
  const target = new Date(isoString).getTime();
  const diff = target - Date.now();
  if (Number.isNaN(target) || diff <= 0) return "Live / Started";
  const totalMinutes = Math.floor(diff / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const mins = totalMinutes % 60;
  if (days > 0) return `Starts in ${days}d ${hours}h`;
  if (hours > 0) return `Starts in ${hours}h ${mins}m`;
  return `Starts in ${mins}m`;
}
