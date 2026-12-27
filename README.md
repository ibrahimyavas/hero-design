# Hero Craft

**Türkçe** · [English](README.en.md)

Yapay zekâ asistanları için tek işe odaklı bir skill: web sitelerinin ilk ekranını (hero) tasarlar, kodlar ve onarır. Yerleşim, başlık, görsel, giriş animasyonu, telefon hâli ve son kontrol bu işin içindedir.

Claude, Gemini, ChatGPT ve Codex için kurulum aşağıda.

![Skill ile yapılan üç deneme: taş otel, kahve değirmeni, ön muhasebe programı](docs/trial.webp)

*Deneme istekleriyle üretilen üç hero, bilgisayar ve telefon hâliyle. Markalar hayalidir.*

## Ne yapar

1. Koda başlamadan yönü, iddiayı, yerleşimi ve hareketi beş satırda yazar.
2. Önce hareketsiz ve bitmiş görünen sayfayı kurar, animasyonu en sona bırakır.
3. Teslimden önce taşmayı, karşıtlığı, telefonda düğmenin görünürlüğünü ve hareketi azaltma tercihini denetler.

Uymadığında durduğu kurallar: başlık ilk görünür, giriş 1,2 saniyede biter, ilk ekran 2 MB'ı geçmez, uydurma müşteri ya da rakam yazılmaz, Türkçe harfler (İ, ş, ğ, ç) kesilmez.

## Kurulum

| Nerede kullanacaksınız | Dosya |
|---|---|
| Gemini uygulaması | [hero-craft-gemini.zip](dist/hero-craft-gemini.zip) |
| ChatGPT | [hero-craft-chatgpt.zip](dist/hero-craft-chatgpt.zip) |
| Claude | [hero-craft-full.zip](dist/hero-craft-full.zip) |
| Gemini CLI, Codex, Claude Code | Bu depo |

Dosya sayfasında **Download raw file** düğmesiyle indirin; zip'i açmanız gerekmez.

### Gemini uygulaması

1. Bilgisayarda [gemini.google.com](https://gemini.google.com) adresini açın.
2. Kenar çubuğunda **Customize → Skills** bölümüne girin. Görünmüyorsa önce **More**'a basın.
3. **Create → Upload** deyip `hero-craft-gemini.zip` dosyasını seçin, sonra **Create**'e basın.
4. Sohbette `/` yazıp `hero-craft`'ı seçin ya da isteğinizi doğrudan yazın.

Google şu an 18 yaş üstü kişisel hesapları destekliyor; dosya yükleme telefonda yok. Gem'lerin yerini skill'ler aldı. Kaynak: [Gemini yardım sayfası](https://support.google.com/gemini/answer/17094296).

### ChatGPT

1. [chatgpt.com/plugins](https://chatgpt.com/plugins) adresini web'de açın.
2. **Add ZIP file** ile `hero-craft-chatgpt.zip` dosyasını seçin ve eklentiyi kurun.
3. Sohbette `@` yazıp **Hero Craft**'ı seçin.

Yükleme seçeneği hesabınıza ve çalışma alanınıza göre görünmeyebilir. Özel GPT'ler kaldırıldığı için bu paket eklenti biçimindedir. Business, Enterprise ve Edu hesaplarında **Plugins → Skills → Add → Upload from your computer** yoluyla `hero-craft-gemini.zip` dosyasını skill olarak da yükleyebilirsiniz. Kaynak: [eklentiler](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt), [skill'ler](https://help.openai.com/en/articles/20001066).

### Claude

Skill yönetimi sayfasında `hero-craft-full.zip` dosyasını yükleyin.

### Gemini CLI

```bash
gemini skills install https://github.com/ibrahimyavas/hero-design
```

### Codex

```bash
git clone https://github.com/ibrahimyavas/hero-design ~/.agents/skills/hero-craft
```

Sonra `$hero-craft` yazarak çağırın. Bu klasörü Gemini CLI da okur; ikisini de kullanıyorsanız tek kopya yeter.

### Claude Code

```bash
git clone https://github.com/ibrahimyavas/hero-design ~/.claude/skills/hero-craft
```

## Örnek istekler

- "Urla'da dokuz odalı taş bir otel açıyoruz, fotoğrafımız yok. Girişini yap."
- "Bu sayfanın ilk ekranı sıradan duruyor, düzelt."
- "El yapımı kahve değirmenimiz kaydırdıkça açılsın, içi görünsün."

## Uygulama ile kod aracı arasındaki fark

| | Gemini ve ChatGPT uygulamaları | Claude ve kod araçları |
|---|---|---|
| Yöntem, yerleşimler, kurallar, kontrol listesi | Var | Var |
| Bağımsız CSS ve JavaScript parçaları | Var | Var |
| 24 hazır React hero'su ([görüntüleri](contact-sheet.png)) | Yok | Var |
| Sayfayı tarayıcıda açıp ölçen betik | Yok | Var |

Sohbet uygulaması sayfayı tarayıcıda açıp ölçemez; skill bunu açıkça söyler ve sizden ekran görüntüsü ister. En iyi sonuç kod araçlarında alınır.

## Ne kadar sınandı

- Claude ile üç istek, skill'li ve skill'siz denendi: skill'li çalışma 21 ölçütün 21'ini, skill'siz çalışma 20'sini karşıladı. Fark küçük; skill'li çalışma yaklaşık %31 daha fazla token harcadı. Belirgin kazanç, taş üzerine oyulan adın okunurluğundaydı.
- Skill bu denemeden sonra düzeltildi, düzeltilmiş hâli yeniden karşılaştırılmadı.
- Gemini ve ChatGPT paketleri resmî yükleme kurallarına göre hazırlandı; bu uygulamaların içinde henüz denenmedi.
- Ölçüm betiği yalnızca Windows'ta Edge ile çalıştırıldı.

Sorun görürseniz [bildirin](https://github.com/ibrahimyavas/hero-design/issues).

## Klasörler

| Klasör | İçinde |
|---|---|
| `SKILL.md` | Ana yönergeler |
| `build/`, `motion/`, `review/` | Yerleşim, tipografi, hareket ve kontrol rehberleri; bağımsız CSS ve JS |
| `kit/` | React + Tailwind hero'ları ve parçaları |
| `sources/` | three.js, anime.js ve diğer kaynaklardan çıkarılan notlar |
| `apps/` | Uygulama sürümünün yönergesi ve ChatGPT eklenti tanımı |
| `dist/` | Yüklemeye hazır zip'ler |
| `evals/` | Deneme istekleri ve ölçütleri |

Dosyaların tam listesi ve bilinen kusurlar: [INVENTORY.md](INVENTORY.md). Bir dosyayı değiştirince paketleri yenileyin:

```bash
node scripts/build-packages.mjs
```

## Lisans

[MIT](LICENSE). Başka projelerden uyarlanan parçalar: [THIRD_PARTY_LICENSES.md](kit/THIRD_PARTY_LICENSES.md).
