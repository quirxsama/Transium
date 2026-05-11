const LANGUAGES = [
  { key: 'tr', name: 'Türkçe', deepl: 'TR', flag: '🇹🇷', aliases: ['tr', 'turkce', 'türkçe', 'turkish'] },
  { key: 'en-us', name: 'English US', deepl: 'EN-US', flag: '🇺🇸', aliases: ['en', 'en-us', 'english', 'ingilizce', 'İngilizce'] },
  { key: 'en-gb', name: 'English UK', deepl: 'EN-GB', flag: '🇬🇧', aliases: ['en-gb', 'british', 'uk'] },
  { key: 'de', name: 'Deutsch', deepl: 'DE', flag: '🇩🇪', aliases: ['de', 'german', 'almanca', 'deutsch'] },
  { key: 'fr', name: 'Français', deepl: 'FR', flag: '🇫🇷', aliases: ['fr', 'french', 'fransızca', 'francais', 'français'] },
  { key: 'es', name: 'Español', deepl: 'ES', flag: '🇪🇸', aliases: ['es', 'spanish', 'ispanyolca', 'espanol', 'español'] },
  { key: 'it', name: 'Italiano', deepl: 'IT', flag: '🇮🇹', aliases: ['it', 'italian', 'italyanca', 'italiano'] },
  { key: 'nl', name: 'Nederlands', deepl: 'NL', flag: '🇳🇱', aliases: ['nl', 'dutch', 'flemenkce', 'flemenkçe'] },
  { key: 'pl', name: 'Polski', deepl: 'PL', flag: '🇵🇱', aliases: ['pl', 'polish', 'lehce', 'lehçe', 'polski'] },
  { key: 'pt-br', name: 'Português BR', deepl: 'PT-BR', flag: '🇧🇷', aliases: ['pt-br', 'portuguese', 'portekizce', 'br'] },
  { key: 'pt-pt', name: 'Português PT', deepl: 'PT-PT', flag: '🇵🇹', aliases: ['pt-pt', 'portugal'] },
  { key: 'ru', name: 'Русский', deepl: 'RU', flag: '🇷🇺', aliases: ['ru', 'russian', 'rusca', 'русский'] },
  { key: 'ja', name: '日本語', deepl: 'JA', flag: '🇯🇵', aliases: ['ja', 'japanese', 'japonca', '日本語'] },
  { key: 'ko', name: '한국어', deepl: 'KO', flag: '🇰🇷', aliases: ['ko', 'korean', 'korece', '한국어'] },
  { key: 'zh-hans', name: '中文简体', deepl: 'ZH-HANS', flag: '🇨🇳', aliases: ['zh', 'zh-hans', 'chinese', 'cince', 'çince'] },
  { key: 'uk', name: 'Українська', deepl: 'UK', flag: '🇺🇦', aliases: ['uk', 'ukrainian', 'ukraynaca'] },
  { key: 'el', name: 'Ελληνικά', deepl: 'EL', flag: '🇬🇷', aliases: ['el', 'greek', 'yunanca'] },
  { key: 'sv', name: 'Svenska', deepl: 'SV', flag: '🇸🇪', aliases: ['sv', 'swedish', 'isvecce', 'isveççe'] },
  { key: 'da', name: 'Dansk', deepl: 'DA', flag: '🇩🇰', aliases: ['da', 'danish', 'danca'] },
  { key: 'fi', name: 'Suomi', deepl: 'FI', flag: '🇫🇮', aliases: ['fi', 'finnish', 'fince'] },
  { key: 'nb', name: 'Norsk', deepl: 'NB', flag: '🇳🇴', aliases: ['nb', 'no', 'norwegian', 'norvecce', 'norveççe'] },
  { key: 'cs', name: 'Čeština', deepl: 'CS', flag: '🇨🇿', aliases: ['cs', 'czech', 'cekce', 'çekçe'] },
  { key: 'ro', name: 'Română', deepl: 'RO', flag: '🇷🇴', aliases: ['ro', 'romanian', 'rumence'] },
  { key: 'hu', name: 'Magyar', deepl: 'HU', flag: '🇭🇺', aliases: ['hu', 'hungarian', 'macarca'] },
  { key: 'id', name: 'Bahasa Indonesia', deepl: 'ID', flag: '🇮🇩', aliases: ['id', 'indonesian', 'endonezce'] }
];

const flagMap = new Map(LANGUAGES.map((language) => [language.flag, language]));
const keyMap = new Map();

for (const language of LANGUAGES) {
  keyMap.set(language.key.toLowerCase(), language);
  keyMap.set(language.deepl.toLowerCase(), language);

  for (const alias of language.aliases) {
    keyMap.set(alias.toLowerCase(), language);
  }
}

function getLanguageByFlag(flag) {
  return flagMap.get(flag) || null;
}

function getLanguageByInput(input) {
  if (!input) return null;
  return keyMap.get(input.trim().toLowerCase()) || null;
}

function getLanguageChoices() {
  // Discord bir string option için en fazla 25 choice kabul eder.
  // /autotranslate komutunda "Kapat" choice'u da olduğu için burada 24 dil döndürülür.
  return LANGUAGES.slice(0, 24).map((language) => ({
    name: `${language.flag} ${language.name}`,
    value: language.key
  }));
}

function formatLanguageList() {
  return LANGUAGES.map((language) => `${language.flag} ${language.name} (${language.key})`).join('\n');
}

module.exports = {
  LANGUAGES,
  getLanguageByFlag,
  getLanguageByInput,
  getLanguageChoices,
  formatLanguageList
};
