import Navbar from "@/components/layouts/Navbar";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden bg-[#09090b]">

      {/* Efek Latar Belakang (Mesh Gradient Bias) */}
      {/* Cahaya semu merah di kanan */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 h-[600px] w-[600px] rounded-full bg-[#4a1c1a] blur-[120px] opacity-60 pointer-events-none" />
      {/* Cahaya semu di tengah/kiri */}
      <div className="absolute top-[20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-[#1b1c3d] blur-[120px] opacity-40 pointer-events-none" />


      {/* Konten Hero (Sementara untuk tes scroll & blur) */}
      <div className="relative z-10 flex flex-col items-center pt-20 px-6">
        {/* Bagian teks pada Hero Section di page.jsx */}
        <h1 className="text-5xl md:text-7xl font-serif text-center max-w-4xl tracking-tight leading-tight">
          Website templates <br />
          <span className="italic font-light">designed to convert</span>
        </h1>
        <p className="mt-6 text-zinc-400 font-sans text-center max-w-xl text-lg">
          Launch your online business today using an easy-to-customize Framer website template without writing a single line of code.
        </p>

        {/* Spacer panjang untuk ngetes efek sticky & blur saat di-scroll */}
        <div className="h-[200vh] mt-20 w-full border-t border-white/5 border-dashed flex justify-center pt-10 text-zinc-600">
          Scroll ke bawah untuk melihat efek blur pada Navbar
        </div>
      </div>

    </main>
  );
}