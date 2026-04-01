import hr from "./hr.json";
import en from "./en.json";
import ba from "./ba.json";

const dicts = { hr, en, ba };

export function getDict(lang) {
  return dicts[lang] || dicts.en;
}

export function getAllowedLangsByHost(host) {
  if ((host || "").includes("fundus-sport.ba")) return ["ba", "en"];
  return ["hr", "en"];
}
