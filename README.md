# PulseFit | CEN227 Internet Programming

PulseFit, Çukurova Üniversitesi CEN227 dersi için hazırlanmış bir spor salonu sitesidir. HTML, CSS ve JavaScript kullanır. Haftalık programda altı branş, altı eğitmen ve toplam 14 örnek ders vardır.

## Çalıştırma

Proje klasöründeki `dersler.html` dosyasını tarayıcıda açın. Yerel HTTP sunucusu kullanmak için aynı klasörde aşağıdaki komutu çalıştırın.

```sh
python -m http.server 5500 --bind 127.0.0.1
```

[Dersler sayfasını açın](http://127.0.0.1:5500/dersler.html). Sunucuyu Ctrl+C ile durdurabilirsiniz. Site için paket kurulumu, derleme ve internet bağlantısı gerekmez.

## Sayfalar ve kullanıcı akışı

| Sayfa | Kullanıcı ne yapabilir? |
|---|---|
| `dersler.html` | Branş veya eğitmen adıyla arar, seviyeye göre süzer ve karttan eğitmene geçer. |
| `egitmen.html?brans=yoga` | Yoga eğitmeninin profilini ve haftalık seanslarını görür. Seans kartı programda gün ve branşı birlikte seçer. Yorum ve deneme dersi formları tarayıcıda demo olarak çalışır. |
| `uyelik.html?brans=yoga` | Seçili branşla açılan formu doldurur. Hatalar alanların yanında gösterilir. Bilgiler doğruysa ekranda onay mesajı görünür. |
| `program.html` | Tüm seansları gün ve saat sırasıyla görür. Gün ve branşı birlikte filtreleyebilir ve ilgili eğitmene geçebilir. |

Üyelik formunu örnek bilgilerle deneyebilirsiniz. Bilgiler kaydedilmez veya gönderilmez.

## Dosya düzeni

- Kök dizin dört HTML sayfasını ve Git ayarlarını içerir.
- `assets/css/style.css` ortak tasarımı, klavye odağını ve ekran genişliğine göre yerleşimi tanımlar.
- `assets/js/data.js` branşları, eğitmenleri ve seansları tutar. Yeni branşın benzersiz kimliğini, eğitmenini ve yerel görselini burada tanımlayın. Seansın eğitmen kimliği branşın eğitmeniyle eşleşmelidir.
- `assets/js/app.js` gezinmeyi ve ortak veri yardımcılarını içerir. Dört sayfanın davranışı aynı adlı dört JavaScript dosyasındadır.
- `assets/images/` yerel WebP fotoğraflarını ve site simgesini içerir.
- `docs/` resmî ödevi, [proje planını](docs/PROJE_PLANI.md), [görev dağılımını](docs/GOREV_DAGILIMI.md) ve [test planını](docs/TEST_PLANI.md) içerir.

## Sayfa sorumluları

| Sayfa | Dosya | Geliştirme sorumlusu | Öğrenci numarası |
|---|---|---|---|
| Dersler ve Branşlar | [dersler.html](dersler.html) | Hasan Arıcı | 2023555008 |
| Eğitmen Profili | [egitmen.html](egitmen.html) | Şükrü Yeniçıktı | 2023555084 |
| Üyelik Başvuru Formu | [uyelik.html](uyelik.html) | Yaşar Aslantaş | 2023555012 |
| Haftalık Ders Programı | [program.html](program.html) | Furkan Selim Gönç | 2023555043 |

**Şükrü Yeniçıktı** dört sayfanın entegrasyonunu ve sunum hazırlığını koordine eder. Sunumda Yaşar'ın geliştirdiği üyelik formunu Şükrü anlatır.

Sayfalarda değişiklik yaptıktan sonra [test planındaki adımları](docs/TEST_PLANI.md) uygulayın.

## Projeyi GitHub’dan alma

```sh
git clone https://github.com/hxarici/cen227-spor-salonu.git
cd cen227-spor-salonu
```

## Ekip geliştirme düzeni

Her üye kendi klonunda güncel main üzerinden görev dalı açar. Hasan için örnek akış aşağıdadır.

```sh
git switch main
git pull --ff-only
git switch -c feature/dersler-guncelleme
# Değişikliği yapın ve ilgili testleri çalıştırın.
git add dersler.html assets/js/dersler.js
git commit -m "Branş listesini güncelle"
git push -u origin feature/dersler-guncelleme
```

Diğer işlerde `feature/uyelik-yasar`, `feature/program-furkan` ve `feature/egitmen` dallarını kullanın. GitHub'da **Compare & pull request** ile hedefi main seçin. PR açıklamasına değişen davranışı ve denenen senaryoları yazın. Bir ekip arkadaşı kodu ve sayfalar arası akışı kontrol ettikten sonra **Merge pull request** ile birleştirin. Sonraki işe başlamadan önce yerel main dalını güncelleyin.
