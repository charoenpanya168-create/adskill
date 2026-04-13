export default function Home() {
  return (
    <main className="min-h-screen bg-[#020617] text-white">
      <header className="flex justify-between items-center p-5 bg-black">
        <h1 className="text-green-400 text-xl font-bold">ADSKILL</h1>
        <a href="/login" className="bg-green-500 px-4 py-2 rounded">
          เข้าสู่ระบบ
        </a>
      </header>

      <section className="text-center py-20 bg-gradient-to-r from-green-500 to-emerald-700">
        <h2 className="text-4xl font-bold mb-4">
          ระบบปั้มไลค์ & การตลาดครบวงจร
        </h2>
        <p className="mb-6">เริ่มต้นเพียง 1 บาท</p>
        <a href="/dashboard" className="bg-black px-6 py-3 rounded">
          เริ่มใช้งาน
        </a>
      </section>

      <section className="p-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        {["Facebook", "TikTok", "Instagram", "YouTube"].map((item) => (
          <div key={item} className="bg-[#1e293b] p-5 rounded text-center">
            <h3 className="text-lg font-bold">{item}</h3>
            <p className="text-sm opacity-70">เพิ่มยอดแบบรวดเร็ว</p>
          </div>
        ))}
      </section>
    </main>
  );
}