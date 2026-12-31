# GAMBA FARM

Ege köyünde geçen, telefonda oynanan 3D çiftlik oyunu. Derleme gerekmez, dosyalar olduğu gibi çalışır.

## GitHub'dan çalıştırma

1. Dosyalar bu deponun ana dizininde hazır.
2. Depoda **Settings > Pages** bölümünü aç. Kaynak olarak `main` dalını ve `/ (root)` klasörünü seç.
3. Verilen adresi iPhone'da Safari ile aç, Paylaş menüsünden **Ana Ekrana Ekle** de. Oyun tam ekran açılır.

## Dosyalar

- `js22/data.js`: ürünler, süreler, fiyatlar, binalar, araziler, görevler. Denge ayarı buradan yapılır. Baştaki `AYAR` bloğunda kombo, sandık, seviye hediyesi ve komşuluk etkileri tek tek kapatılabilir (`acik:0`).
- `js22/game.js`: oyun kuralları ve kayıt.
- `js22/world.js`: 3D harita, kamera, dokunma, hayvanlar ve karakterler.
- `js22/models.js`: yedek 3D modeller. Asıl modeller `assets/m/veri-22.json` içinde.
- `js22/ui.js`, `css/oyun-22.css`, `css/tema-22.css`: menüler ve görünüm.
- `js22/sound.js`, `assets/sesler-22.json`: oyun, hayvan ve doğa sesleri.

## Kayıt

Kayıt oyuncunun tarayıcısında durur. Ayarlar > Yedek kodu ile başka telefona taşınır.

## Lisanslı parçalar

three.js (MIT), Titan One ve Baloo 2 yazı tipleri (SIL Open Font License).

Sesler CC0 1.0: Kenney (kenney.nl), OpenGameArt ve Freesound yazarları (game-sound-effects paketi), SFX Kit by Wyzowl (sfx-brain-kit paketi).

Dokunma, taşıma, hasat, bina ve kutlama sesleri ile iki fon müziği bu oyun için üretildi. Hayvan ve doğa sesleri yukarıdaki CC0 kayıtlardır.
