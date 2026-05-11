# Transium Discord Çeviri Botu

Discord.js v14 ve DeepL API ile çalışan sade çeviri botu.

## Özellikler

- İzin verilen kanallarda mesaja bayrak emojisi eklenince o bayrağın diline çevirir.
- `/autotranslate dil` ile kullanıcının yazdığı mesajları otomatik seçilen dile çevirir.
- `/autotranslate off` ile otomatik çeviriyi kapatır.
- `/languages` ile desteklenen dil/bayrak listesini düz mesaj olarak gösterir.
- Çıktılar embed içermez ve orijinal mesaja yanıt verir: `🇹🇷 çevrilmiş metin` formatındadır.
- Etiketleri ikinci kez pingletmez; mesajlar `allowedMentions: { parse: [] }` ile gönderilir.
- Kanal izni, cooldown, kısa süreli cache ve kalıcı otomatik çeviri ayarları içerir.

## Kurulum

```bash
npm install
cp .env.example .env
```

`.env` dosyasını doldur:

```env
DISCORD_TOKEN=...
DISCORD_CLIENT_ID=...
DEEPL_API_KEY=...
ALLOWED_CHANNEL_IDS=kanal_id_1,kanal_id_2
```

Bot invite edilirken şu izinler gerekir:

- `Send Messages`
- `Read Message History`
- `Add Reactions`
- `Use Slash Commands`
- `View Channel`

Developer Portal tarafında şu intentleri aç:

- `Message Content Intent`
- `Server Members Intent` gerekli değildir.

## Slash komutları kaydetme

Sunucuya hızlı kayıt için `.env` içinde `DISCORD_GUILD_ID` doldur:

```bash
npm run register-commands
```

Global kayıt için `DISCORD_GUILD_ID` boş bırakıp aynı komutu çalıştır.

## Çalıştırma

```bash
npm run dev
```

veya:

```bash
npm start
```

## Kullanım

Bir İngilizce mesaja `🇹🇷` reaksiyonu ekle:

```text
🇹🇷 Merhaba dünya
```

Otomatik çeviri aç:

```text
/autotranslate dil: Türkçe
```

Otomatik çeviri kapat:

```text
/autotranslate dil: off
```

Desteklenen dilleri gör:

```text
/languages
```

## Notlar

- Bot kendi mesajlarını çevirmez.
- Botların mesajları çevrilmez.
- İzinli kanal listesi boş bırakılırsa tüm kanallar izinli kabul edilir.
- Discord mesaj sınırı için uzun çeviriler 2000 karaktere göre parçalara ayrılır.
