import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const data = [
  {
    name: "Box Cricket (Boys)",
    data: [
      { position: 1, class: "TE EXTC" },
      { position: 2, class: "TE IT" },
      { position: 3, class: "TE Comps" },
    ],
  },
  {
    name: "Box Cricket (Girls)",
    data: [
      { position: 1, class: "TE Comps" },
      { position: 2, class: "SE IT" },
      { position: 3, class: "SE EXTC" },
    ],
  },
  {
    name: "Rink Football (Boys)",
    data: [
      { position: 1, class: "SE Comps" },
      { position: 2, class: "SE IT" },
      { position: 3, class: "TE Comps" },
    ],
  },
];
const singlesData = [
  {
    name: "Badminton (Boys Singles)",
    data: [
      { position: 1, name: "Kein Machado", class: "TE IT" },
      { position: 2, name: "Vaishnav Pashte", class: "TE EXTC" },
      { position: 3, name: "Rohhav Rane", class: "FE EXTC" },
    ],
  },
  {
    name: "Badminton (Girls Singles)",
    data: [
      { position: 1, name: "Sanjali Thorat", class: "SE IT" },
      { position: 2, name: "P. S. Priyadarshini", class: "TE IT" },
      { position: 3, name: "Wilona Rodrigues", class: "FE CSE" },
    ],
  },
  {
    name: "Chess (Boys)",
    data: [
      { position: 1, name: "Alston Selvaraj", class: "SE Comps" },
      { position: 2, name: "Benin Arockiaraj", class: "BE Comps" },
      { position: 3, name: "Pratik Lushte", class: "TE EXTC" },
    ],
  },
  {
    name: "Chess (Girls)",
    data: [
      { position: 1, name: "Varda Patil", class: "FE CSE" },
      { position: 2, name: "Hetal Haryan", class: "TE Comps" },
      { position: 3, name: "Mrunmayi Modak", class: "TE EXTC" },
    ],
  },
  {
    name: "Table Tennis (Singles Boys)",
    data: [
      { position: 1, name: "Sumit Patil", class: "SE IT" },
      { position: 2, name: "Rohit Karlekar", class: "TE Comps" },
      { position: 3, name: "Saqeeb Shaikh", class: "SE CSE" },
    ],
  },
  {
    name: "Table Tennis (Singles Girls)",
    data: [
      { position: 1, name: "Anushka Ingle", class: "TE CSE" },
      { position: 2, name: "Srishti Athreya", class: "TE IT" },
      { position: 3, name: "Anuja Rane", class: "SE Comps" },
    ],
  },
  {
    name: "Carrom (Boys Singles)",
    data: [
      { position: 1, name: "Rishikesh Uttekar", class: "TE Comps" },
      { position: 2, name: "Vaishnav Pashte", class: "TE EXTC" },
      { position: 3, name: "Vedant Bhatade", class: "TE EXTC" },
    ],
  },
  {
    name: "Carrom (Girls Singles)",
    data: [
      { position: 1, name: "Samiksha Rane", class: "SE EXTC" },
      { position: 2, name: "Simran Gorad", class: "TE CSE" },
      { position: 3, name: "Anuja Rane", class: "SE Comps" },
    ],
  },
  {
    name: "Arm Wrestling (Boys under 75 kg)",
    data: [
      { position: 1, name: "Anuj Kenny", class: "FE EXTC" },
      { position: 2, name: "Dhruv Rathod", class: "FE CSE" },
      { position: 3, name: "Denver Dsouza", class: "SE Comps" },
    ],
  },
  {
    name: "Arm Wrestling (Boys above 75 kg)",
    data: [
      { position: 1, name: "Darren Fernando", class: "TE IT" },
      { position: 2, name: "Deepsu Thapa", class: "TE Comps" },
      { position: 3, name: "Pravin Nadar", class: "TE Comps" },
    ],
  },
  {
    name: "Arm Wrestling (Girls under 55 kg)",
    data: [
      { position: 1, name: "Wilona Rodrigues", class: "FE CSE" },
      { position: 2, name: "Unnati Helekar", class: "TE IT" },
      { position: 3, name: "Riddhi Hadawale", class: "TE Comps" },
    ],
  },
  {
    name: "Arm Wrestling (Girls above 55 kg)",
    data: [
      { position: 1, name: "Sakshi Pagare", class: "SE CSE" },
      { position: 2, name: "Anchal Banka", class: "TE Comps" },
      { position: 3, name: "Suwinsa Sahaya", class: "TE Comps" },
    ],
  },
  {
    name: "Sports Fitness (Boys)",
    data: [
      { position: 1, name: "Siddhesh Tambe", class: "TE Comps" },
      { position: 2, name: "Harshit Jain", class: "BE IT" },
      { position: 3, name: "Vedant Bhatade", class: "TE EXTC" },
    ],
  },
  {
    name: "Sports Fitness (Girls)",
    data: [
      { position: 1, name: "Wilona Rodrigues", class: "FE CSE" },
      { position: 2, name: "Unnati Helekar", class: "TE IT" },
      { position: 3, name: "P. S. Priyadarshini", class: "TE IT" },
    ],
  },
];
const Doubelsdata = [
  {
    name: "Badminton (Mix Doubles)",
    data: [
      {
        position: 1,
        player1: "Darren Fernando",
        player2: "P. S. Priyadarshini",
        class: "TE IT",
      },
      {
        position: 2,
        player1: "Hetal Haryan",
        player2: "Rohit Karlekar",
        class: "TE Comps",
      },
      {
        position: 3,
        player1: "Suwinsa Sahaya",
        player2: "Siddhesh Tambe",
        class: "TE Comps",
      },
    ],
  },
  {
    name: "Badminton (Boys Doubles)",
    data: [
      {
        position: 1,
        player1: "Vaishnav Pashte",
        player2: "Shubham Gawde",
        class: "TE EXTC",
      },
      {
        position: 2,
        player1: "Rohit Karlekar",
        player2: "Amey Shelar",
        class: "TE Comps",
      },
      {
        position: 3,
        player1: "Darren Fernando",
        player2: "Abhishek Konge",
        class: "TE IT",
      },
    ],
  },
  {
    name: "Badminton (Girls Doubles)",
    data: [
      {
        position: 1,
        player1: "Unnati Helekar",
        player2: "P. S. Priyadarshini",
        class: "TE IT",
      },
      {
        position: 2,
        player1: "Suwinsa Sahaya",
        player2: "Hetal Haryan",
        class: "TE Comps",
      },
      {
        position: 3,
        player1: "Sarah Fernandes",
        player2: "Rutuja Dhatrak",
        class: "SE Comps",
      },
    ],
  },
  {
    name: "Table Tennis (Boys Doubles)",
    data: [
      {
        position: 1,
        player1: "Sumit Patil",
        player2: "Nihal Mahimkar",
        class: "SE IT",
      },
      {
        position: 2,
        player1: "Rohit Karlekar",
        player2: "Jason Ferreira",
        class: "TE Comps",
      },
      {
        position: 3,
        player1: "Denver Dsouza",
        player2: "Soham Babdi",
        class: "SE Comps",
      },
    ],
  },
  {
    name: "Carrom (Mix Doubles)",
    data: [
      {
        position: 1,
        player1: "Vedang Rane",
        player2: "Suwinsa Sahaya",
        class: "TE Comps",
      },
      {
        position: 2,
        player1: "Aditya Naik",
        player2: "Hetal Haryan",
        class: "TE Comps",
      },
      {
        position: 3,
        player1: "Atharva Gaikwad",
        player2: "Vaishnavi Joshi",
        class: "BE Comps",
      },
    ],
  },
  {
    name: "Carrom (Boys Doubles)",
    data: [
      {
        position: 1,
        player1: "Vedang Rane",
        player2: "Satyam Yadav",
        class: "TE Comps",
      },
      {
        position: 2,
        player1: "Bhuvan Pagdhare",
        player2: "Yadnesh Meher",
        class: "BE EXTC",
      },
      {
        position: 3,
        player1: "Vedant Bhatade",
        player2: "Vaishnav Pashte",
        class: "TE EXTC",
      },
    ],
  },
  {
    name: "Carrom (Girls Doubles)",
    data: [
      {
        position: 1,
        player1: "Suwinsa Sahaya",
        player2: "Hetal Haryan",
        class: "TE Comps",
      },
      {
        position: 2,
        player1: "Simran Gorad",
        player2: "Anoushka Ingle",
        class: "TE CSE",
      },
      {
        position: 3,
        player1: "Riya Vhatkar",
        player2: "Samiksha Rane",
        class: "SE EXTC",
      },
    ],
  },
];

const DoublesCompo = ({ eventName, data }) => {
  return (
    <>
      <Table className="mt-4">
        <TableHeader>
          <TableRow>
            <TableHead className="text-center text-white">
              {eventName}
            </TableHead>
          </TableRow>
        </TableHeader>
      </Table>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-center text-white">Position</TableHead>
            <TableHead className="text-center text-white">Player 1</TableHead>
            <TableHead className="text-center text-white">Player 2</TableHead>
            <TableHead className="text-center text-white">Class</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((a, inx) => {
            return (
              <TableRow key={inx}>
                <TableCell
                  className={`text-center ${
                    inx == 0
                      ? "sparks-grad-gold"
                      : inx == 1
                      ? "sparks-grad-silver"
                      : "sparks-grad-bronze"
                  } `}
                >
                  {a.position}
                </TableCell>
                <TableCell
                  className={`text-center ${
                    inx == 0
                      ? "sparks-grad-gold"
                      : inx == 1
                      ? "sparks-grad-silver"
                      : "sparks-grad-bronze"
                  } `}
                >
                  {a.player1}
                </TableCell>
                <TableCell
                  className={`text-center ${
                    inx == 0
                      ? "sparks-grad-gold"
                      : inx == 1
                      ? "sparks-grad-silver"
                      : "sparks-grad-bronze"
                  } `}
                >
                  {a.player2}
                </TableCell>
                <TableCell
                  className={`text-center ${
                    inx == 0
                      ? "sparks-grad-gold"
                      : inx == 1
                      ? "sparks-grad-silver"
                      : "sparks-grad-bronze"
                  } `}
                >
                  {a.class}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </>
  );
};

const SinglesCompo = ({ eventName, data }) => {
  return (
    <>
      <Table className="mt-4">
        <TableHeader>
          <TableRow>
            <TableHead className="text-center text-white">
              {eventName}
            </TableHead>
          </TableRow>
        </TableHeader>
      </Table>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-center text-white">Position</TableHead>
            <TableHead className="text-center text-white">Name</TableHead>
            <TableHead className="text-center text-white">Class</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((a, inx) => {
            return (
              <TableRow key={inx}>
                <TableCell
                  className={`text-center ${
                    inx == 0
                      ? "sparks-grad-gold"
                      : inx == 1
                      ? "sparks-grad-silver"
                      : "sparks-grad-bronze"
                  } `}
                >
                  {a.position}
                </TableCell>
                <TableCell
                  className={`text-center ${
                    inx == 0
                      ? "sparks-grad-gold"
                      : inx == 1
                      ? "sparks-grad-silver"
                      : "sparks-grad-bronze"
                  } `}
                >
                  {a.name}
                </TableCell>
                <TableCell
                  className={`text-center ${
                    inx == 0
                      ? "sparks-grad-gold"
                      : inx == 1
                      ? "sparks-grad-silver"
                      : "sparks-grad-bronze"
                  } `}
                >
                  {a.class}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </>
  );
};

const WinnersCompo = ({ eventName, data }) => {
  return (
    <>
      <Table className="mt-4">
        <TableHeader>
          <TableRow>
            <TableHead className="text-center text-white">
              {eventName}
            </TableHead>
          </TableRow>
        </TableHeader>
      </Table>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-center text-white">Position</TableHead>
            <TableHead className="text-center text-white">Class</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((a, inx) => {
            return (
              <TableRow key={inx}>
                <TableCell
                  className={`text-center ${
                    inx == 0
                      ? "sparks-grad-gold"
                      : inx == 1
                      ? "sparks-grad-silver"
                      : "sparks-grad-bronze"
                  } `}
                >
                  {a.position}
                </TableCell>
                <TableCell
                  className={`text-center ${
                    inx == 0
                      ? "sparks-grad-gold"
                      : inx == 1
                      ? "sparks-grad-silver"
                      : "sparks-grad-bronze"
                  } `}
                >
                  {a.class}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </>
  );
};
const page = () => {
  return (
    <>
      <img
        src="/sparx-bg-h.jpg"
        className="md:w-screen h-screen fixed top-0 -z-10 "
      ></img>
      <div className="  mt-16 flex  justify-center  ">
        <div className="w-9/12 ">
          {data.map((a) => {
            return <WinnersCompo eventName={a["name"]} data={a["data"]} />;
          })}
          {singlesData.map((a) => {
            return <SinglesCompo eventName={a["name"]} data={a["data"]} />;
          })}
          {Doubelsdata.map((a) => {
            return <DoublesCompo eventName={a["name"]} data={a["data"]} />;
          })}
        </div>
      </div>
    </>
  );
};

export default page;
