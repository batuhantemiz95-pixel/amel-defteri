# Amel Defteri: Claude için proje notları

Arkadaşlar arasında ortak harcamayı bölüştüren PWA. Önce tatil için yapıldı, artık her türlü ortak aktivite için kullanılıyor. Marka dilinde "seyahat" yerine **"defter"** deniyor.
Slogan: **"Söz uçar, amel kalır."**

- Canlı: https://batuhantemiz95-pixel.github.io/amel-defteri/ (GitHub Pages, `main` dalının kökü)
- Proje iki kişiyle geliştiriliyor; konuşma dili Türkçe.

## Dosyalar

| Yol | Ne |
|---|---|
| `index.html` | **Canlı uygulama** (derlenmiş tek dosya). Elle düzenleme; `kaynak/` içinden derle. |
| `sw.js` | Service worker. Önbellek adı `tk-vNNN`; her canlı sürümde artır. |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png`, `splash-*.png`, `og-image.png`, `favicon.svg`, `badge-96.png` | PWA ve paylaşım görselleri |
| `cloudflare-worker.js` | Push bildirim worker'ı (`amel-bildirim.batuhantemiz95.workers.dev`, FCM) |
| `kaynak/src/app.js` | Uygulamanın bütün mantığı ve ekranları (tek blok) |
| `kaynak/src/head.html` | `<head>` ve CSS (koyu tema, aralık token'ları), splash yer tutucusu |
| `kaynak/src/module.html` | Firebase modül script'i (Firestore modular SDK 10.14.1 + `doc/collection` shim) |
| `kaynak/assets/` | Logo (A2: kanatlı defter + altın hale), maskotlar P1–P3, wordmark, OG, WhatsApp simgesi |
| `kaynak/build.py` | Derleyici. Varsayılan çıktı `kaynak/dist/index.html`; `--canli` ile kökteki `index.html`'e yazar. |
| `kaynak/protobuild.py` | Sahte veriyle çalışan prototip: `kaynak/prototip/app.html` |
| `kaynak/prototip/index.html` | 375×812 telefon çerçevesi ve "kullanıcı yolculuğu" adım menüsü (`journeys.json`) |
| `kaynak/derle.sh` | Deneme derlemesini ve prototipi birlikte üretir. Canlıya dokunmaz. |

**Önemli:** `kaynak/` içindeki kod şu an canlıdaki v2.1'den **daha yeni**. Prototipte onaylanmış ama henüz canlıya çıkmamış değişiklikler var (bkz. "Bekleyenler").

## Çalışma akışı (kesin kural)

1. Her yorum ya da akış değişikliği önce `kaynak/src` dosyalarında yapılır.
2. `sh kaynak/derle.sh` çalıştırılır. Sonuç önce **prototipte** (`kaynak/prototip/index.html`) gösterilir ve test edilir. Test: Playwright/Chrome ile `app.html?go=<adım>`.
3. Canlıya yalnızca proje sahibi açıkça "canlıya çıkalım" dediğinde çıkılır:
   - `kaynak/src/app.js` içinde `VERSION` artırılır.
   - `sw.js` içinde `tk-vNNN` artırılır.
   - `python3 kaynak/build.py --canli` çalıştırılır.
   - Commit ve push yapılır.
4. Her profesyonel yorum ayrıca `ui-ux-pro-max` skill'inin **House Rules** bölümüne eklenir; bundan sonraki bütün uygulamalarda geçerli olur.

## Prototip

- Prototip `?go=<adım>` ile istenen adımdan başlatılabilir. Örnekler: `splash`, `welcome`, `join-sheet`, `join-profile`, `new-form`, `add`, `settle`, `profile`.
- Adım ön ayarları `prototip/proto_early.js` (localStorage) ve `prototip/proto_late.js` (UI eylemleri) içinde.
- Sahte veri: "Batum" defteri, kod **653617**. Push bildirimi kapalı, service worker kapalı.
- Adım menüsü üç sekmeli: **İlk kez** (FTU), **Düzenli** kullanıcı (daha önce hesap oluşturmuş, giriş yapmış kişi; sıfırdan defter açabilir ya da deftere katılabilir), **Uç durumlar** (hatalar, eski kayıtlar). `journeys.json` gruplu yapıda (`g`, `t`, `d`, `journeys`); menü `prototip/nav.py` ile derlemede üretilir.
- Yeni ekran eklenince `journeys.json`'da doğru sekmeye ve `proto_*.js` dosyalarına bir adım ekle.
- **Hesaplaşma senaryoları tablosu:** telefonun sağında (geniş ekranda, 1280 px üstü) seçilebilir tablo; mobilde adım seçicinin sonunda. Kaynak `prototip/scenarios.json` (`id, g, t, me, bal{pid:net bakiye}, claims[[borçlu,alacaklı]], closeAll`); tablo `nav.py` ile üretilir, veri `protobuild.py` ile `proto_late.js`'e gömülür. `?go=sc-<id>`: defterin harcamaları silinir, bakiyeleri veren tek bir çok ödeyenli harcama yazılır, `claims` bekleyen bildirim olarak eklenir. Kişi hep Batuhan (p1). 11 senaryo: tek/çok kişiye borç (bildirilmedi / bildirildi), tek/çok kişiden alacak (bildirim yok / bir kısmı / hepsi bildirildi), benimle ilgisi yok, hepsi kapandı.

## Veri modeli (Firestore)

- `trips/{id}`: name, code, currencies[], rates, ratesAt, ratesSrc, createdAt
- `trips/{id}/people/{pid}`: name, uid, phone, photo, tokens, `iban` (ilk hesap), `ibans: [{name, v}]` (hesap adı + IBAN; en fazla 5)
- `trips/{id}/expenses/{eid}`: amount, cur, title, cat, payer, parts[], date, createdAt, by, editedBy, editedAt
  - Ödemeler `type:'pay'` ile tutulur (TL modunda `mode:'tl'`).
  - **Bölüşme (`split`):** yoksa eşit (`parts` arasında). `amt`: `w:{pid:tutar}` (toplam = tutar olmalı). `rat`: `w:{pid:pay}` (tutar oranla bölünür; `unit:'pct'` yüzde, `unit:'shr'` pay). `adj` (eşit + düzeltme) artık seçilemez; eski kayıtlarda hesaplanır, düzenlenirken `amt`'ye (kişi başı tutar) çevrilir. `items`: `items:[{t,amt,ps[]}]` + `extra` (servis/bahşiş, kalemlere oranla dağılır); `amount` = kalemler + extra.
  - **Birden fazla ödeyen:** `pays:{pid:tutar}` (toplam = tutar); `payer` en çok ödeyen (gösterim için). `parts` her zaman pay alanların listesi.
  - **Harcama ekleme adım adım (3 ekran):** tam ekran sayfalar, üstte 3 parçalı ilerleme çubuğu, altta sticky "Devam". `EXP_STEPS=['info','split']` + onay.
    1. **Harcama ekle** (`info`, yukarıdan aşağı): en üstte fiş kutuları (2 kamera + "+"; fiş diğer alanları doldurduğu için önce gelir; aşağıdaki Fiş maddesi); açıklama (başlık gibi, açılınca imleç burada; klavyede ileri → tutar); ortada tutar kutusu (çerçeveli kart, `clamp(72px,11dvh,96px)`, içinde ortada tutar 34–42 px, ₺ soluk; `inputmode="decimal"`, `amtFit`) ve altında **para birimi chip'leri her zaman** (defterin para birimleri + sonda kesikli **+**; + tam ekran "Para birimi ekle" sayfasını açar (`f.sub='curadd'`, aramalı liste); seçilen para birimi deftere eklenir (`fcuradd`, kur arka planda sessizce çekilir) ve harcamada seçili olur, chip sırası ona kayar); altta kategori chip'leri (tek sıra, yana kaydırmalı; `guessCat`, varsayılan yok), tarih (bugünle dolu, dokununca telefonun takvimi; ileri tarih yok). Kategori/Tarih başlıkları görsel olarak gizli. Bu ekran kaymaz (`.sheet.page.fit`; 640 px'e kadar denendi).
    2. **Nasıl bölünsün?** (`split`): en üstte **Kim ödedi?** (`whoPaid`: yana kaydırmalı avatar sırası, "Sen" başta, çoklu seçim; her ödeyenin başında altın **hare** + altın halka; varsayılan ödeyen kişinin kendisi). Altında Kişi başı / Yüzde / Pay / Kalem sekmeleri. **Kişi başı** (`split:'eq'`, eski Eşit + Tutar birleşti): herkes otomatik listelenir, tutar eşit bölünmüş gelir; isme dokununca kişi çıkar/girer; birinin tutarı yazılınca o satır kilitlenir (`f.lock`) ve kalan tutar diğerlerine eşit bölünür (`eqShares`); alan boşaltılınca yeniden eşite döner. Kilitli satır varsa `amt` + `w` olarak kaydedilir, yoksa `eq`; eski `amt`/`adj` kayıtlar açılınca kilitli satırlarla Kişi başı'na çevrilir. Birden fazla ödeyen seçildiyse hemen Kim ödedi?'nin altında **Kim ne kadar ödedi?** (`payBody`, sadece seçilenler, eşit dolu gelir). **Yüzde** (`split:'rat'`, `unit:'pct'`): alanda % işareti, herkes eşit yüzdeyle başlar; birinin yüzdesi yazılınca o satır kilitlenir (`f.plock`) ve kalan yüzde diğerlerine eşit bölünür (`pctShares`, `splitLocked`); toplam %100 olmalı. **Pay** (`split:'shr'` formda; `rat` + `unit:'shr'` olarak kaydedilir, eski sürüm de oranla doğru hesaplar): herkes 1 payla başlar, satırda −/+ ve sayı (`f.shw`), yanında tutarı; altında "Toplam N pay · 1 pay = ₺X". Eski `rat` kayıtları açılırken toplamı 100 değilse Pay, 100 ise Yüzde olarak açılır. Kişi başı, Yüzde ve Pay'da isme dokununca kişi çıkar/girer. **Kalem**: 1. ekranda fiş eklendiyse fiş görselleri en üstte küçük resim olarak durur (dokununca galeri) ve fişten okunan kalemler kendiliğinden dolar (`f.rcIt`, `autoItems`; kalemlere elle dokunulana kadar fiş eklenip silindikçe yeniden kurulur). Her kalemde herkesin adı yeşil yanık gelir, dokununca çıkar ve silikleşir. Bu sayfa kayabilir. Kalem yönteminde tutar 1. ekrandan gelir: kalemler toplamı tutarı aşamaz, fark kalemlere oranla eklenir (`extra`).
    3. **Onayla** (özet): tutar yalnızca bir kez, en üstte büyük (açıklamayla birlikte; dokununca 1. ekran). Satırlar: Kategori/Tarih → 1, Bölüşme/Ödeyen → 2; fiş varsa "N fiş" satırı → galeri. "Kim ne kadar" listesi yok (kişi başı tutarlar 2. ekranda görünüyor). Altta "Deftere yaz".
    - Her adım "Devam"da doğrulanır (`stepCheck`), hata alanın altında. Özetten satıra dokununca o adım açılır, buton "Tamam" olur, özete döner (`f.ret`); dönerken başka bir adım geçersiz kaldıysa (ör. tutar değişti, tutarla bölüşme tutmuyor) o adım açılır. Var olan harcama doğrudan özetle açılır (çöp kutusu, "Kaydet"). Kayıtta hata varsa ilgili adım açılır.
    - Uygulamanın kendi tuş takımı (`kpPress`, `.kpad`) kodda duruyor ama şu an kullanılmıyor (tutar ayrı ekrandayken denendi).
  - Hesap `sharesOf(e)` ve `paysOf(e)` üzerinden yapılır (`stats`). Formda: `splitBody`, `payBody`, `formExp`, `splitCheck`, `payCheck`, `updSplit`.
- `trips/{id}/receipts/{eid}-{n}`: her fiş ayrı belge (`img` küçültülmüş JPEG data URL, en uzun kenar 1280 px, ~700 KB altı; `eid`, `n`, `by`, `at`). Harcamada `rcpt` = fiş sayısı (eski kayıtlarda `true` → tek belge `receipts/{eid}`; `loadRcpts` ikisini de okur). Listede "· fişli" yazar. Harcama silinince fişler de silinir. Görselleri defterdeki herkes görür. Firebase Storage yerine Firestore kullanıldı (Spark planında Storage yok). **Canlıya çıkmadan:** Firestore kurallarının `trips/{id}/receipts` alt koleksiyonuna da okuma/yazma izni verdiğini kontrol et.
- `codes/{6 hane}` → tripId
- **Kişi ekleme (elle sadece isim yok):** Android'de "Rehberden ekle" telefonun rehber seçicisini açar (Contact Picker API, çoklu seçim). Kişi rehberdeki adı ve numarasıyla geçici olarak eklenir; `src:'rehber'`, `addedBy`. iPhone'da (ve rehber API'si olmayan her yerde) "Kişi ekle" paneli açılır: ad + ülke kodlu telefon, ikisi de zorunlu. Aynı numara defterde varsa eklenmez. Harcama formundan eklenen kişi "Kimler arasında bölünsün?" seçimine de girer. Kod: `addPerson`, `addPeople`, `addPSheet`, `telFromContact`.
- **Kişiyi deftere bağlama** (`checkMe`): Katılan kişinin profil numarası listedeki, henüz kimseye bağlanmamış bir kişinin numarasıyla aynıysa sorulmadan bağlanır ve **adı kişinin kendi profil adıyla güncellenir**. Numarası olmayan eski kayıtlar için ad birebir aynıysa bağlanır. Eşleşme yoksa kişi deftere yeni kişi olarak kendiliğinden eklenir. "Sen kimsin?" paneli kaldırıldı; kişiye hiç sorulmaz.
- `users/{authUid}`: email, `me` (profil: id, name, phone, ibans, photo), `joined[]` (katıldığı defterler), at
  - `me.id` kişinin defterlerdeki kimliği (`people.uid`). Yeni hesapta auth uid'ye eşit; hesabı sonradan bağlayan eski kullanıcılar eski id'lerini korur.
- localStorage anahtarları: `tk_profile`, `tk_joined`, `tk_trip`, `tk_tl`, `tk_push`, `tk_onb`

## Hesap (e-posta + şifre, Firebase Auth)

- Oturum cihazda kalıcı (her açılışta açık). Uygulama silinince oturum gider: "Giriş yap" ile profil ve defterler `users/{uid}`'den geri gelir.
- **Karşılama ekranı (hesabı olmayan kişi):** tanıtım + yan yana **"Hesap oluştur"** (dolu) ve **"Giriş yap"** (çerçeveli), simgesiz. Burada "Deftere katıl" / "Defter aç" yok.
- **Akış:** Hesap oluştur → E-postanı doğrula → Seni tanıyalım → **Defterlerim**. "Deftere katıl" ve "Defter aç" yalnızca Defterlerim ekranında (giriş yapmış kişi) bulunur.
- Profilde hesap kartı: e-posta, "Çıkış yap" (onaylı) ve altında kırmızı metin butonu **"Hesabı sil"**: kısa panel açılır, ne silineceği yazılır, 6 haneli şifreyle onaylanır (Firebase yeni giriş istediği için önce şifreyle yeniden giriş yapılır), sonra `users/{uid}` belgesi ve Auth hesabı silinir, cihazdaki veriler temizlenir. Defterlerdeki harcamalar ve kişi kaydı diğerleri için kalır. Kod: `delAccount`, `S.delAcct`. Hesabı olmayan eski kullanıcılar ana ekranda "Defterlerini güvenceye al" kartı görür.
- **Şifre 6 rakam** (sayısal klavye, sadece rakam yazılır; 111111, 123456, 654321 gibi tekrarlı/sıralı şifreler kayıtta reddedilir: `pinErr`).
- **Haftalık oturum:** Son girişten 7 gün sonra uygulama kilitlenir (`tk_auth_at`, `checkLock`, `vLock`): "Tekrar hoş geldin" ekranı, Face ID / parmak izi ya da 6 haneli şifreyle açılır; "Başka hesapla giriş yap" çıkış yapar.
- **Face ID / parmak izi:** WebAuthn platform doğrulayıcısı (`bioEnable`, `bioCheck`; kimlik `tk_bio`'da, cihaza özel). İlk girişten sonra bir kez "Face ID ile açılsın mı?" sorulur; profildeki hesap kartında aç/kapa anahtarı var. Uygulama silinince ya da çıkış yapılınca kapanır; giriş her zaman şifreyle de yapılabilir. Prototipte Face ID taklidi var.
- Hatalar alanın altında gösterilir: e-posta biçimi, şifre 6 rakam, "Bu e-postayla zaten bir hesap var", "E-posta ya da şifre yanlış". Şifrede göster/gizle var. "Şifremi unuttum" Firebase'den yenileme e-postası yollar.
- **E-posta doğrulama (bağlantıyla):** Kayıttan sonra "E-postanı doğrula" ekranı açılır. Uygulama 4 saniyede bir ve uygulamaya geri dönülünce doğrulamayı kendisi kontrol eder; doğrulanınca kaldığı adımdan devam eder. "Doğruladım", "Bağlantıyı tekrar gönder" (60 sn bekleme) ve "E-postayı değiştir" (doğrulanmamış hesabı siler) var. Doğrulanmamış hesapla giriş yapan da bu ekrana düşer.
- **Maildeki bağlantılar uygulamaya gelir:** `?mode=verifyEmail|resetPassword&oobCode=…` (`ACT`, `runAction`). Doğrulama sonucu ekranı `vActDone`, yeni şifre ekranı `vNewPw`; yeni şifre kaydedilince otomatik giriş yapılır. Android'de kurulu uygulama bağlantıyla doğrudan açılır. iPhone'da bağlantı Safari'de açılır; uygulamaya dönülünce doğrulama algılanır.
- Kod: `kaynak/src/app.js` içinde `AUTH`, `vAccount`, `submitAcct`, `afterAuth`, `syncUser`. Firebase tarafı `module.html` içinde `window.__setAuth`. Prototipte sahte hesap sistemi var (`mock_inline.js`; deneme hesabı demo@amel.app / 482915).
- **Canlıya çıkmadan önce Firebase konsolunda yapılacaklar:**
  1. Authentication → Sign-in method → **Email/Password** açılmalı.
  2. Authentication → Templates: dil Türkçe, gönderen adı "Amel Defteri". **Customize action URL** = `https://batuhantemiz95-pixel.github.io/amel-defteri/` (doğrulama ve şifre bağlantıları uygulamaya gelsin).
  3. Authentication → Settings → Authorized domains listesinde `batuhantemiz95-pixel.github.io` olmalı.
  4. Authentication → Settings → Password policy: "Require" kuralları kapalı kalmalı (6 rakamlık şifreye izin verilsin; minimum uzunluk 6).
  5. Firestore kurallarına şu eklenmeli: `match /users/{uid} { allow read, write: if request.auth != null && request.auth.uid == uid; }`

## Alt gezinme çubuğu ve bildirimler

- Alt çubuk yalnızca sekme köklerinde görünür: **Defterler** (Defterlerim listesi, açılış ekranı), **Bekleyenler** ve **Profil**. Bir defterin içine girilince çubuk gizlenir; geri ok ile listeye dönülür. Kod: `showTabs`, `tabBar`, `curTab`, `data-act="tab"`.
- **Bekleyenler** (`S.view='pend'`, `vPend`, saat simgesi): bütün defterlerde benimle ilgili açık hesaplaşmalar. "Senden bekleniyor" (ödemem gereken ve bildirmediğim / onaylamam gereken) ve "Başkalarından bekleniyor" (onay ya da ödeme beklediğim) olarak iki grup; her satırda üstte defter adı + "Ufuk → Sen · ₺1.200" (dokununca defter açılır, `.pnhead`), altında durum hapı ve **defterdeki aksiyonların aynısı burada da yapılır**: IBAN satırı + Ödediğimi bildir (`pnotify`), Onayla (`pok`), Geri al (`pundo`), WhatsApp hatırlat, IBAN kopyala (`pcopy`). Yazma doğrudan `trips/{tid}/expenses`'e yapılır (defteri açmaya gerek yok), bildirim için `S.tripId` geçici olarak o deftere çevrilir, sonra `loadFeed(true)` ile liste yenilenir (`S.pendL`). Sekmede altın **sayı rozeti** (`.tbadge`) yalnızca "senden bekleniyor" sayısı. Veri `loadFeed` içinde her defter için `tripPend` ile hesaplanır (`S.feed.pend`; `stats`/`settle` defter verisi geçici olarak `S`'ye konup çalıştırılır).
- **Bildirimler** artık sekme değil: **Defterlerim ekranının sağ üstünde zil butonu** (`.rb.bellb`; görülmemiş hareket varsa altın nokta). Bildirimler sayfası (`vActivity`) geri oklu, alt çubuksuz. İçerik aynı: bütün defterlerdeki son harcama ve ödemeler, güne göre gruplu (`loadFeed`, `tk_seen`).
- Sticky butonlar (`.fab`) sekme çubuğu varken çubuğun üstüne çıkar (`body.hastab`). Tam ekran sayfalar ve paneller çubuğun üstünü örter.

## Defter ana sayfası (`vMain`)

- **Başlığın sağ üstünde ayarlar butonu:** kişiler simgesi yerine **maskot** (P1, yuvarlak 44 px, yüz ve hale görünecek şekilde kırpılmış) ve sağ altında altın zeminli küçük **dişli** rozeti (`.rb.mset`, `.gear`; basınca dişli döner). `aria-label` "Defter ayarları"; `data-act="people"` ile defter ayarlarını açar.
- **İki sekme** (başlığın hemen altında, `.seg.mtabs`, `S.mtab`, `data-act="mtab"`; defter açılınca Defter'e döner). Para birimi her iki sekmede kartın sağ üstündeki **açılır menüden** seçilir (`.dcsel`: yalnızca para sembolü + ▾ görünümlü hap (bayrak ve kod yok), üstünde görünmez yerel `<select>`; seçeneklerde sembol + ad ("₾ Lari"); seçim `S.dcur`/`tk_dcur`, bütün defterin gösterim birimi; tek para biriminde yok). Bayrak butonları kaldırıldı. **Defter** sekmesinde ayrı "Harcama ekle" butonu yok: Toplam harcama kartında tutarın sağında belirgin, beyaz, yuvarlak **+** butonu (`.addplus`, 56 px). **Durumum** sekmesinde "Harcama ekle" içeriğin sonunda tam genişlik buton (`.addinl`, sticky değil).
  - **Defter** (genel durum): Toplam harcama kartı (tek tutar, seçili para biriminde + "N harcama"; para birimleri tek tek yazılmaz, birden fazla para birimi varsa "Toplam harcama" yazısının yanında **bilgi (i) butonu** → kısa bottom sheet "Para birimine göre harcama": her satırda solda yuvarlak içinde para sembolü, yanında o para birimindeki tutar ve altında soluk "N harcama"; sağda seçili birimdeki karşılığı ve altında soluk kur ("1 Lari = 18,15 ₺"; 1'den küçükse ters çevrilir: "1 Dolar = 2,69 ₾"); satırlar toplama işlemi gibi: sembol sütununda satırların arasında ara çizgilerle aynı renkte **+** işaretleri (`.cplus`/`.cpi`), ara çizgiler sembolden değil tutar/harcama sayısı hizasından başlar; Toplam'ın üstündeki son çizgi tam genişlik ve daha kalın (`.cplus.eq`); en altta solda Toplam, sağda seçili birimde toplam; bu panelde ayrı kur notu yok; `S.curInfo`, `S.curBreak`, `data-act="curinfo"`; seçilen birim `stats(dc)` ile kurla çevrilir; varsayılan TL; `mode:'tl'` defterde TL'ye sabit), altında 2 **hızlı işlem butonu** (`.qas.q2`/`.qa`, simge + ad): **Kim ne harcadı**, **Harcamalar**; her biri aşağıdan açılan tam ekran sayfayı açar (`data-act="msec"`, `S.msheet`, `S.msecHtml`). Onların altında doğrudan **Kalan hesaplaşmalar** bölümü (başlık + "N ödeme"), tek kart (`.stc`). **Önce benimle ilgili satırlar** (`stMine`, `.stm`, büyük): iki avatar + "Sen → Tunç" + tutar, sağda simge butonlar; altında **durum hapı** (`.spill`; altın = sıra bende, gri = başkasını bekliyor) ve gerekiyorsa tam genişlik buton. Sonra "Ekipteki diğerleri" alt başlığıyla **diğer satırlar** (`stOther`, `.st2.oth`): soluk, tek satır, sağda yalnızca durum yazısı, buton yok. Kartın altında yalnızca **"Hesaplaşmayı paylaş"** (WhatsApp, kalan ödemelerin özeti); "Defteri kapat" kaldırıldı (`payall` kodu duruyor, arayüzde yok). Defter sayfasında kur notu yok. Borç yoksa "Amel tamam".
  - **İki adımlı kapanış** (`stInfo`, `claimOf`): 1) Borçlu "Ödediğimi bildir"e basar → `type:'pay'` kaydı **`pend:true`** ile yazılır (`addPay(x,true)`); `stats` bekleyen ödemeyi saymaz, borç durur. 2) Alacaklı "Aldığımı onayla"ya basar → kayıt `pend:false, okBy, okAt` olur, hesaplaşma kapanır (`payok`). Borçlu bildirimini "Geri al" ile silebilir (`claimundo`). Durumlar: borçlu, bildirim yok → "Ödemen bekleniyor" (altın) + **IBAN satırı** (`ibRow`, `.ibrow`: çerçeveli tam genişlik buton; solda kalın "IBAN" + varsa hesap adı, altında maskeli numara "TR12 •••• 4567", sağda kopya simgesi + "Kopyala"; simge tek başına anlaşılmıyordu; bildirim yapıldıktan sonra gizlenir) + **Ödediğimi bildir**; borçlu, bildirdi → "Tunç'tan onay bekleniyor" (gri) + Geri al; alacaklı, bildirim yok → "Ödeme bekleniyor" (gri) + WhatsApp hatırlat; alacaklı, bildirildi → "Batuhan ödediğini bildirdi" (altın) + **Onayla** (durum hapı zaten "X ödediğini bildirdi" dediği için tek kelime yeterli); diğerleri → "Ödeme bekleniyor" / "Onay bekleniyor". Onayı yalnızca alacaklı verir. Harcamalar listesinde bekleyen ödeme "Ödeme · onay bekliyor" yazar. Durumum'daki Hesaplaşmam rozeti yalnızca sıra bende olan satırları sayar. **Not:** canlıdaki eski sürüm `pend` alanını bilmez, bekleyen bildirimi ödenmiş sayar; herkes yeni sürüme geçince sorun kalmaz. Prototip adımları: `settle`, `paid`, `settle-wait`, `settle-in` (Tunç gözüyle), `payok`.
  - Aynı satır bileşeni Hesaplaşmam sayfasında da kullanılır. **Kullanılan kur** kartı defter ana sayfasında değil, **Seyahat ayarları**nda Para birimleri'nin altında (`rateCardHtml`; salt okunur: "Piyasa kuru · tarih saat"). **Kur elle değiştirilemez:** her zaman otomatik piyasa ortası kur (`open.er-api.com`, günlük güncellenen orta kur; Google'ın gösterdiği türden). Defter açılınca kur 1 saatten eskiyse yenilenir (`fetchRates`); eski elle girilmiş kurlar (`ratesSrc:'elle'`) ilk açılışta otomatik kurla değiştirilir. Kullanılan kur ayrıca kart olmadan, zemine yazılmış gibi soluk, küçük, ortalı bir not olarak (`.ratenote`: "1 ₾ = 18,15 ₺ · 1 $ = 48,85 ₺" / "Piyasa kuru · tarih saat") şu yerlerde görünür: **Para birimine göre durumun** panelinin altında (Tamam'ın üstünde) ve **Hesaplaşmam** sayfasında listenin altında. Defter sayfasında ve sekmelerde yok. Yalnızca TL dışında para birimi varsa.
  - **Durumum**: **Durumun** kartı ("Durumun" yazısının yanında, çok para birimliyse **bilgi (i) butonu** → kısa bottom sheet "Para birimine göre durumun": her para biriminde Borcun/Alacağın, işaretli tutar, ≈ seçili birimde, en altta Net; `S.meInfo`, `S.meBreak`, `data-act="meinfo"`; net durum tek işaretli tutar: eksi kırmızı, artı yeşil, sıfırsa "Amel tamam"; altında yazılı "kime ödeyeceksin" satırı yok, yerine **Ödediğin / Payın**). Altında 2 hızlı işlem butonu: **Hesaplaşmam** (kişinin ödeyeceği/alacağı satırlar, bekleyen sayı altın rozet) ve **Harcamalarım** (kişinin ödediği ya da payı olan harcamalar ve dahil olduğu ödemeler); ikisi de tam ekran sayfa açar (`S.msecHtml.myst`, `S.msecHtml.myexp`).

## Ürün ve tasarım kuralları (özet; ayrıntılar skill'de)

- **Keşif önce:** İlk açılışta form yok; tanıtım ve "Hesap oluştur" / "Giriş yap" görünür. Hesap ve profil, defter işlemlerinden önce tamamlanır; deftere katılma ve defter açma Defterlerim ekranından yapılır.
- Karşılama ekranında (hesabı olmayan kişi), butonların üstünde 3 adımlı görsel ve metinli tanıtım bulunur. Giriş yapmış ama henüz defteri olmayan kişi tanıtımı değil, boş durumu görür: maskot + "Henüz defterin yok" + tek satır. Liste başlığı "Defterlerim". Açılışta yaklaşık 1,5 sn'lik animasyonlu splash oynar.
- **CTA dili:** Defter aç, Deftere katıl, Hesaplaşmayı paylaş, Arkadaşlarını çağır. Hesaplaşmada borçlu "Ödediğimi bildir", alacaklı "Onayla" (geçmiş zaman tek kelime durum gibi okunuyor; durum ayrı hapta).
- **Aralıklar:** yalnızca 4/8/12/16/24/32/48 px. Sayfa kenarı 20 px. Ana butonlar sticky.
- **Hatalar:** her zaman ilgili alanın altında, canlı gösterilir; toast kullanılmaz. Seçim gerektiren alanlarda varsayılan seçim olmaz.
- **Metin alanları:**
  - Yazarken sağda temizleme ×'i çıkar.
  - IBAN alanında Yapıştır butonu var.
  - Telefonda bayraklı, aramalı ülke kodu seçici kullanılır. Hane sayısı ülkeye göre sınırlı (`DIALS` içinde min–max; TR 10, GE 9, DE 10–11…). Fazla hane yazılamaz, eksikse alanın altında hata çıkar.
  - Profilde sadece IBAN alınır (hesap adı + IBAN, birden fazla eklenebilir).
- **Kaydırma ihtimali olan yerde bottom sheet yok (genel kural).** Uzun ya da büyüyebilen içerik (para birimi listesi, ülke kodu listesi, bölüşme paneli, kim ödedi paneli) tam ekran sayfa olarak açılır: `ov full` + `sheet page`, başlıkta geri oku (`pageHead`), altta sticky `pfoot` buton. Harcama ekleme adımları ve özeti de tam ekran sayfadır. Bottom sheet sadece kısa ve sabit içerik için: onay, kod girme, kişi ekleme, kategori, tarih, para birimi.
- Metin butonları altı çizili olmaz. Sürüm yazısı ya da altbilgi gösterilmez.
- **Nasıl yapılır / ne olacak anlatan yardım yazısı yok.** Hiçbir ekranda "şuna bas, sonra şu olur" türü açıklama satırı olmaz; yeni ekranlara da eklenmez. Ekran başlık, alanlar ve butonlarla kendini anlatır. İstisnalar: hata mesajları (nasıl düzeltileceğini söyler), boş durum satırı ve gizlilik bilgi kutusu.
- **Para birimleri:** bayrak + sembol + ad şeklinde gösterilir. **Yeni defter formunda para birimi sorulmaz** (defter TL ile açılır); para birimi harcama ekranında chip'lerin sonundaki + ile eklenir. Defter ayarlarında `curPick` bileşeni duruyor. Ayarlarda sadece defterde seçili para birimleri görünür; Ayarlarda harcamada kullanılan ya da son kalan para birimi kaldırılamaz, hata panelin içinde çıkar (`toggleTripCur`).
- Sadece koyu tema kullanılır. Arka plan `#16151d`, birincil buton beyaz, font Manrope.

## Bekleyenler

- [ ] Prototipteki değişiklikleri onaylanınca canlıya çıkar (v2.2). Bekleyen bir dosya da var: güncellenmiş `og-image.png`.
- [ ] Açık sorular:
  - "Seyahat ayarları" → "Defter ayarları" ve kalan "seyahat" metinleri.
  - Profil düzenleme ekranında da bilgi kutusu kullanmak.
- [ ] **Fişler (1. adım, en üstte):** gri zeminli 2 kamera kutusu ve sonunda her zaman bir "+" kutusu (`rcptRow`, `.rtile`); eklenen fiş kutuya yerleşir, sağ üst köşesindeki × ile silinir (`rcrm`); sayı sınırsız (satır yana kayar). Boş kutuya dokununca kısa panel: **Fotoğraf çek** (`#rccam`, `capture="environment"`) / **Galeriden seç** (`#rcgal`, çoklu seçim). Her fotoğraf küçültülür (`shrinkImg`) ve `readReceipt` ile okunur: tutar fişlerin toplamı olur (`rcSum`, elle değiştirilmediyse; fiş silinince düşülür), mekân adı (açıklama boşsa), kategori (elle seçilmediyse), tarih dolar. Dolu kutuya dokununca tam ekran galeri (`rcView`; yana kaydırma, "2 / 4" sayacı, çöp kutusuyla o fişi kaldırma). Okunamazsa fotoğraf yine eklenir, hata kutuların altında. Prototipte sahte okuma ve sahte fiş görseli var (`fakeRcpt`). **Gerçek okuyucu henüz yok:** `window.RCPT_URL` tanımlanınca fotoğraf oraya POST edilir, `{merchant,total,date,cat,items:[{t,amt}]}` JSON beklenir (`items` Kalem bölüşmesini doldurur).
- [x] **Fiş tarama (Kalem):** "Fişi kamerayla tara · Yakında" butonu kaldırıldı; kalemler 1. ekrandaki fişlerden gelir.
