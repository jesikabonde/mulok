import "./App.css";

const BUDAYA = [
  {
    id: 1,
    nama: "Kebudayaan Minahasa",
    deskripsi: `Suku Minahasa dikenal dengan adat dan budaya yang sangat beragam.
Mereka memiliki tradisi, kesenian, hingga kuliner yang masih dilestarikan hingga sekarang.`,

    gambar: "/images/minahasa.jpg",

    detail: {
      adat: [
        {
          nama: "Mapalus",
          deskripsi:
            "Tradisi gotong royong masyarakat Minahasa dalam bertani maupun kegiatan sosial. Nilai kebersamaan dan solidaritas sangat dijunjung tinggi.",
          gambar: "/images/ilustrasi-mapalus.jpg",
        },
        {
          nama: "Waruga",
          deskripsi:
            "Waruga adalah kubur batu khas Minahasa. Bentuknya kotak dengan penutup segitiga, melambangkan penghormatan pada leluhur.",
          gambar: "/images/waruga minahasa.jpg",
        },
        {
          nama: "Ritual Pernikahan",
          deskripsi:
            "Upacara pernikahan adat Minahasa penuh dengan simbol kebersamaan dan doa untuk kehidupan rumah tangga yang harmonis.",
          gambar: "/images/toki pintu minahasa.jpeg",
        },
      ],
      kesenian: [
        {
          nama: "Tari Kabasaran",
          deskripsi:
            "Tarian perang tradisional Minahasa dengan pakaian merah dan pedang atau tombak. Melambangkan keberanian dan kehormatan.",
          gambar: "/images/tari kabasaran.jpg",
        },
        {
          nama: "Tari Maengket & Katrili",
          deskripsi:
            "Tari Maengket adalah tarian syukur setelah panen, sedangkan Katrili dipengaruhi budaya Eropa namun diolah khas Minahasa.",
          gambar: "/images/tari maengket.jpg",
        },
        {
          nama: "Kolintang",
          deskripsi:
            "Alat musik tradisional Minahasa yang terbuat dari kayu ringan. Kini dikenal hingga tingkat internasional.",
          gambar: "/images/kolintang.jpg",
        },
      ],
      kerajinan: [
        {
          nama: "Tenun Minahasa",
          deskripsi:
            "Kerajinan tenun khas dengan motif tradisional yang diwariskan turun-temurun.",
          gambar: "/images/tenun bentenan.jpg",
        },
      ],
      kuliner: [
        {
          nama: "Tinutuan (Bubur Manado)",
          deskripsi:
            "Makanan khas berupa bubur sayuran tanpa daging. Disajikan dengan sambal roa.",
          gambar: "/images/tinutuan.webp",
        },
        {
          nama: "Cakalang Fufu",
          deskripsi:
            "Ikan cakalang asap yang menjadi salah satu ikon kuliner Minahasa.",
          gambar: "/images/cakalang fufu.jpeg",
        },
      ],
    },
  },
  {
    id: 2,
    nama: "Kebudayaan Bolaang Mongondow",
    deskripsi: `Suku Bolaang Mongondow memiliki budaya yang kuat dengan pengaruh agraris,
tradisi lisan, serta kesenian khas.`,
    gambar: "/images/rumah adat bolmong.jpg",
    detail: {
      adat: [
        {
          nama: "mongonow kon lipu",
          deskripsi:
            "Mongondow kon lipu adalah ritual Monibi untuk tolak bala dan memohon kesembuhan kepada Maha Kuasa. ",
          gambar: "/images/mogonow kon lipu.jpg",
        },
      ],
      kesenian: [
        {
          nama: "Tarian Dana-Dana",
          deskripsi:
            "Tari khas Mongondow yang biasa ditampilkan dalam upacara dan penyambutan tamu.",
          gambar: "/images/tarian dana dana.jpg",
        },
      ],
      kerajinan: [
        {
          nama: "Anyaman Tradisional",
          deskripsi:
            "Kerajinan anyaman dari rotan dan bambu sebagai peralatan rumah tangga maupun hiasan.",
          gambar: "/images/kerajinan bm.jpg",
        },
      ],
      kuliner: [
        {
          nama: "alingkoge",
          deskripsi:
            "Alingkoge adalah kue khas Bolaang Mongondow dari ketan putih-hitam, gula aren, dibungkus daun jagung atau woka. 🌾",
          gambar: "/images/alingkoge.webp",
        },
      ],
    },
  },
  {
    id: 3,
    nama: "Kebudayaan Sangihe",
    deskripsi: `Masyarakat Sangihe erat kaitannya dengan laut, dengan tradisi bahari,
musik, dan upacara adat yang unik.`,
    gambar: "/images/sangihe.webp",
    detail: {
      adat: [
        {
          nama: "Upacara Tulude",
          deskripsi:
            "Tradisi tahunan untuk mengungkapkan rasa syukur, doa, dan harapan. Biasanya dirayakan dengan tarian, doa, dan makanan khas.",
          gambar: "/images/upacara tulude.jpg",
        },
      ],
      kesenian: [
        {
          nama: "Musik Tradisional Sangihe",
          deskripsi:
            "Menggunakan gong, gendang, dan alat musik tiup sebagai bagian dari ritual adat.",
          gambar: "/images/alat kesenian sangihe.jpeg",
        },
      ],
      kerajinan: [
        {
          nama: "Anyaman Laut",
          deskripsi:
            "Kerajinan dari bahan alami laut seperti kerang dan bambu laut, dibuat sebagai hiasan rumah.",
          gambar: "/images/anyaman laut sangihe.jpeg",
        },
      ],
      kuliner: [
        {
          nama: "Ikan Bakar Rica",
          deskripsi:
            "Ikan segar dibakar dengan sambal rica khas Sangihe, pedas dan gurih.",
          gambar: "/images/ikan bakar rica.jpg",
        },
      ],
    },
  },
];

export default function App() {
  return (
    <div className="app-wrapper">
      <header className="header">
        <h1 className="title">🌏 Kebudayaan Sulawesi Utara</h1>
        <p className="subtitle">
          Menjelajahi kekayaan budaya Minahasa, Bolaang Mongondow, dan Sangihe
        </p>
      </header>

      <main className="app-container">
        {BUDAYA.map((budaya) => (
          <section key={budaya.id} className="budaya-card">
            <img src={budaya.gambar} alt={budaya.nama} className="cover-img" />
            <h2>{budaya.nama}</h2>
            <p className="deskripsi">{budaya.deskripsi}</p>

            <div className="kategori-wrapper">
              {Object.entries(budaya.detail).map(([kategori, items]) => (
                <div key={kategori} className="kategori">
                  <h3 className="kategori-title">
                    {kategori.charAt(0).toUpperCase() + kategori.slice(1)}
                  </h3>
                  <div className="item-grid">
                    {items.map((item, i) => (
                      <div key={i} className="item-card">
                        <img
                          src={item.gambar}
                          alt={item.nama}
                          className="item-img"
                        />
                        <h4>{item.nama}</h4>
                        <p>{item.deskripsi}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} Aplikasi Kebudayaan - Dibuat oleh jesika bonde
      </footer>
    </div>
  );
}
