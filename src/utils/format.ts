const arabicNumberFormatter = new Intl.NumberFormat("ar-EG-u-nu-arab");

export function formatArabicNumber(value: number) {
  return arabicNumberFormatter.format(value);
}

export function formatArabicPercent(value: number) {
  return `${formatArabicNumber(value)}٪`;
}
