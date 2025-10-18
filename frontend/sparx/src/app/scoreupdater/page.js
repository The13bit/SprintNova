"use client";
import { createClient } from "@supabase/supabase-js";
import { useEffect, useState } from "react";

// Initialize Supabase client

const supabase = createClient(process.env.Project_URL, process.env.API_Key);

const Page = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data from Supabase
  useEffect(() => {
    document.querySelector(".hed").style.display = "none";
    document.querySelector(".ftt").style.display = "none";
    const fetchData = async () => {
      const { data, error } = await supabase
        .from("sparks_points_table")
        .select("*");
      if (error) {
        console.error(error);
      } else {
        setData(data);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  // Handle points update
  const handleUpdate = async (id, points) => {
    if (isNaN(points)) {
      return;
    }
    const { error } = await supabase
      .from("sparks_points_table")
      .update({ Points: points })
      .eq("id", id);
    if (error) {
      console.error(error);
    } else {
      setData(
        data.map((item) =>
          item.id === id ? { ...item, Points: points } : item
        )
      );
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="bg-neutral-950 text-white  flex items-center flex-col h-full p-12 ">
      {data.map((item) => (
        <div key={item.id}>
          <span>{item.CLASS}</span>``
          <div class="w-full max-w-sm min-w-[200px]">
            <input
              type="number"
              value={item.Points}
              min={0}
              onChange={(e) => handleUpdate(item.id, parseInt(e.target.value))}
              class="w-full bg-transparent  text-white text-sm border border-slate-200 rounded-md px-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
              placeholder="Type here..."
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default Page;
