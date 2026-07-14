import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import TemplateShowcase from '@/components/sections/TemplateShowcase';
import VideoShowcase from '@/components/sections/VideoShowcase';

export default function Home() {
  return (
    <main className="min-h-screen relative bg-[#09090b] flex flex-col ">

      {/* Navbar */}
      <Navbar />
      <div className='flex flex-col items-center justify-center border-x border-mauve-800/90 mx-4 md:mx-auto md:w-[55%] lg:w-[80%]'>
        <Hero />
        <hr className="w-screen border-mauve-800/90" />
        <VideoShowcase />
        <hr className='w-screen border border-mauve-800/90 ' />
       
        {/* <TemplateShowcase /> */}

        {/* Spacer untuk sementara agar bisa di-scroll (akan diganti dengan section selanjutnya) */}
        <div className="h-[100vh]" />

      </div>
    </main>
  );
}