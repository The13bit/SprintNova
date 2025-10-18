import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"

export default function RectangularCard({Ename,image,link}) {
  return (
    <Card className="flex flex-col md:flex-row overflow-hidden  mx-auto my-5 w-1/2">
      
      <div className="md:w-1/2 relative">
        <Image
          src={image}
          alt="Placeholder image"
          width={300}
          height={300}
          className="object-cover h-full"
        />
      </div>

      
      <div className="md:w-9/12 p-6 flex flex-col justify-between  items-center md:">
        <h2 className="text-2xl font-bold mb-4">{Ename}</h2>
       
        <Link href={link} passHref>
          <Button className=" ">Register Now</Button>
        </Link>
      </div>
    </Card>
  )
}

