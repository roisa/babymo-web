/**
 * "Cari, yuk!" — one small thing hidden on every page of some picture books.
 * StoryArt places it near the action (inside the phone crop, away from the
 * characters), so the position never needs hand-tuning.
 */
import type { ArtProp } from "./illus-types";
import type { Locale } from "@/lib/i18n/config";

export interface FindIt {
  k: ArtProp;
  label: Record<Locale, string>;
  /** where it hides: on the ground / sand, floating in water, or up high */
  zone: "ground" | "water" | "sky";
  s: number;
}

export const FIND_IT: Record<string, FindIt> = {
  "gurita-kecil-yang-pemalu": { k: "starfish", label: { id: "bintang laut kecil", en: "a little starfish" }, zone: "ground", s: 0.7 },
  "tukik-pulang-ke-laut": { k: "shell", label: { id: "kerang merah muda", en: "a pink shell" }, zone: "ground", s: 0.8 },
  "jingga-ikan-badut-mencari-rumah": { k: "seahorse", label: { id: "kuda laut", en: "a seahorse" }, zone: "water", s: 0.42 },
  "lagu-paus-untuk-bayinya": { k: "starfish", label: { id: "bintang laut", en: "a starfish" }, zone: "ground", s: 0.65 },
  "kepiting-yang-berjalan-miring": { k: "shell", label: { id: "kerang kecil", en: "a little shell" }, zone: "ground", s: 0.8 },
  "lebah-kecil-dan-madu": { k: "ladybug", label: { id: "kepik merah", en: "a red ladybird" }, zone: "ground", s: 1 },
  "orangutan-dan-pohon-untuk-anaknya": { k: "butterfly", label: { id: "kupu-kupu", en: "a butterfly" }, zone: "sky", s: 0.85 },
  "saat-lampu-padam-bintang-menyala": { k: "goldstar", label: { id: "bintang emas", en: "a golden star" }, zone: "sky", s: 0.42 },
};

/** Names the voice says when a child taps something (toddler vocabulary). */
export const TAP_NAMES: Partial<Record<string, Record<Locale, string>>> = {
  octopus: { id: "Gurita!", en: "Octopus!" }, octopusshy: { id: "Gurita!", en: "Octopus!" }, octopuswave: { id: "Halo, gurita!", en: "Hello, octopus!" }, octopushide: { id: "Ciluk… ba! Gurita!", en: "Peek-a-boo! Octopus!" },
  turtle: { id: "Penyu!", en: "Turtle!" }, hatchling: { id: "Tukik!", en: "Baby turtle!" }, hatchlings: { id: "Tukik-tukik!", en: "Baby turtles!" },
  whale: { id: "Paus!", en: "Whale!" }, clownfish: { id: "Ikan badut!", en: "Clownfish!" }, anemone: { id: "Anemon!", en: "Anemone!" },
  jellyfish: { id: "Ubur-ubur!", en: "Jellyfish!" }, starfish: { id: "Bintang laut!", en: "Starfish!" }, seahorse: { id: "Kuda laut!", en: "Seahorse!" },
  fishschool: { id: "Ikan-ikan!", en: "Fish!" }, crab: { id: "Kepiting! Kres-kres!", en: "Crab! Scuttle!" }, shell: { id: "Kerang!", en: "Shell!" },
  orangutan: { id: "Orangutan!", en: "Orangutan!" }, orangutanswing: { id: "Wiii! Orangutan!", en: "Wheee! Orangutan!" },
  bee: { id: "Lebah! Bzzz!", en: "Bee! Bzzz!" }, hive: { id: "Sarang lebah!", en: "Beehive!" }, beebox: { id: "Rumah lebah!", en: "Bee box!" }, honey: { id: "Madu!", en: "Honey!" },
  ladybug: { id: "Kepik!", en: "Ladybird!" }, butterfly: { id: "Kupu-kupu!", en: "Butterfly!" }, snail: { id: "Siput!", en: "Snail!" }, frog: { id: "Katak! Kwok!", en: "Frog! Ribbit!" },
  kitten: { id: "Meong!", en: "Meow!" }, cow: { id: "Sapi! Mooo!", en: "Cow! Moo!" }, bird: { id: "Burung! Cuit-cuit!", en: "Bird! Tweet!" }, bunny: { id: "Kelinci!", en: "Bunny!" },
  dog: { id: "Guk-guk!", en: "Woof!" }, rooster: { id: "Kukuruyuk!", en: "Cock-a-doodle-doo!" }, giraffe: { id: "Jerapah!", en: "Giraffe!" }, ants: { id: "Semut!", en: "Ants!" },
  telescope: { id: "Teropong!", en: "Telescope!" }, goldstar: { id: "Bintang!", en: "A star!" }, moon: { id: "Bulan!", en: "The moon!" }, sun: { id: "Matahari!", en: "The sun!" },
  tennisball: { id: "Bola tenis!", en: "Tennis ball!" }, racket: { id: "Raket!", en: "Racket!" }, balloon: { id: "Balon!", en: "Balloon!" }, teddy: { id: "Boneka beruang!", en: "Teddy bear!" },
  car: { id: "Mobil! Brum-brum!", en: "Car! Vroom!" }, bicycle: { id: "Sepeda! Kring-kring!", en: "Bike! Ring-ring!" }, plane: { id: "Pesawat! Ngeeeng!", en: "Plane! Whoosh!" },
  /* more everyday things (20 Dec 2026, for the app reader too) */
  heart: { id: "Sayang!", en: "Love!" }, flowers: { id: "Bunga!", en: "Flowers!" }, bloom: { id: "Bunga mekar!", en: "A flower!" }, lamp: { id: "Lampu!", en: "Lamp!" },
  tree: { id: "Pohon!", en: "Tree!" }, mat: { id: "Tikar!", en: "Mat!" }, box: { id: "Kardus!", en: "A box!" }, soup: { id: "Sup hangat!", en: "Warm soup!" },
  puddle: { id: "Genangan air! Ciprat!", en: "Puddle! Splash!" }, books: { id: "Buku!", en: "Books!" }, cookies: { id: "Kue! Nyam!", en: "Cookies! Yum!" },
  clock: { id: "Jam! Tik-tok!", en: "Clock! Tick-tock!" }, drawing: { id: "Gambar!", en: "A drawing!" }, blocks: { id: "Balok!", en: "Blocks!" }, blockstall: { id: "Menara balok!", en: "A block tower!" },
  blocksfall: { id: "Gubrak!", en: "Crash!" }, towel: { id: "Handuk!", en: "Towel!" }, bowl: { id: "Mangkuk!", en: "Bowl!" }, bucket: { id: "Ember!", en: "Bucket!" }, cloud: { id: "Awan!", en: "Cloud!" },
  bush: { id: "Semak!", en: "Bush!" }, cup: { id: "Gelas!", en: "Cup!" }, sandcastle: { id: "Istana pasir!", en: "Sandcastle!" }, veggies: { id: "Sayur!", en: "Vegetables!" },
  water: { id: "Air!", en: "Water!" }, umbrella: { id: "Payung!", en: "Umbrella!" }, pot: { id: "Pot!", en: "Flower pot!" }, bench: { id: "Bangku!", en: "Bench!" },
  coins: { id: "Koin! Cring!", en: "Coins! Clink!" }, lantern: { id: "Lentera!", en: "Lantern!" }, fruit: { id: "Buah!", en: "Fruit!" }, tablet: { id: "Tablet!", en: "Tablet!" },
  plant: { id: "Tanaman!", en: "Plant!" }, trophy: { id: "Piala!", en: "Trophy!" }, ball: { id: "Bola!", en: "Ball!" }, ballred: { id: "Bola merah!", en: "Red ball!" }, ballbounce: { id: "Bola! Duk-duk!", en: "Ball! Boing!" },
  ballroll: { id: "Bola menggelinding!", en: "Rolling ball!" }, icecream: { id: "Es krim!", en: "Ice cream!" }, quran: { id: "Al-Qur'an!", en: "The Qur'an!" }, seedling: { id: "Tunas!", en: "A little sprout!" },
  sprout: { id: "Tunas!", en: "A little sprout!" }, seed: { id: "Biji!", en: "A seed!" }, tennisnet: { id: "Net!", en: "The net!" }, cradle: { id: "Ayunan bayi!", en: "Cradle!" }, mirror: { id: "Cermin!", en: "Mirror!" },
  hourglass: { id: "Jam pasir!", en: "Hourglass!" }, kite: { id: "Layang-layang!", en: "Kite!" }, faucet: { id: "Keran! Byur!", en: "Tap! Splash!" }, minaret: { id: "Menara masjid!", en: "Minaret!" },
  rainbow: { id: "Pelangi!", en: "Rainbow!" }, minirainbow: { id: "Pelangi kecil!", en: "A little rainbow!" }, robot: { id: "Robot! Bip-bip!", en: "Robot! Beep-beep!" }, rice: { id: "Nasi!", en: "Rice!" },
  sponge: { id: "Spons!", en: "Sponge!" }, card: { id: "Kartu!", en: "A card!" }, fort: { id: "Benteng selimut!", en: "Blanket fort!" }, egg: { id: "Telur!", en: "Egg!" },
  trashbag: { id: "Kantong sampah!", en: "Rubbish bag!" }, litter: { id: "Sampah! Ayo dibuang!", en: "Litter! Into the bin!" }, icecreamcart: { id: "Gerobak es krim!", en: "Ice cream cart!" },
  magnifier: { id: "Kaca pembesar!", en: "Magnifying glass!" }, parcel: { id: "Paket!", en: "A parcel!" }, flashlight: { id: "Senter!", en: "Torch!" }, toothbrush: { id: "Sikat gigi!", en: "Toothbrush!" },
  brooms: { id: "Sapu!", en: "Brooms!" }, shoes: { id: "Sepatu!", en: "Shoes!" }, boots: { id: "Sepatu bot!", en: "Boots!" }, phone: { id: "Telepon!", en: "Phone!" }, dates: { id: "Kurma!", en: "Dates!" },
  rabbit: { id: "Kelinci!", en: "Bunny!" }, ballbasket: { id: "Keranjang bola!", en: "Ball basket!" }, milk: { id: "Susu!", en: "Milk!" }, swimring: { id: "Pelampung!", en: "Swim ring!" },
  seaweed: { id: "Rumput laut!", en: "Seaweed!" }, coral: { id: "Terumbu karang!", en: "Coral!" }, shirt: { id: "Kaos!", en: "T-shirt!" }, laptop: { id: "Laptop!", en: "Laptop!" },
  puzzle: { id: "Puzzle!", en: "Puzzle!" }, ketupat: { id: "Ketupat!", en: "Ketupat!" }, pictures: { id: "Gambar!", en: "Pictures!" }, tent: { id: "Tenda!", en: "Tent!" }, camplight: { id: "Lampu kemah!", en: "Camp light!" },
  mailbox: { id: "Kotak surat!", en: "Mailbox!" }, envelope: { id: "Surat!", en: "A letter!" }, cookiejar: { id: "Toples kue!", en: "Cookie jar!" }, jar: { id: "Toples!", en: "Jar!" }, jars3: { id: "Tiga toples!", en: "Three jars!" },
  whistle: { id: "Peluit! Priiit!", en: "Whistle! Peep!" }, wateringcan: { id: "Penyiram! Siram-siram!", en: "Watering can!" }, popsicle: { id: "Es loli!", en: "Ice lolly!" }, sportbottle: { id: "Botol minum!", en: "Water bottle!" },
  paddy: { id: "Sawah!", en: "Rice field!" }, fanous: { id: "Lampion!", en: "Lantern!" }, becak: { id: "Becak!", en: "Becak!" }, thermometer: { id: "Termometer!", en: "Thermometer!" },
  crescent: { id: "Bulan sabit!", en: "Crescent moon!" }, cone: { id: "Kerucut!", en: "Cone!" }, candle: { id: "Lilin!", en: "Candle!" }, scoreboard: { id: "Papan skor!", en: "Scoreboard!" },
  flour: { id: "Tepung!", en: "Flour!" }, table: { id: "Meja!", en: "Table!" }, oven: { id: "Oven!", en: "Oven!" }, garland: { id: "Hiasan!", en: "Decorations!" }, hose: { id: "Selang! Ciprat!", en: "Hose! Splash!" },
  cap: { id: "Topi!", en: "Cap!" }, apple: { id: "Apel!", en: "Apple!" }, swing: { id: "Ayunan! Wiii!", en: "Swing! Wheee!" }, ladder: { id: "Tangga!", en: "Ladder!" }, ladderup: { id: "Tangga!", en: "Ladder!" },
  goat: { id: "Kambing! Mbeee!", en: "Goat! Maa!" }, besek: { id: "Besek!", en: "Basket box!" }, dacin: { id: "Timbangan!", en: "Scale!" }, siwak: { id: "Siwak!", en: "Siwak!" }, ring: { id: "Cincin!", en: "Ring!" },
  hijaiyah: { id: "Huruf hijaiyah!", en: "Arabic letters!" }, nastar: { id: "Kue nastar!", en: "Pineapple tarts!" }, racketbag: { id: "Tas raket!", en: "Racket bag!" }, stump: { id: "Tunggul kayu!", en: "Tree stump!" },
  footprints: { id: "Jejak kaki!", en: "Footprints!" }, sleeper: { id: "Sstt… sedang tidur.", en: "Shh… sleeping." }, carshiny: { id: "Mobil bersih! Kinclong!", en: "Shiny car!" }, carmud: { id: "Mobil kotor!", en: "Muddy car!" },
  mo: { id: "Hai, aku Baby Mo!", en: "Hi, I'm Baby Mo!" }, ais: { id: "Hai, aku Baby Ais!", en: "Hi, I'm Baby Ais!" }, adam: { id: "Kak Adam!", en: "Kak Adam!" }, ayah: { id: "Abi!", en: "Abi!" }, umi: { id: "Umi!", en: "Umi!" },
};
