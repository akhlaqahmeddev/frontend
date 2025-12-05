import { Search } from "lucide-react";

export default function Navbar() {
  return (
    <div className="w-full h-14 border-b flex items-center px-6 justify-between bg-white">
      <h1 className="font-semibold text-xl">Brain Dashboard</h1>
      <a href="/search" className="flex items-center gap-2 text-gray-700 hover:text-black">
        <Search size={20} />
        Search
      </a>
    </div>
  );
}
