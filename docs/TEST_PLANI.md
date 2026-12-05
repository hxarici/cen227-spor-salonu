# PulseFit test planı

README'deki yöntemlerden biriyle siteyi açın. Tarayıcı konsolunu ve Ağ panelini açık tutun. Form için kurmaca veri kullanın.

| Senaryo | Beklenen sonuç |
|---|---|
| Dört sayfayı doğrudan açın ve menü bağlantılarını izleyin. | Her sayfa açılır. Etkin sayfa menüde belirtilir. |
| Listede Başlangıç seviyesini seçin, sonra YOGA yazın. | Önce Yoga ve Pilates, ardından yalnızca Yoga görünür. |
| Aramaya xyz yazın. | Kart kalmaz ve sonuç bulunamadığı açıklanır. |
| Altı branşın kart bağlantılarını açın. | Profilde data.js ile eşleşen isim, fotoğraf ve seanslar görünür. |
| Parametresiz, ardından ?brans=gecersiz ile profili açın. | İlkinde varsayılan profil, ikincide hata mesajı ve derslere dönüş görünür. |
| Yoga profilinden forma ve haftalık programa ayrı ayrı geçin. | Her iki sayfada Yoga seçilidir. |
| Formu boş gönderin. | Sekiz zorunlu alan hata verir. Odak ilk geçersiz alana geçer. |
| E-postaya hata, telefona abc05551234567, yaşa 121 girin. | Üç alanda açıklama görünür. Yaş için kesirli değer de reddedilir. |
| Geçerli örnek ad, soyad, demo@example.com, 0555 123 45 67, yaş 27, paket ve branş girip koşulları kabul edin. | Demo başarı mesajı görünür. Formdan ağ isteği çıkmaz. |
| Programı açın ve tüm gün/branş çiftlerini deneyin. | Başlangıçta 14 seans vardır. İki filtre birlikte uygulanır. Eşleşme yoksa mesaj çıkar. Sıfırlama tüm satırları getirir. |
| Her satırdaki eğitmen, salon ve saat aralığını inceleyin. | Branş-eğitmen kimlikleri eşleşir. Bitiş ile başlangıç farkı ders süresidir. Günler ve saatler artan sıradadır. |
| 320, 390, 768 ve 1366 piksel genişlikte dört sayfayı açın. | Sayfanın tamamında yatay taşma olmaz. Dar ekranda program tablosu kendi alanında kaydırılır. |
| Mobil menüyü açıp bağlantı seçin. Tab ile form ve filtreleri gezin. | Menü kullanılabilir, odak görünür ve alan etiketleri okunabilir. |
| Konsolu, yerel görsel isteklerini ve README çalıştırma adımını kontrol edin. | Sayfalar, betikler ve görseller yüklenir. JavaScript hatası görülmez. |
| Yoga profilindeki bir seans kartını açın. | Programda kartın günü ve Yoga seçilir. Saat ve salon seansla eşleşir. |
| Eğitmeni değiştirip tarayıcıda Geri düğmesine basın. | Adres, seçili eğitmen ve gösterilen profil birlikte geri döner. |
| Profilde önce boş, sonra geçerli yorum ve deneme dersi talebi gönderin. | Boş alanlar işaretlenir. Geçerli yorum listeye eklenir, deneme talebinde seçilen seans için demo onayı görünür. |
