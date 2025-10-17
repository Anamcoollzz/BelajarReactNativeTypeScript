export const arrayUnique = (data: Array<any>, columnName: string) => {
  const result = [];
  const map = new Map();
  for (const item of data) {
    if (!map.has(item[columnName])) {
      map.set(item[columnName], true);
      result.push(item);
    }
  }
  return result;
};
