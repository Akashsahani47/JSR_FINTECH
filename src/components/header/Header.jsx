import Image from "next/image";

const Header = () => {
  return (
    <div className="bg-[#123332] p-5 items-center">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Image className="invert" src="/jsr.png" alt="JSR Logo" width={60} height={50}  />
        <button className="bg-[#EF9C82] px-5 py-3 font-bold rounded">
          Click here
        </button>
      </div>
    </div>
  );
};

export default Header;
