import { FiSearch } from 'react-icons/fi';

export default function SearchBar() {
  return (
    <div className="hidden lg:flex w-full  md:max-w-md ">
      <input
        type="text"
        placeholder="Type to search..."
        className="flex-grow px-4 py-2 border border-r-0 border-gray-300 rounded-l-2xl focus:outline-none"
      />
      <button className="px-4 bg-emerald-500 text-white rounded-r-2xl hover:bg-emerald-600 duration-200 cursor-pointer">
        <FiSearch />
      </button>
    </div>
  );
}
