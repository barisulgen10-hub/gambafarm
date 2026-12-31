# GAMBA FARM

Ege köyünde geçen, telefonda oynanan 3D çiftlik oyunu. Derleme gerekmez, dosyalar olduğu gibi çalışır.

## GitHub'dan çalıştırma

1. Dosyalar bu deponun ana dizininde hazır.
2. Depoda **Settings > Pages** bölümünü aç. Kaynak olarak `main` dalını ve `/ (root)` klasörünü seç.
3. Verilen adresi iPhone'da Safari ile aç, Paylaş menüsünden **Ana Ekrana Ekle** de. Oyun tam ekran açılır.

## Dosyalar

- `js/data.js`: ürünler, süreler, fiyatlar, binalar, araziler, görevler. Denge ayarı buradan yapılır. Baştaki `AYAR` bloğunda kombo, sandık, seviye hediyesi ve komşuluk etkileri tek tek kapatılabilir (`acik:0`).
- `js/game.js`: oyun kuralları ve kayıt.
- `js/world.js`: 3D harita, kamera, dokunma, hayvanlar ve karakterler.
- `js/models.js`: bütün 3D modeller (kodla çizilir).
- `js/ui.js`, `css/oyun.css`: menüler ve görünüm.
- `js/sound.js`, `assets/sesler.json`: oyun, hayvan ve doğa sesleri.

## Kayıt

Kayıt oyuncunun tarayıcısında durur. Ayarlar > Yedek kodu ile başka telefona taşınır.

## Lisanslı parçalar

three.js (MIT), Titan One ve Baloo 2 yazı tipleri (SIL Open Font License).

Sesler CC0 1.0: Kenney (kenney.nl), OpenGameArt ve Freesound yazarları (game-sound-effects paketi), SFX Kit by Wyzowl (sfx-brain-kit paketi).
