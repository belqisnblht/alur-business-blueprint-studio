import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  products,
  rupiah,
  getStoredReviews,
  PROMO_EXPIRY,
  type KSGReview,
} from "@/lib/ksg-data";
import {
  ArrowRight,
  ShoppingBag,
  Star,
  Check,
  Search,
  Play,
  Instagram,
  RotateCcw,
  Zap,
  Clock,
  ShieldCheck,
  Truck,
  Heart,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kayu Story — Every Wood Tells a Story · Studio Kado Kayu Personal" },
      {
        name: "description",
        content:
          "Studio kado foto kayu putar personal: Spinning Box Premium (Kayu Pinus Solid) & Spinning Box Lite. Lampu LED hangat, charger Type-C, dan gratis cetak 16 foto.",
      },
    ],
  }),
  component: HomePage,
});

export function HomePage() {
  const navigate = useNavigate();
  const [trackCode, setTrackCode] = useState("");
  const [reviews, setReviews] = useState<KSGReview[]>([]);

  useEffect(() => {
    setReviews(getStoredReviews());
    const handleRev = (e: any) => setReviews(e.detail || getStoredReviews());
    window.addEventListener("ksg_reviews_updated", handleRev);
    return () => window.removeEventListener("ksg_reviews_updated", handleRev);
  }, []);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (trackCode.trim()) {
      navigate({ to: "/toko" });
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground flex flex-col">
      {/* Top Editorial Announcement Bar */}
      <div className="border-b border-border bg-sidebar px-6 py-2 text-xs text-sidebar-foreground">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-sidebar-primary/20 border border-sidebar-primary/40 px-2.5 py-0.5 text-[10px] font-semibold text-sidebar-primary">
              Penawaran Terbatas
            </span>
            <span className="font-medium text-[11px] sm:text-xs">
              Gratis Cetak & Pasang 16 Foto Kenangan · Promo Spesial hingga {PROMO_EXPIRY}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-sidebar-foreground/80 text-[11px]">
            <span>Charger Type-C & Lampu LED Warm</span>
            <span>·</span>
            <span>Garansi Pengiriman Aman</span>
            <span>·</span>
            <Link to="/login" className="hover:underline font-semibold text-sidebar-primary">
              Masuk Akun
            </Link>
          </div>
        </div>
      </div>

      {/* Main Brand Navigation */}
      <header className="sticky top-0 z-30 border-b border-border/80 bg-card/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2.5">
          <div className="flex items-center gap-8 lg:gap-10">
            <Link to="/" className="flex items-center group shrink-0" title="Kayu Story — Every Wood Tells a Story">
              <img
                src="/kayu-story-logo.png"
                alt="Kayu Story — Every Wood Tells a Story"
                className="h-9 sm:h-10 w-auto object-contain transition group-hover:opacity-90"
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-5 text-xs font-semibold text-muted-foreground">
              <a href="#video" className="hover:text-foreground transition flex items-center gap-1.5">
                <Play className="size-3 text-primary" />
                <span>Video Workshop</span>
              </a>
              <a href="#koleksi" className="hover:text-foreground transition">
                Koleksi Box
              </a>
              <a href="#lineup" className="hover:text-foreground transition">
                Varian Kayu
              </a>
              <a href="#cara-pesan" className="hover:text-foreground transition">
                Cara Pesan
              </a>
              <a href="#lacak" className="hover:text-foreground transition">
                Lacak Pesanan
              </a>
              <a href="#testimoni" className="hover:text-foreground transition">
                Ulasan Pembeli ({reviews.length})
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              to="/login"
              className="rounded-full border border-border px-3.5 py-1.5 text-xs font-semibold hover:bg-muted transition text-foreground"
            >
              Masuk
            </Link>
            <Link
              to="/toko"
              className="inline-flex items-center gap-1.5 rounded-full bg-wood px-4 py-1.5 text-xs font-bold text-primary-foreground shadow-soft hover:opacity-95 transition"
            >
              <ShoppingBag className="size-3.5" />
              <span>Pesan Kado</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-6 pt-6 pb-12 md:pt-8 md:pb-14 grid items-center gap-8 md:gap-12 md:grid-cols-2">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3.5 py-1 text-xs font-semibold text-foreground/80">
            <span className="size-1.5 rounded-full bg-wood"></span>
            <span>Handcrafted Solid Wood Keepsake Box</span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold leading-[1.18] text-foreground tracking-tight">
            Putar Setiap Kenangan dalam Kilau Lampu Hangat.
          </h1>

          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-lg">
            Kotak kado kayu berputar personal dengan mekanisme 360° yang halus, pencahayaan LED warm white, dan colokan modern Type-C. Sempurna untuk merayakan momen anniversary, wisuda, atau ulang tahun orang tercinta.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <Link
              to="/toko"
              className="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-3 text-xs sm:text-sm font-bold text-primary-foreground shadow-soft hover:opacity-95 transition"
            >
              <span>Pilih Spinning Box Kamu</span>
              <ArrowRight className="size-4" />
            </Link>

            <a
              href="#video"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4.5 py-3 text-xs sm:text-sm font-semibold hover:bg-muted transition text-foreground"
            >
              <Play className="size-4 text-primary fill-primary/20" />
              <span>Tonton Video Produk</span>
            </a>

            <a
              href="#koleksi"
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-3 text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground transition"
            >
              <span>Katalog & Spesifikasi</span>
            </a>
          </div>

          {/* Social Proof */}
          <div className="pt-2.5 border-t border-border/70 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="size-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="font-medium text-foreground">
                Rating 5.0 / 5
              </span>
            </div>
            <span>·</span>
            <span>Berdasarkan {reviews.length}+ ulasan pembeli terverifikasi</span>
            <span>·</span>
            <span className="text-primary font-medium">100% Buatan Pengrajin Lokal</span>
          </div>
        </div>

        {/* Hero Image Showcase */}
        <div className="relative">
          <div className="overflow-hidden rounded-3xl border border-border shadow-soft bg-black/5 aspect-square relative group">
            <img
              src="/spinning-box-pine-premium.jpg"
              alt="Spinning Box Premium Kayu Pinus Solid Kayu Story"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-102"
            />
          </div>

          <div className="absolute -bottom-4 -left-4 rounded-2xl border border-border bg-card/95 p-4 shadow-soft backdrop-blur-md text-xs space-y-1">
            <div className="font-bold flex items-center gap-1.5 text-foreground">
              <span className="size-2 rounded-full bg-accent"></span>
              <span>100% Kayu Pinus Solid Pilihan</span>
            </div>
            <div className="text-muted-foreground text-[11px]">
              Lampu LED Warm White · Port Charger Type-C · Free Photo Printing
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: VIDEO DEMO PRODUK (INSTAGRAM REEL) */}
      <section id="video" className="border-t border-border bg-card/50 py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-3 py-1 text-xs font-semibold text-muted-foreground">
              <Play className="size-3 text-primary" />
              <span>Workshop & Mekanisme Putar</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Mekanisme Putar Halus 360°
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
              Saksikan bagaimana tuas kayu presisi memutar belasan foto kenangan berharga dengan pendaran cahaya LED warm yang syahdu.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[380px_1fr] items-center max-w-5xl mx-auto">
            {/* Phone Mockup Frame for Instagram Reel */}
            <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]">
              <div className="relative rounded-[40px] border-4 border-foreground/15 bg-card p-3 shadow-2xl ring-1 ring-border">
                {/* Speaker Notch */}
                <div className="mx-auto mb-2 h-1.5 w-16 rounded-full bg-foreground/20" />

                {/* Reel Iframe Container */}
                <div className="relative aspect-[9/16] min-h-[520px] w-full overflow-hidden rounded-[28px] bg-black">
                  <iframe
                    src="https://www.instagram.com/reel/DXesKOaE-Gl/embed"
                    className="h-full w-full border-0"
                    scrolling="no"
                    allowFullScreen
                    allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    title="Video Demo Reel Spinning Box Kayu Story"
                  />
                </div>

                {/* Home Indicator */}
                <div className="mx-auto mt-2 h-1 w-24 rounded-full bg-foreground/20" />
              </div>

              {/* Instagram Button */}
              <a
                href="https://www.instagram.com/reel/DXesKOaE-Gl/?utm_source=ig_web_copy_link"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute -bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full border border-border bg-card/95 px-4 py-1.5 text-xs font-semibold text-foreground shadow-soft backdrop-blur-md hover:bg-muted transition"
              >
                <Instagram className="size-3.5 text-pink-600" />
                <span>Buka di Instagram ↗</span>
              </a>
            </div>

            {/* Video Description & Highlights */}
            <div className="space-y-5">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  Kualitas Pengerjaan
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold">
                  Setiap Putaran Menyimpan Cerita Indah
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  Video memperlihatkan mekanisme putar hand-crafted dari workshop Kayu Story. Tuas kayu dapat diputar 360 derajat untuk memperlihatkan urutan foto spesial bersama pasangan, sahabat, atau keluarga secara berurutan.
                </p>
              </div>

              {/* Feature Highlights Grid */}
              <div className="grid gap-3 sm:grid-cols-2 text-xs">
                <div className="rounded-2xl border border-border bg-card p-3.5 space-y-1 shadow-xs">
                  <div className="font-bold flex items-center gap-2 text-foreground">
                    <RotateCcw className="size-4 text-primary" />
                    <span>Mekanisme Putar Presisi</span>
                  </div>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">
                    Tuas samping kayu halus, memutar hingga 15–16 cetakan foto kenangan tanpa macet.
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-card p-3.5 space-y-1 shadow-xs">
                  <div className="font-bold flex items-center gap-2 text-foreground">
                    <span className="size-2 rounded-full bg-amber-400"></span>
                    <span>Lampu LED Warm White</span>
                  </div>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">
                    Pendaran lampu estetik di dalam box menciptakan suasana hangat dan tenang di ruangan kamar.
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-card p-3.5 space-y-1 shadow-xs">
                  <div className="font-bold flex items-center gap-2 text-foreground">
                    <Zap className="size-4 text-accent" />
                    <span>Charger Port Type-C</span>
                  </div>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">
                    Praktis dan modern tanpa repot ganti baterai, cukup hubungkan kabel charger Type-C.
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-card p-3.5 space-y-1 shadow-xs">
                  <div className="font-bold flex items-center gap-2 text-foreground">
                    <Check className="size-4 text-primary" />
                    <span>Gratis Cetak & Pasang Foto</span>
                  </div>
                  <p className="text-muted-foreground text-[11px] leading-relaxed">
                    Kirimkan foto Anda, tim kami akan mencetak di kertas foto tebal dan memasangnya siap berputar.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  to="/toko"
                  className="inline-flex items-center gap-2 rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft hover:opacity-95 transition"
                >
                  <ShoppingBag className="size-4" />
                  <span>Pesan Spinning Box Sekarang</span>
                </Link>

                <a
                  href="https://www.instagram.com/reel/DXesKOaE-Gl/?utm_source=ig_web_copy_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4.5 py-2.5 text-xs font-semibold text-foreground hover:bg-muted transition"
                >
                  <Instagram className="size-4 text-pink-600" />
                  <span>Tonton di Instagram Reels ↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: KOLEKSI RESMI (SPINNING BOX PREMIUM & LITE) */}
      <section id="koleksi" className="border-t border-border bg-secondary/30 py-12 md:py-16">
        <div className="mx-auto max-w-6xl px-6 space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-primary">
              Katalog Produk
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Pilihan Koleksi Spinning Box
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Tersedia 2 pilihan varian dengan spesifikasi material kayu dan kapasitas yang dirancang khusus.
            </p>

            <div className="pt-1 inline-flex items-center gap-2 rounded-full bg-card border border-border px-4 py-1.5 text-xs font-semibold text-foreground shadow-xs">
              <Clock className="size-3.5 text-primary" />
              <span>Harga promo berlaku hingga <b>{PROMO_EXPIRY}</b></span>
            </div>
          </div>

          {/* 2 Main Product Cards */}
          <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
            {products.map((p) => (
              <div
                key={p.id}
                className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft flex flex-col justify-between transition hover:-translate-y-1 hover:border-primary/50"
              >
                <div>
                  <div className="aspect-[4/3] bg-black/5 overflow-hidden relative">
                    <img
                      src={p.imageUrl}
                      alt={p.name}
                      className="h-full w-full object-cover transition duration-300 hover:scale-103"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-card/95 border border-border/80 px-3 py-1 text-xs font-semibold shadow-xs">
                      {p.tag}
                    </span>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-foreground">{p.name}</h3>
                        <span className="text-[11px] text-muted-foreground">{p.material}</span>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="font-display text-2xl font-bold text-primary">
                          {rupiah(p.price)}
                        </div>
                        <div className="text-xs text-muted-foreground line-through">
                          {rupiah(p.normalPrice)}
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">{p.desc}</p>

                    <div className="space-y-1.5 pt-2.5 border-t border-border text-xs text-foreground/80">
                      {p.features.map((feat, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <Check className="size-3.5 text-accent shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <Link
                    to="/toko"
                    className="w-full rounded-2xl bg-wood py-2.5 text-center text-xs font-bold text-primary-foreground shadow-xs flex items-center justify-center gap-2 hover:opacity-95 transition"
                  >
                    <span>Pesan {p.name}</span>
                    <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION: 4 VARIAN WARNA LINEUP SHOWCASE */}
      <section id="lineup" className="mx-auto max-w-6xl px-6 py-12 md:py-16 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Katalog Warna & Bahan
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            4 Varian Kayu & Warna Estetik
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Disesuaikan dengan selera estetika dan nuansa ruangan kamar atau meja kerjamu.
          </p>
        </div>

        {/* Real Lineup Photo Banner */}
        <div className="rounded-3xl border border-border bg-card p-5 shadow-soft space-y-5">
          <div className="rounded-2xl overflow-hidden border border-border bg-black/5">
            <img
              src="/spinning-box-lineup.jpg"
              alt="Perbandingan 4 Varian Spinning Box: Pine Wood, Brown Oak, Frosty White Oak, Walnut Supreme"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="rounded-2xl bg-secondary/40 p-3.5 space-y-1 border border-border/60">
              <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Kayu Solid Premium</span>
              <div className="font-display font-bold text-sm text-foreground">Pine Wood</div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                100% Kayu Pinus Solid alami bertekstur serat hangat
              </p>
              <div className="pt-1.5 font-bold text-primary">{rupiah(279000)}</div>
            </div>

            <div className="rounded-2xl bg-secondary/40 p-3.5 space-y-1 border border-border/60">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Model Lite</span>
              <div className="font-display font-bold text-sm text-foreground">Brown Oak</div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Nuansa serat kayu cokelat natural yang hangat & elegan
              </p>
              <div className="pt-1.5 font-bold text-primary">{rupiah(229000)}</div>
            </div>

            <div className="rounded-2xl bg-secondary/40 p-3.5 space-y-1 border border-border/60">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Model Lite</span>
              <div className="font-display font-bold text-sm text-foreground">Frosty White Oak</div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Warna putih abu bersih minimalis bernuansa modern
              </p>
              <div className="pt-1.5 font-bold text-primary">{rupiah(229000)}</div>
            </div>

            <div className="rounded-2xl bg-secondary/40 p-3.5 space-y-1 border border-border/60">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Model Lite</span>
              <div className="font-display font-bold text-sm text-foreground">Walnut Supreme</div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                Nuansa cokelat pekat espresso mewah berkelas
              </p>
              <div className="pt-1.5 font-bold text-primary">{rupiah(229000)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: CARA PEMESANAN */}
      <section id="cara-pesan" className="border-t border-border bg-secondary/30 py-12 md:py-16 space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-primary">
            Alur Pemesanan
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            4 Langkah Mudah Memesan Kado
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Pesan langsung secara online, kustomisasi foto & ucapan, dan pantau pengiriman secara transparan.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              num: "01",
              title: "Pilih Varian Box",
              desc: "Pilih Spinning Box Premium (Kayu Pinus Solid) atau Spinning Box Lite (3 varian warna estetik).",
            },
            {
              num: "02",
              title: "Unggah 16 Foto & Teks",
              desc: "Ketik teks ukiran kustom (khusus Premium) dan unggah 16 foto kenangan langsung di website.",
            },
            {
              num: "03",
              title: "Review Draft Desain",
              desc: "Tim kami menyusun layout mockup ukiran kayu. Anda dapat menyetujui langsung atau meminta revisi.",
            },
            {
              num: "04",
              title: "Produksi & Kirim Aman",
              desc: "Kotak dirakit presisi, dites lampu LED-nya, dikemas bubble wrap tebal, dan dikirim via ekspedisi.",
            },
          ].map((step) => (
            <div
              key={step.num}
              className="rounded-3xl border border-border bg-card p-5 shadow-soft space-y-2.5 relative overflow-hidden"
            >
              <span className="font-display text-3xl font-bold text-primary/25">
                {step.num}
              </span>
              <h3 className="font-display text-base font-bold text-foreground">
                {step.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION: TRACK ORDER WIDGET */}
      <section id="lacak" className="mx-auto max-w-3xl px-6 py-12 md:py-16 text-center space-y-5">
        <span className="text-xs font-bold uppercase tracking-wider text-primary">
          Layanan Pelanggan
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
          Lacak Status Pesanan Kamu
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto">
          Masukkan kode pesanan Anda (contoh: <b>KSG-0143</b>) untuk melihat proses pengerjaan dan nomor resi pengiriman kurir.
        </p>

        <form
          onSubmit={handleTrackSubmit}
          className="flex flex-col sm:flex-row items-center gap-3 max-w-md mx-auto pt-2"
        >
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-3.5 size-4 text-muted-foreground" />
            <input
              type="text"
              value={trackCode}
              onChange={(e) => setTrackCode(e.target.value)}
              placeholder="Masukkan Kode Pesanan (cth: KSG-0143)"
              className="input pl-10 text-xs font-mono font-bold py-2.5"
            />
          </div>
          <button
            type="submit"
            className="w-full sm:w-auto rounded-full bg-wood px-6 py-2.5 text-xs font-bold text-primary-foreground shadow-soft hover:opacity-95 whitespace-nowrap transition"
          >
            Lacak Pesanan →
          </button>
        </form>
      </section>

      {/* SECTION: ULASAN PEMBELI */}
      <section id="testimoni" className="border-t border-border bg-secondary/30 py-12 md:py-16 space-y-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Ulasan Pembeli
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
                Kata Mereka yang Telah Memesan
              </h2>
            </div>

            <Link
              to="/toko"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-xs font-semibold hover:bg-muted transition text-foreground"
            >
              Lihat Semua Ulasan di Toko →
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {reviews.slice(0, 4).map((rev) => (
              <div
                key={rev.id}
                className="rounded-3xl border border-border bg-card p-5 shadow-soft space-y-2.5 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, si) => (
                      <Star key={si} className="size-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <div className="inline-block rounded-full bg-secondary px-2.5 py-0.5 text-[10px] font-bold text-primary border border-border/60">
                    {rev.productName}
                  </div>
                  <p className="text-xs text-foreground/80 leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="pt-2.5 border-t border-border/60">
                  <div className="font-bold text-xs text-foreground">{rev.userName}</div>
                  <div className="text-[10px] text-muted-foreground">{rev.date} · Pembeli Terverifikasi</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Brand Footer */}
      <footer className="mt-auto border-t border-border bg-card py-10 text-xs text-muted-foreground">
        <div className="mx-auto max-w-6xl px-6 grid gap-8 md:grid-cols-4">
          <div className="space-y-3 md:col-span-2">
            <Link to="/" className="inline-block">
              <img
                src="/kayu-story-logo.png"
                alt="Kayu Story — Every Wood Tells a Story"
                className="h-9 w-auto object-contain mb-1"
              />
            </Link>
            <p className="text-xs leading-relaxed max-w-sm text-muted-foreground">
              Studio kerajinan kado kayu personal berbasis di Malang, Jawa Timur. Menghadirkan kotak kenangan putar presisi berbahan kayu solid alami dengan sentuhan lampu LED hangat.
            </p>
            <div className="text-[11px] text-muted-foreground pt-1 space-y-1">
              <div>WhatsApp: 0857-1933-6790 · Jam Operasional: 08.00 - 17.00 WIB</div>
              <div>Workshop: Malang, Jawa Timur, Indonesia</div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="font-bold text-foreground uppercase tracking-wider text-[11px]">Koleksi Kado</div>
            <div><a href="#koleksi" className="hover:text-foreground transition">Spinning Box Premium</a></div>
            <div><a href="#koleksi" className="hover:text-foreground transition">Spinning Box Lite</a></div>
            <div><a href="#lineup" className="hover:text-foreground transition">Varian Kayu & Warna</a></div>
            <div><Link to="/toko" className="hover:text-foreground transition">Pesan Kado Sekarang</Link></div>
          </div>

          <div className="space-y-2">
            <div className="font-bold text-foreground uppercase tracking-wider text-[11px]">Bantuan & Akun</div>
            <div><a href="#cara-pesan" className="hover:text-foreground transition">Cara Pemesanan</a></div>
            <div><a href="#lacak" className="hover:text-foreground transition">Lacak Status Pesanan</a></div>
            <div><Link to="/login" className="hover:text-foreground transition">Masuk Akun Pelanggan</Link></div>
            <div><Link to="/login" className="hover:text-foreground transition">Portal Staff Admin</Link></div>
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-6 mt-8 pt-5 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px]">
          <span>© 2026 Kayu Story · Every Wood Tells a Story. All rights reserved.</span>
          <span className="text-muted-foreground">Crafted with care in Indonesia</span>
        </div>
      </footer>
    </div>
  );
}
