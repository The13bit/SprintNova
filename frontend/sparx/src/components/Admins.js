import TeamCard from "./TeamCard";
import { delay, motion } from "framer-motion";
const ADMIN = [
  {
    name: "Snedon Gomes",
    designation: "Sports Admin",
    img: "/admins/Snedon_Go-removebg-preview.png",
  },
  {
    name: "Rishikesh Uttekar",
    designation: "Sports Admin",
    img: "/admins/Rishikesh_Ut-removebg-preview.png",
  },
  {
    name: "Vedang Rane",
    designation: "Sports Admin",
    img: "/admins/Vedang-removebg-preview.png",
  },
  {
    name: "Glen Mathias",
    designation: "Sports Admin",
    img: "/admins/Glen_Ma-removebg-preview.png",
  },
  {
    name: "Piyush Sanap",
    designation: "Sports Admin",
    img: "/admins/Piyush_Sh-removebg-preview.png",
  },
  {
    name: "Vedant Bhatade",
    designation: "Sports Admin",
    img: "/admins/Vedant_Bh-removebg-preview.png",
  },

  {
    name: "Isha Vanjare",
    designation: "Sports Admin",
    img: "/admins/Isha_Va-removebg-preview.png",
  },

  {
    name: "Soham Mohite",
    designation: "Sports Admin",
    img: "/admins/Soham_Mo-removebg-preview.png",
  },

  {
    name: "Vishnu Priya Sahu",
    designation: "Sports Admin",
    img: "/admins/Vishnu_Pr-removebg-preview.png",
  },
  {
    name: "Siddhesh Tambe",
    designation: "Social Media Admin",
    img: "/admins/Siddesh-removebg-preview.png",
  },
  {
    name: "Anas Fodkar",
    designation: "Website Admin",
    img: "/admins/Anas-removebg-preview.png",
  },
  {
    name: "Karan Patil",
    designation: "Documentation Admin",
    img: "/admins/Karan-removebg-preview.png",
  },
  {
    name: "Pranjali Yeshwantrao",
    designation: "Graphics Admin",
    img: "/admins/Pranjali-removebg-preview.png",
  },
  {
    name: "Shirley Methri",
    designation: "Graphics Admin",
    img: "/admins/Shirley-removebg-preview.png",
  },
];
const Admins = () => {
  const chunkArray = (array, chunkSize) => {
    const result = [];
    for (let i = 0; i < array.length; i += chunkSize) {
      result.push(array.slice(i, i + chunkSize));
    }
    return result;
  };

  const adminChunks = chunkArray(ADMIN, 3);
  const admtlVariantschild = {
    hidden: { y: -100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
    },
  };
  const admtlVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        delay: 0.5,
        staggerChildren: 0.2,
      },
    },
  };

  return (
    //   <div className="text-center bg-gray-300">
    //   <h1 className="text-4xl font-bold p-5">Admins</h1>
    //   <div className="w-full   p-4   gap-1  grid grid-cols-1 md:grid-cols-2 justify-items-center">
    //     {ADMIN.map((elem, inx) => {
    //       return (
    //         <TeamCard
    //           key={inx}
    //           name={elem.name}
    //           description={elem.designation}
    //           img={elem.img}
    //         />
    //       );
    //     })}
    //   </div>
    // </div>
    <div className="admins text-center  mt-12">
      <div className="admtitle  flex  justify-center  ">
        <motion.h1
          id="admin"
          className="adm1 text-6xl sparks-grad font-bold p-5"
          variants={admtlVariants}
          initial="hidden"
          whileInView="visible"
        >
          {"Admins".split(" ").map((letter, index) => {
            return letter.split("").map((l, i) => (
              <motion.span
                key={i}
                className=" inline-block text-6xl font-black "
                variants={admtlVariantschild}
              >
                {l}
              </motion.span>
            ));
          })}
        </motion.h1>
      </div>

      {adminChunks.map((chunk, chunkIndex) => (
        <div
          key={chunkIndex}
          className={`adm-card-${
            chunkIndex + 1
          } w-full sm:justify-center sm:flex-row  items-center    pl-4 pr-4 pb-6   gap-1   flex flex-col`}
        >
          {chunk.map((elem, inx) => (
            <TeamCard
              key={inx}
              name={elem.name}
              description={elem.designation}
              img={elem.img}
            />
          ))}
        </div>
      ))}

      {/* <div className=" adm-card w-full h-screen items-center    p-4   gap-1   flex">
        {ADMIN.map((elem, inx) => {
          return (
            <TeamCard
              key={inx}
              name={elem.name}
              description={elem.designation}
              img={elem.img}
            />
          );
        })}
      </div> */}
    </div>
  );
};

export default Admins;
