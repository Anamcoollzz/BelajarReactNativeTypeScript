export const getDayName = (day: number) => {
  return ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][day];
};

export const getDayNameInd = (day: number) => {
  return ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', "Jum'at", 'Sabtu'][day];
};

export const monthNameShort = (month: number) => {
  return ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][month];
};

export const monthName = (month: number) => {
  return [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ][month];
};

export const monthNameShortInd = (month: number) => {
  return ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'][month];
};

export const monthNameInd = (month: number) => {
  return [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ][month];
};

type DateProps = { full: boolean; en: boolean; shortMonth: boolean };
export function dateFormat(date: string | Date, { full = false, en = false, shortMonth = false }: DateProps) {
  if (typeof date === 'string') {
    if (date === '') {
      return '';
    } else {
      date = new Date(date);
    }
  } else if (date === null || typeof date === 'undefined') {
    return '';
  }
  let year = date.getFullYear();
  let month: string | number | undefined = date.getMonth();
  let dateVar = date.getDate();
  // let dayName: string | number | undefined = date.getDay();
  let jam = date.getHours();
  let minutes: string | number = date.getMinutes();
  if (minutes < 9) {
    minutes = '0' + minutes;
  }
  let seconds: string | number = date.getSeconds();
  if (seconds < 9) {
    seconds = '0' + seconds;
  }
  // dayName = getDayName(dayName);
  if (en) {
    if (shortMonth) {
      month = monthNameShort(month);
    } else {
      month = monthName(month);
    }
  } else {
    if (shortMonth) {
      month = monthNameShortInd(month);
    } else {
      month = monthNameInd(month);
    }
  }

  if (full) {
    return dateVar + ' ' + month + ' ' + year + ' ' + jam + ':' + minutes + ':' + seconds;
  }
  return dateVar + ' ' + month + ' ' + year;
}

type DateString = Date | string;
type OperatorProps = '>' | '<' | '>=' | '<=' | '=';
function compareDate(date1: DateString, date2: DateString, operator: OperatorProps) {
  if (typeof date1 === 'string') {
    date1 = new Date(date1);
  }
  if (typeof date2 === 'string') {
    date2 = new Date(date2);
  }
  if (operator === '>=') {
    return date1.getTime() >= date2.getTime();
  }
  if (operator === '<') {
    return date1.getTime() < date2.getTime();
  }
}

export function isDateGte(date1: DateString, date2: DateString) {
  return compareDate(date1, date2, '>=');
}

export function isDateLt(date1: DateString, date2: DateString) {
  return compareDate(date1, date2, '<');
}
