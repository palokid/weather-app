import formatURL from "./formatURL";

export default function getURLList(data: string[]) {
  const list: string[] = [];
  for (const value of data) list.push(formatURL(value));
  return list;
}
