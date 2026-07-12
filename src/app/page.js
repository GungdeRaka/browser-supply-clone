import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import TemplateShowcase from '@/components/sections/TemplateShowcase';
import VideoShowcase from '@/components/sections/VideoShowcase';

export default function Home() {
  return (
    <main className="min-h-screen relative bg-[#09090b] flex flex-col">

      {/* Efek Latar Belakang (Mesh Gradient Bias - Tetap Full Width) */}
      <div className="absolute top-0 right-0  -mt-20 h-[600px] w-[600px] rounded-full bg-[#4a1c1a] blur-[120px] opacity-60 pointer-events-none" />
      <div className="absolute top-[20%] left-[-10%] h-[500px] w-[500px] rounded-full bg-[#1b1c3d] blur-[120px] opacity-40 pointer-events-none" />

      {/* Navbar (Tetap Full Width dengan batas dalam) */}
      <Navbar />

      <Hero />
      <hr className="w-full border-gray-800/90" />
      <VideoShowcase />
      <hr className='w-full border border-mauve-800/90 ' />
      <div className='grid border-x border-mauve-800/90 grid-cols-3 w-4/6 mx-auto'>
        <div className='flex flex-col items-center justify-center w-full h-40'>
          <p className='text-4xl text-white font-serif'>6+</p>
          <span className='text-base text-mauve-400/90 font-sans mt-3'>Years building sites</span>
        </div>
        <div className='flex flex-col items-center justify-center w-full  border-x border-mauve-800/90 h-40'>
          <p className='text-4xl text-white font-serif'>2,000+</p>
          <span className='text-base text-mauve-400/90 font-sans mt-3'>Templates sold</span>
        </div>
        <div className='flex flex-col items-center justify-center w-full h-40'>
          <p className='text-4xl text-white font-serif'>5/5</p>
          <span className='text-base text-mauve-400/90 font-sans mt-3'>Template rating</span>
        </div>
      </div>
      <hr className='w-full border border-mauve-800/90' />
      <TemplateShowcase />

      {/* Spacer untuk sementara agar bisa di-scroll (akan diganti dengan section selanjutnya) */}
      <div className="h-[100vh]" />


    </main>
  );
}