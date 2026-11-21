const format = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function PublicationDate({ value }: { value: string }) {
  return <time dateTime={value}>{format.format(new Date(value))}</time>;
}
