type NumberFormatProps = {
  prefix: 'Rp' | 'IDR' | '';
  separator: '.' | ',';
};
export function numberFormat(number: string, { prefix = 'Rp', separator = '.' }: NumberFormatProps) {
  let number_string = number.replace(/[^,\d]/g, '').toString(),
    split = number_string.split(','),
    diff = split[0].length % 3,
    rupiah = split[0].substr(0, diff),
    thousand = split[0].substr(diff).match(/\d{3}/gi);

  let separatorVar = '';
  if (thousand) {
    separatorVar = diff ? '.' : '';
    rupiah += separatorVar + thousand.join(separator);
  }

  rupiah = split[1] !== undefined ? rupiah + ',' + split[1] : rupiah;

  return prefix + rupiah;
}

export const isNumeric = (str: number) => {
  if (typeof str !== 'string') {
    return false;
  }
  return !isNaN(str) && !isNaN(parseFloat(str));
};
