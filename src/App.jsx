import { useState } from "react"
import logoimg from './assets/png2.png'
const products = [
  {
    id: 1,
    name: "Keyboard Laptop",
    price: "Mulai Rp250.000",
    category: "Sparepart",
    desc: "Penggantian keyboard laptop untuk berbagai merek dengan kualitas terbaik.",
  },
  {
    id: 2,
    name: "LCD / Layar Laptop",
    price: "Mulai Rp650.000",
    category: "Sparepart",
    desc: "Layar laptop jernih, cocok untuk penggantian LCD rusak, bergaris, atau pecah.",
  },
  {
    id: 3,
    name: "Baterai Laptop",
    price: "Mulai Rp350.000",
    category: "Sparepart",
    desc: "Baterai laptop berkualitas untuk menunjang kerja harian lebih nyaman.",
  },
  {
    id: 4,
    name: "Sewa Laptop",
    price: "Mulai Rp150.000/hari",
    category: "Rental",
    desc: "Sewa laptop untuk kantor, sekolah, pelatihan, seminar, event, dan kebutuhan bisnis.",
  },
];

const services = [
  ["🔧", "Sparepart Laptop", "Keyboard, LCD, baterai, charger, RAM, SSD, dan komponen laptop lainnya."],
  ["💻", "Sewa Laptop", "Paket sewa laptop harian, mingguan, atau bulanan untuk berbagai kebutuhan."],
  ["⚙️", "Upgrade Laptop", "Upgrade RAM dan SSD agar laptop lebih cepat dan siap dipakai kerja."],
  ["🛠️", "Konsultasi Teknisi", "Bantu cek kebutuhan sparepart dan rekomendasi solusi yang tepat."],
];

const brands = ["ASUS", "Acer", "Lenovo", "HP", "Dell", "MacBook", "Toshiba", "MSI"];

export default function OnlineStoreWebsite() {
  const [activePage, setActivePage] = useState ("beranda")
  const [nama, setNama] = useState('')
  const [wa, setWa] = useState('')
  const [pesan, setPesan] = useState('')
  return (
    <div className="min-h-screen bg-[#07111f] text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07111f]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 h-16">
          <a href="#beranda" className="flex items-center gap-1">
           <img 
           src={logoimg}
           alt="logo Kawan Notebook"
           className="h-25 w-25"/>
            <div>
              <h1 className="text-xl font-black tracking-tight">Kawan Notebook</h1>
              <p className="text-xs text-slate-400">Sparepart laptop & Rental</p>
            </div>
          </a>

{/*set button beranda,tentang...*/}
          <nav className="hidden items-center gap-7 text-sm font-semibold text-slate-300 md:flex">
           <button 
           onClick={()=> setActivePage('beranda')}
          className={`px-5 py-3 rounded-2xl text-sm font-bold transition duration-300 ${
            activePage === 'beranda' 
            ? 'bg-cyan-400 text-[#07111f] scale-105'
            : 'text-slate-300 hover:scale-105'
          }`}
        >Beranda
        </button>

           <button onClick={()=> setActivePage('layanan')}
            className={`px-5 py-3 rounded-2xl text-sm font-bold transition duration-300 ${
              activePage === 'layanan'
              ? 'bg-cyan-400 text-[#07111f] scale-105'
              : 'text-slate-300 hover:scale-105'
            }`}>Layanan</button>

           <button onClick={()=> setActivePage('produk')}
            className={`px-5 py-3 rounded-2xl text-sm font-bold transition duration-300 ${
              activePage === 'produk'
              ? 'bg-cyan-400 text-[#07111f] scale-105'
              : 'text-slate-300 hover:scale-105'
            }`}>Produk</button>

           <button onClick={()=> setActivePage('tentang')}
            className={`px-5 py-3 rounded-2xl text-sm font-bold transition duration-300 ${
              activePage === 'tentang'
              ? 'bg-cyan-400 text-[#07111f] scale-105'
              : 'text-slate-300 hover:scale-105'
            }`}>Tentang</button>

           <button onClick={()=> setActivePage('kontak')}
            className={`px-5 py-3 rounded-2xl text-sm font-bold transition duration-300 ${
              activePage === 'kontak'
              ? 'bg-cyan-400 text-[#07111f] scale-105'
              : 'text-slate-300 hover:scale-105'
            }`}>Kontak</button>
          </nav>

          <a
            href="https://wa.me/6282211571477?text=Halo%20Kawan%20Media,%20saya%20ingin%20konsultasi"
            className="rounded-2xl bg-cyan-400 px-5 py-3 text-sm font-bold text-[#07111f] shadow-lg shadow-cyan-400/20 transition hover:-translate-y-0.5 hover:bg-cyan-300"
          >
            WhatsApp
          </a>
        </div>
      </header>

      <main>
        {activePage === 'beranda' && (
        <section id="beranda" className="relative overflow-hidden">
          <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl bg-cyan-400 px-5 py-3 cursor-pointer" />
          <div className="absolute bottom-[-140px] right-[-80px] h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />

          <div className="mx-auto grid min-h-[88vh] max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
            <div className="relative z-10">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-semibold text-cyan-200">
                ⚡ Sparepart & Sewa Laptop Terpercaya
              </div>
              <h2 className="text-4xl font-black leading-tight tracking-tight md:text-6xl">
                Solusi Cepat untuk <span className="text-cyan-300">Laptop</span> Anda
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Kawan Notebook menyediakan sparepart laptop berkualitas, layanan upgrade, dan sewa laptop untuk kebutuhan pribadi, kantor, sekolah, training, hingga event.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <button onClick={()=> setActivePage ('Produk')}
                  className="rounded-2xl bg-cyan-400 px-6 py-4 font-bold text-[#07111f] shadow-xl shadow-cyan-400/20 transition hover:-translate-y-1 hover:bg-cyan-300"
                >
                  Lihat Produk
                </button>
               <button onClick={() => setActivePage('kontak')}
                className="rounded-2xl border border-white/15 bg-white/10 px-6 py-4 font-bold text-white backdrop-blur  transition hover:-translate-y-1 hover:bg-white/15 cursor-pointer"
                >
                  Konsultasi Gratis
              </button>
              </div>

              <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
                {[
                  ["100+", "Klien"],
                  ["24/7", "Respon"],
                  ["8+", "Brand"],
                ].map(([number, label]) => (
                  <div key={label} className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center backdrop-blur">
                    <p className="text-2xl font-black text-cyan-300">{number}</p>
                    <p className="text-xs font-semibold text-slate-400">{label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative z-10">
              <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-cyan-400/25 to-blue-700/20 blur-2xl" />
              <div className="relative rounded-[2.5rem] border border-white/10 bg-white/10 p-4 shadow-2xl backdrop-blur-xl">
                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80"
                  alt="Laptop service"
                  className="h-[460px] w-full rounded-[2rem] object-cover"
                />
                <div className="absolute bottom-8 left-8 right-8 rounded-3xl border border-white/10 bg-[#07111f]/80 p-5 backdrop-blur-xl">
                  <p className="text-sm font-semibold text-cyan-300">Layanan Cepat</p>
                  <h3 className="mt-1 text-xl font-black">Sparepart, Upgrade, dan Rental Laptop</h3>
                </div>
              </div>
            </div>
          </div>
        </section>
        )}
        {activePage === 'layanan' && (
        <section id="layanan" className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 text-center">
            <p className="font-bold uppercase tracking-[0.3em] text-cyan-300">Layanan Kami</p>
            <h3 className="mt-3 text-3xl font-black md:text-4xl">Kebutuhan laptop jadi lebih mudah</h3>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Pilih layanan yang sesuai. Kami bantu dari konsultasi kebutuhan sampai unit atau sparepart siap digunakan.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {services.map(([icon, title, desc]) => (
              <div key={title} className="group rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur transition hover:-translate-y-2 hover:border-cyan-300/40 hover:bg-cyan-300/10">
                <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-cyan-300/15 text-3xl">
                  {icon}
                </div>
                <h4 className="text-xl font-black">{title}</h4>
                <p className="mt-3 text-sm leading-7 text-slate-400">{desc}</p>
              </div>
            ))}
          </div>
        </section>
        )}
         
        {activePage === 'produk' &&(
        <section id="produk" className="bg-white py-20 text-slate-900">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-bold uppercase tracking-[0.3em] text-cyan-600">Produk & Rental</p>
                <h3 className="mt-3 text-3xl font-black md:text-4xl">Pilihan Populer</h3>
              </div>
              <div className="flex gap-2 overflow-auto">
                {['Semua', 'Sparepart', 'Rental', 'Upgrade'].map((tag) => (
                  <button key={tag} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-bold text-slate-600 transition hover:border-cyan-400 hover:text-cyan-700">
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {products.map((product) => (
                <div key={product.id} className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/60 transition hover:-translate-y-2 hover:shadow-2xl">
                  <div className="h-40 bg-gradient-to-br from-slate-900 via-blue-900 to-cyan-500 p-5 text-white">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold backdrop-blur">{product.category}</span>
                    <h4 className="mt-8 text-2xl font-black">{product.name}</h4>
                  </div>
                  <div className="p-6">
                    <p className="text-sm leading-7 text-slate-600">{product.desc}</p>
                    <div className="mt-6 flex items-center justify-between gap-3">
                      <span className="font-black text-cyan-700">{product.price}</span>
                      <a href="#kontak" className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-bold text-white hover:bg-cyan-600">
                        Pesan
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        )}
        
        {activePage === 'tentang' && (
        <section id="tentang" className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
          <div className="rounded-[2.5rem] border border-white/10 bg-white/[0.06] p-5 backdrop-blur-xl">
            <img
              src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80"
              alt="Teknisi laptop"
              className="h-[420px] w-full rounded-[2rem] object-cover"
            />
          </div>
          <div>
            <p className="font-bold uppercase tracking-[0.3em] text-cyan-300">Tentang Kami</p>
            <h3 className="mt-3 text-3xl font-black md:text-4xl">Kawan Media siap bantu kebutuhan laptop Anda</h3>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Kami melayani kebutuhan sparepart laptop dan rental laptop untuk individu, sekolah, kantor, pelatihan, hingga event. Pelayanan dibuat sederhana: konsultasi, pilih kebutuhan, lalu kami bantu siapkan solusi terbaik.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {brands.map((brand) => (
                <span key={brand} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-bold text-slate-300">
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </section>
        )}
         
        {activePage === 'kontak' && ( 
        <section id="kontak" className="relative overflow-hidden py-20">
          <div className="absolute inset-x-0 bottom-0 h-64 bg-cyan-400/10 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-2">
            <div>
              <p className="font-bold uppercase tracking-[0.3em] text-cyan-300">Kontak</p>
              <h3 className="mt-3 text-3xl font-black md:text-4xl">Butuh sparepart atau sewa laptop?</h3>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">
                Hubungi Kawan Notebook untuk cek stok sparepart, konsultasi kebutuhan upgrade, atau booking sewa laptop.
              </p>
              <div className="mt-8 space-y-4 text-slate-300">
                <p>📍 jl Sadewa 1 no 46a Pendrikan Kidul Semarang</p>
                <p>📞 082211571477</p>
                <p>✉️ kawannotebook001@email.com</p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/[0.08] p-6 shadow-2xl backdrop-blur-xl">
              <h4 className="text-2xl font-black">Kirim Pesan</h4>
              <div className="mt-5 grid gap-4">
              <div className="mt-5 grid gap-4">
  <input
    value={nama}
    onChange={(e) => setNama(e.target.value)}
    className="rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-white outline-none placeholder:text-slate-400 focus:border-cyan-300"
    placeholder="Nama Anda"
  />

  <input
    value={wa}
    onChange={(e) => setWa(e.target.value)}
    className="rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-white outline-none placeholder:text-slate-400 focus:border-cyan-300"
    placeholder="Nomor WhatsApp"
  />

  <textarea
    value={pesan}
    onChange={(e) => setPesan(e.target.value)}
    className="min-h-[130px] rounded-2xl border border-white/10 bg-white/10 px-4 py-4 text-white outline-none placeholder:text-slate-400 focus:border-cyan-300"
    placeholder="Tulis kebutuhan Anda"
  />

  <button
    type="button"
    onClick={() => {
      const text = `Halo Kawan Notebook,%0A%0ANama: ${nama}%0ANo WA: ${wa}%0APesan: ${pesan}`
      window.open(`https://wa.me/6282211571477?text=${text}`, '_blank')
    }}
    className="cursor-pointer rounded-2xl bg-cyan-400 px-5 py-4 text-center font-black text-[#07111f] transition hover:bg-cyan-300"
  >
    Kirim Pesan via WhatsApp
  </button>
</div>
</div>

            </div>
          </div>
        </section>
        )}
      </main>

      <footer className="border-t border-white/10 bg-[#050b14]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-7 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Kawan Notebook. Semua hak dilindungi.</p>
          <div className="flex gap-5">
            <a href="https://www.instagram.com/kawan_notebook04/" className="hover:text-cyan-300">Instagram</a>
            <a href="https://wa.me/6282211571477" className="hover:text-cyan-300">WhatsApp</a>
            <a href="#" className="hover:text-cyan-300">TikTok</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
