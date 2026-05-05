import { TENUM, TENUMData } from ".";

export const getEnumName = ({ enumObj, value }: any) => {
  if (typeof value == "string") {
    const nameObj: any = Object.values(enumObj).find(
      (item: any) => item.value === value,
    );
    return nameObj?.name;
  }
  const nameObj: any = Object.values(enumObj).find(
    (item: any) => +item.value === +value,
  );
  return nameObj?.name;
};
export const getEnumDescription = ({ enumObj, value }: any) => {
  if (typeof value == "string") {
    const descriptionObj: any = Object.values(enumObj).find(
      (item: any) => item.value === value,
    );
    return descriptionObj?.description;
  }
  const descriptionObj: any = Object.values(enumObj).find(
    (item: any) => +item.value === +value,
  );
  return descriptionObj?.description;
};
export function getEnumValue({ enumObj, value }: any) {
  const valueObj: any = Object.values(enumObj).find(
    (item: any) => +item.value === +value,
  );
  return valueObj?.value;
}

// export function getEnumValueByName(enumObj: TENUM, name: string): number {
//   const resObj: TENUMData | undefined = Object.values(enumObj).find(
//     (item) => item.name === name,
//   );
//   return resObj ? resObj.value : -1;
// }

export function getEnumIndex({ enumObj, value }: any) {
  if (typeof value == "string") {
    return Object.values(enumObj).findIndex(
      (item: any) => item.value === value,
    );
  }

  return Object.values(enumObj).findIndex(
    (item: any) => +item.value === +value,
  );
}
export function getEnumKey({ enumObj, value }: any) {
  const keyObj: any = Object.entries(enumObj).find(
    (item: any) => +item[1].value === +value,
  );
  return keyObj[0];
}
export function getNumNameByInclude({ enumObj, value }: any) {
  const numNameByIncludeObj: any = Object.values(enumObj).find((item: any) =>
    item.value.includes(value),
  );
  return numNameByIncludeObj?.name;
}
