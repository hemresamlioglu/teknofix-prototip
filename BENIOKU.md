# TeknoFix – İş Emri ve Onay Takip Prototipi

## Nasıl açılır?
1. Bu klasördeki **`index.html`** dosyasına çift tıklayın. Prototip tarayıcıda (Chrome, Edge veya Firefox) açılır.
2. İnternet bağlantısı, kurulum veya sunucu gerekmez.

## Nasıl kullanılır?
- **Aktif Rol** (sağ üst): Servis Kabul Görevlisi / Teknik Servis Teknisyeni / Atölye Yöneticisi. Ayrı bir giriş sistemi yoktur, roller buradan seçilir. Yetkisi olmayan bir roldeyken butonlar pasif olur ve ekranda hangi role geçilmesi gerektiği yazar.
- **TR / EN**: Arayüz dili.
- **Prototip verilerini sıfırla** (en alt sağ): Tüm verileri başlangıç haline döndürür. Her kullanıcı denemesinden önce kullanın.

## Denenebilecek senaryolar
| Senaryo | Adımlar |
|---|---|
| **Normal akış** | 1. sekmede yeni bir seri no (ör. `SN-1234567`) ile iş emri açın → Teknisyen rolünde 3. sekmede arıza kalemi ekleyin → Servis Kabul rolünde 2. sekmede Onayla + kutucuk + Kaydet → Teknisyen: Onarımı Tamamla → Servis Kabul: Cihazı Teslim Et ve Kapat |
| **İstisna 1 – Ek arıza ve kısmi ret** | 2. sekmede #1055: Sağ Menteşe "Onayla", Yeni Batarya "Reddet", kutucuğu işaretleyip kaydedin. Toplam 3.600 TL olur ve batarya fişte "yapılmayacak" görünür. Teknisyen ekranında, onaylanmamış kalem varken onarım kilitlidir. |
| **İstisna 2 – Aynı arızayla geri gelen cihaz** | 1. sekmede `SN-8849201` yazıp "Geçmişi Sorgula". 12 gün önceki #1042 bulunur ve yeni iş emri ona bağlanır. |
| **Ek istisnalar** | Eksik alanla kayıt açma uyarısı · Açık iş emri olan cihaza (ör. `SN-7731045`) ikinci kayıt engeli · Tüm kalemlerin reddedilmesi (#1058) → onarımsız iade |
| **Yönetim raporu** | Atölye Yöneticisi rolünde 4. sekme: KPI kartları (örnek veri), aksiyon önerisi, yük testi politikası (aktif edilince teknisyen ısınma onarımlarında yük testi onayı vermeden onarımı tamamlayamaz) ve canlı sayaçlar. |
| **Operasyonel çıktı** | 2. sekmedeki "Müşteri Onay ve Teslim Özeti Fişi". "Fişi Yazdır" ile yazdırılabilir. |

## Simüle edilen kısımlar
- **Veritabanı:** Veriler tarayıcının yerel hafızasında (localStorage) tutulur. Gerçek sistemde bulut PostgreSQL veritabanı kullanılacaktır.
- **WhatsApp / E-posta onay bildirimi:** Gönderim yapılmaz. Onay kanalı yalnızca kayda yazılır ve "[SİMÜLE]" olarak etiketlenir.
- **KPI kartları:** Rapordaki Kasım 2026 örnek verisini gösterir. Alttaki tablo prototipte yapılan işlemlerden canlı hesaplanır.
- **Yük testi politikası:** Gerçek bir kural motoru yoktur, prototip içinde simüle edilir.

## Dosyalar
- `index.html`: sayfa
- `style.css`: görünüm
- `app.js`: iş kuralları (onarım kilidi, kısmi onay/ret, geçmiş eşleştirme, KPI hesapları)
