import Image from "next/image";

const page = () => {
  return (
    <>
      <img src="/sparx-bg-h.jpg" className="md:w-screen h-screen fixed h-screen top-0 "/>
      <div className=" text-white  flex flex-col items-center justify-center h-screen p-12 ">
        <h1 className="z-50">No Schedule Yet</h1>
      </div>
    </>
  );
};

export default page;
