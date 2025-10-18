import RectangularCard from "@/components/RectangularCard";

const data=[
    {
      "name": "SPARX - OPEN FOOTBALL [BOYS]",
      "link": "https://forms.gle/uMbtYYHv7CY51cfi9",
      "image":"/football.jpg"
    },
    {
        "name": "SPARX - FOOTBALL [GIRLS]",
        "link": "https://forms.gle/BwxuW81pKtQSpL7o9",
        "image":"/football.jpg"
      },
    {
      "name": "SPARX - KABADDI [BOYS]",
      "link": "https://forms.gle/JHyzYRZKzbZw1Gfx5",
      "image":"/kabaddi.webp"
    },
   
    {
      "name": "SPARX - KABADDI [GIRLS]",
      "link": "https://forms.gle/KjMX7iKdjb1xsAMH8",
      "image":"/kabaddi.webp"
    },
    {
      "name": "SPARX - OPEN CRICKET [BOYS]",
      "link": "https://forms.gle/hnd4UyS1fxuEovn3A",
      "image":"/cricket.png"
    },
    {
      "name": "SPARX - VOLLEYBALL [BOYS]",
      "link": "https://forms.gle/xR1QrfVSN2HTnaDZ9",
      "image":"/volley.jpg"
    },
    {
      "name": "SPARX - VOLLEYBALL [GIRLS]",
      "link": "https://forms.gle/bL51hUXfpZpc5Wz57",
      "image":"/volley.jpg"
    },
    {
      "name": "SPARX - TUG OF WAR [BOYS]",
      "link": "https://forms.gle/e6Sgxru5kzzRpL6L7",
      "image":"/tow.webp"
    },
    {
      "name": "SPARX - TUG OF WAR [GIRLS]",
      "link": "https://forms.gle/dniYjd1AiRFYxpg87",
      "image":"/tow.webp"
    },
    {
      "name": "SPARX - DODGEBALL [GIRLS]",
      "link": "https://forms.gle/EdqLezcmenmmJqjr6",
      "image":"/dogeball.jpeg"
    },
    {
      "name": "SPARX - BASKETBALL [BOYS]",
      "link": "https://forms.gle/c3xTak5cQ5TgsS6X9",
      "image":"/basketball.jpg"
    },
    {
      "name": "SPARX - BASKETBALL [GIRLS]",
      "link": "https://forms.gle/zyDQpQGJwVjAGsVr5",
      "image":"/basketball.jpg"
    },
    {
      "name": "SPARX - KHO KHO [BOYS]",
      "link": "https://forms.gle/zxCxiTDMo5CZoiRm8",
      "image":"/khokho.png"
    },
    {
      "name": "SPARX - KHO KHO [GIRLS]",
      "link": "https://forms.gle/TMshAkENXgtePyjC8",
      "image":"/khokho.png"
    }
  ]
  
const page = () => {
    return (
        <>
        <div className="fixed bg-black w-screen top-0 h-screen -z-10"></div>
        <div className=" bg-black mt-16 flex    justify-center ">
        <div className="w-9/12">
        {
                data.map((val,inx)=>{
                    return(
                        <RectangularCard Ename={val.name} link={val.link} image={val?.image}/>
                    )
                })
            }
        </div>
           
        </div>
        </>
    );
}

export default page;