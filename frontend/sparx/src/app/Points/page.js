"use client";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { createClient } from "@supabase/supabase-js";
import { useEffect, useState } from "react";
const page = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    //console.log(process.env.Project_URL, process.env.API_Key);
    const supa = createClient(process.env.Project_URL, process.env.API_Key);

    const fetchdata = async () => {
      try {
        let { data, error } = await supa
          .from("sparks_points_table")
          .select("*");
        if (error) {
          console.error(error);
          return [];
        }
        return data;
      } catch (error) {
        console.error(error);
        return [];
      }
    };

    const loadData = async () => {
      const fetchedData = await fetchdata();
      fetchedData.sort((a, b) => (a["Points"] < b["Points"] ? 1 : -1));
      console.log(fetchedData[0]["Points"]);
      setData(fetchedData);
      setLoading(false);
    };

    loadData();
  }, []);
  const fetchdata = async (t_name) => {
    const supa = createClient(process.env.Project_URL, process.env.API_Key);
    try {
      let { data, error } = await supa.from(t_name).select("*");
      if (error) {
        console.error(error);
        return [];
      }
      return data;
    } catch (error) {
      console.error(error);
      return [];
    }
  };
  const handleP1 = async () => {
    setLoading(true);
    const fetchedData = await fetchdata("sparks_points_table");
    fetchedData.sort((a, b) => (a["Points"] < b["Points"] ? 1 : -1));
    console.log(fetchedData[0]["Points"]);
    setData(fetchedData);
    setLoading(false);
  };
  const handleP2 = async () => {
    setLoading(true);
    const fetchedData = await fetchdata("sparks_points_table_phase_2");
    fetchedData.sort((a, b) => (a["Points"] < b["Points"] ? 1 : -1));
    console.log(fetchedData[0]["Points"]);
    setData(fetchedData);
    setLoading(false);
  };

  const handleTotoal = async () => {
    setLoading(true);
    const p2 = await fetchdata("sparks_points_table_phase_2");
    const p1 = await fetchdata("sparks_points_table");
    p1.sort((a, b) => a["id"] < b["id"] ? 1 : -1)
    p2.sort((a, b) => a["id"] < b["id"] ? 1 : -1)
    let arr = []


    for (let i = 0; i < p1.length; i++) {
      let tmp = p1[i]
      tmp["Points"] = p1[i]["Points"] + p2[i]["Points"]

      arr.push(tmp)
    }
    console.log(arr)
    arr.sort((a, b) => a["Points"] < b["Points"] ? 1 : -1)
    setData(arr)
    setLoading(false);

  }
  return (
    <>
      <div className="fixed bg-black w-screen top-0 h-screen"></div>
      <div className="bg-neutral-950 text-white  flex flex-col items-center justify-center h-screen p-12 mt-4 mb-4 ">
       
        <div className="w-screen sm:w-1/2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-full text-center text-white">
                <button>Points Allocation</button>
              </TableHead>

            </TableRow>
          </TableHeader>
          <TableBody className="mt-2">
            <TableRow>
              <TableCell className=" text-center sparks-grad-gold">1st Place: 50</TableCell>
        
            </TableRow>
            <TableRow>
              <TableCell className=" text-center sparks-grad-silver">2nd Place: 30</TableCell>
             
            </TableRow>
            <TableRow>
              <TableCell className="text-center sparks-grad-bronze">3rd Place: 10</TableCell>
             
            </TableRow>
            </TableBody>
        </Table>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/3 text-center text-white">
                  <button onClick={handleP1}>PHASE 1</button>
                </TableHead>
                <TableHead className="w-1/3 text-center text-white">
                  {" "}
                  <button onClick={handleP2}>PHASE 2</button>
                </TableHead>
                <TableHead className="w-1/3 text-center text-white">
                  {" "}
                  <button onClick={handleTotoal}>Overall</button>
                </TableHead>
              </TableRow>
            </TableHeader>
          </Table>
        </div>
        <div className="w-screen sm:w-1/2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-1/3 text-center text-white">
                  Rank
                </TableHead>
                <TableHead className="w-1/3 text-center text-white">
                  Class
                </TableHead>
                <TableHead className="w-1/3 text-center text-white">
                  Points
                </TableHead>
              </TableRow>
            </TableHeader>
            {!loading ? (
              data.map((val, inx) => {
                return (
                  <TableBody>
                    <TableRow key={inx}>
                      <TableCell className="w-1/3 font-medium   text-center">
                        {inx + 1}
                      </TableCell>
                      <TableCell className="w-1/3 text-center text-white">
                        {val["CLASS"]}
                      </TableCell>
                      <TableCell className="w-1/3 text-center text-white">
                        {val["Points"]}
                      </TableCell>
                    </TableRow>
                  </TableBody>
                );
              })
            ) : (
              <TableBody>
                <TableRow>
                  <TableCell key={0} colSpan="3" className="text-center">
                    Loading...
                  </TableCell>
                </TableRow>
              </TableBody>
            )}
          </Table>
        </div>
      </div>
    </>
  );
};

export default page;
