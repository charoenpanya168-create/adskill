export default function Login() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] text-white">
      <div className="bg-[#1e293b] p-8 rounded w-80">
        <h2 className="text-xl mb-4">เข้าสู่ระบบ</h2>
        <input className="w-full mb-3 p-2 rounded bg-black" placeholder="Email" />
        <input className="w-full mb-3 p-2 rounded bg-black" placeholder="Password" type="password" />
        <button className="w-full bg-green-500 p-2 rounded">Login</button>
      </div>
    </div>
  );
}