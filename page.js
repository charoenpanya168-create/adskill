export default function Dashboard() {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-10">
      <h1 className="text-2xl mb-6">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-[#1e293b] p-5 rounded">
          <h3>ยอดเงิน</h3>
          <p>0 บาท</p>
        </div>

        <div className="bg-[#1e293b] p-5 rounded">
          <h3>ออเดอร์</h3>
          <p>0 รายการ</p>
        </div>

        <div className="bg-[#1e293b] p-5 rounded">
          <h3>สถานะ</h3>
          <p>พร้อมใช้งาน</p>
        </div>
      </div>
    </div>
  );
}