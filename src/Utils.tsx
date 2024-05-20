/**
 * 加密成语
 * @param idiom 成语
 * @returns
 */
const encrypt = (idiom: string): string => {
  let key = Math.floor(Math.random() * 256) % 256;

  let res = "";
  for (let c of idiom) {
    res += (c.charCodeAt(0) + key).toString(16);
  }
  res = (key < 16 ? "0" : "") + key.toString(16) + res;

  return res;
};

const decrypt = (dest: string): string | null => {
  try {
    let key = parseInt(dest.substring(0, 2), 16);
    dest = dest.substring(2);

    let idiom = "";
    for (let i = 0; i < dest.length; ) {
      let charCode =
        parseInt(dest[i] + dest[i + 1] + dest[i + 2] + dest[i + 3], 16) - key;
      let character = String.fromCharCode(charCode);
      idiom += character;
      i = i + 4;
    }

    return idiom;
  } catch (err) {
    return null;
  }
};

const doCopy = async (val: string) => {
  if (window.isSecureContext && navigator.clipboard) {
    await navigator.clipboard.writeText(val);
  } else {
    const copyElem = document.createElement("textarea");
    let styles = copyElem.style;
    styles.position = "fixed";
    styles.zIndex = "0";
    styles.left = "-500px";
    styles.top = "-500px";
    copyElem.value = val;
    document.body.appendChild(copyElem);
    copyElem.focus();
    copyElem.select();
    let result = false;
    result = document.execCommand("copy");
    if (result) {
      copyElem.remove();
    } else {
    }
  }
};

export { encrypt, decrypt, doCopy };
