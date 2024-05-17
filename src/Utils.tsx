/**
 * 加密成语
 * @param idiom 成语
 * @returns
 */
const encrypt = (idiom: string): string => {
  let res = "";
  for (let c of idiom) {
    res += (c.charCodeAt(0) + 100).toString(16);
  }

  // 再混淆16个字母

  return res;
};

const decrypt = (dest: string): string => {
  let idiom = "";
  for (let i = 0; i < dest.length; ) {
    let charCode =
      parseInt(dest[i] + dest[i + 1] + dest[i + 2] + dest[i + 3], 16) - 100;
    let character = String.fromCharCode(charCode);
    idiom += character;
    i = i + 4;
  }

  return idiom;
};

export { encrypt, decrypt };
