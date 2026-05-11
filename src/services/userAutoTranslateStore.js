const fs = require('fs');
const path = require('path');

function createUserAutoTranslateStore(filePath) {
  const absolutePath = path.resolve(process.cwd(), filePath);
  let users = new Map();

  function load() {
    try {
      if (!fs.existsSync(absolutePath)) return;
      const raw = fs.readFileSync(absolutePath, 'utf8');
      const parsed = JSON.parse(raw);
      users = new Map(Object.entries(parsed.users || {}));
    } catch (error) {
      console.error('Otomatik çeviri tercihleri okunamadı:', error);
      users = new Map();
    }
  }

  function save() {
    fs.mkdirSync(path.dirname(absolutePath), { recursive: true });
    fs.writeFileSync(
      absolutePath,
      JSON.stringify({ users: Object.fromEntries(users.entries()) }, null, 2),
      'utf8'
    );
  }

  function get(userId) {
    return users.get(userId) || null;
  }

  function set(userId, language) {
    users.set(userId, {
      key: language.key,
      deepl: language.deepl,
      flag: language.flag,
      name: language.name
    });
    save();
  }

  function remove(userId) {
    const removed = users.delete(userId);
    save();
    return removed;
  }

  load();

  return {
    get,
    set,
    remove
  };
}

module.exports = {
  createUserAutoTranslateStore
};
