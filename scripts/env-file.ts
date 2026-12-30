/**
 * Sets one variable in the text of a .env file, leaving every other character,
 * including the line endings, as it was. The value is written unquoted.
 */
export function setEnvVariable(
  text: string,
  name: string,
  value: string,
): string {
  const line = `${name}=${value}`;
  // The first group keeps a byte order mark, read as latin1 or as UTF-8.
  // Every match is replaced, because dotenv uses the last one.
  const existing = new RegExp(
    `^((?:\\xEF\\xBB\\xBF|\\uFEFF)?)[ \\t]*(?:export[ \\t]+)?${name}[ \\t]*=[^\\r\\n]*`,
    "gm",
  );

  if (existing.test(text)) {
    // A function, so that `$` in the value is not read as a replacement pattern.
    return text.replace(existing, (_match, mark: string) => mark + line);
  }

  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  const separator = text === "" || text.endsWith("\n") ? "" : eol;

  return `${text}${separator}${line}${eol}`;
}
