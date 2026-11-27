export default function Tailwind() {

    return (
        <>
<section class="grid grid-rows-2 grid-cols-2 gap-6 p-6">

  <div class="rounded-xl overflow-hidden shadow-md bg-white group">
    <div class="h-52 bg-sky-500 flex items-center justify-center text-white text-2xl font-bold transition group-hover:scale-105">
      1
    </div>
    <p class="p-4 font-semibold">Pegunungan Berkabut</p>
  </div>

  <div class="rounded-xl overflow-hidden shadow-md bg-white group">
    <div class="h-52 bg-orange-500 flex items-center justify-center text-white text-2xl font-bold transition group-hover:scale-105">
      2
    </div>
    <p class="p-4 font-semibold">Senja di Lautan</p>
  </div>

  <div class="rounded-xl overflow-hidden shadow-md bg-white group">
    <div class="h-52 bg-emerald-500 flex items-center justify-center text-white text-2xl font-bold transition group-hover:scale-105">
      3
    </div>
    <p class="p-4 font-semibold">Hutan Pinus</p>
  </div>

    <div class="grid grid-cols-2 grid-rows-2 gap-4 h-80 p-6">

    <div class="row-span-2 bg-sky-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">
        1 (Tinggi 2 Baris)
    </div>
    <div class="bg-orange-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">
        2 (Atas)
    </div>
    <div class="bg-emerald-500 rounded-xl flex items-center justify-center text-white font-bold text-xl">
        3 (Bawah)
    </div>

    </div>
</section>
<div class="grid grid-rows-3 min-h-screen">

  <header class="bg-slate-800 text-white p-4">
    Header / Navbar
  </header>

  <main class="p-6 bg-slate-100">
    Konten Utama (Meski teksnya cuma 1 baris, footer tetap di paling bawah layar!)
  </main>

  <footer class="bg-slate-800 text-white p-4 text-center">
    Footer
  </footer>

</div>

        </>
    )
}