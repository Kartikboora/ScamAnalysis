export const LANGUAGE_MAP: Record<string, string> = {
  en: "eng_Latn",
  hi: "hin_Deva",
  bn: "ben_Beng",
  ta: "tam_Taml",
  te: "tel_Telu",
  mr: "mar_Deva",
  gu: "guj_Gujr",
  kn: "kan_Knda",
  ml: "mal_Mlym",
  pa: "pan_Guru",
  ur: "urd_Arab",
};

export function mapToCloudflareLang(lang: string) {
  return LANGUAGE_MAP[lang] ?? "eng_Latn";
}
