import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';

export default function Home() {
  return (
    <main className="min-h-screen relative bg-[#09090b] flex flex-col">
      
      {/* Efek Latar Belakang (Mesh Gradient Bias - Tetap Full Width) */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 h-[600px] w-[600px] rounded-full bg-[#4a1c1a] blur-[120px] opacity-60 pointer-events-none" />
      <div className="absolute top-[20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-[#1b1c3d] blur-[120px] opacity-40 pointer-events-none" />

      {/* Navbar (Tetap Full Width dengan batas dalam) */}
      <Navbar />

      
        <Hero />
        <hr className="w-[100vw] border-gray-800/90" />

        {/* Spacer untuk sementara agar bisa di-scroll (akan diganti dengan section selanjutnya) */}
        <div className="h-[100vh]" />


    </main>
  );
}