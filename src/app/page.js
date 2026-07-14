import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import TemplateShowcase from '@/components/sections/TemplateShowcase';
import VideoShowcase from '@/components/sections/VideoShowcase';
import Benefits from '@/components/sections/Benefits';

export default function Home() {
  return (
    <main className="min-h-screen relative bg-[#09090b] flex flex-col ">

      {/* Navbar */}
      <Navbar />
      <div className='z-10 flex flex-col items-center justify-center border-x border-[#212121]/90 mx-4 md:mx-auto md:w-[55%] lg:w-[80%] xl:w-[90%]'>
        <Hero />
        <hr className="w-screen border border-[#212121]/90" />
        <VideoShowcase />
        <hr className='w-screen border border-[#212121]/90 ' />
        <TemplateShowcase />
        <hr className='w-screen border border-[#212121]/90 ' />
        <Benefits />
        <hr className='w-screen border border-[#212121]/90 ' />

        {/* Spacer untuk sementara agar bisa di-scroll (akan diganti dengan section selanjutnya) */}
        <div className="h-screen" />

      </div>
    </main>
  );
}