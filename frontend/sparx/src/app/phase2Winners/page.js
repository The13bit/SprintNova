import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";

const inter = [
  {
    name: "Box Cricket (Boys) (InterCollege)",
    data: [
      {
        position: 1,
        College: "XIE",
        Players: [
          "Alroy Fernandes",
          "Vedang Rane",
          "Siddhesh Tambe",
          "Vedant Bhatade",
          "Piyush Worlikar",
          "Atharva Gaikwad",
          "Soham Vanjivale",
          "Pranay Sawant",
          "Nikhil Chilliveri",
        ],
      },
      {
        position: 2,
        College: "VPPCOE",
        Players: [
          "Harshad Kapse",
          "Atharva Bhalekar",
          "Prasad Kadam",
          "Darshan Kamble",
          "Shubham More",
          "Shlok",
          "Aryan",
          "Rohit",
          "Pranit",
          "Sairaj",
          "Siddharth",
        ],
      },
    ],
  },
  {
    name: "Rink Football(Boys) (InterCollege)",
    data: [
      {
        position: 1,
        College: "DG Ruparel",
        Players: [
          "Ram Madye",
          "Chinmay Sawant",
          "Uttam Pal",
          "Aryan Shelar",
          "Pranav Satpute",
          "Parth Yadav",
          "Om Naik",
          "Sahil Mengu",
          "Numaan",
        ],
      },
      {
        position: 2,
        College: "Valia [Andheri]",
        Players: [
          "Balram Sahani",
          "Sachit",
          "Marlon",
          "Daksh",
          "Aayan",
          "Chatur",
          "Avam",
          "Prince",
          "Pankaj",
        ],
      },
    ],
  },
  {
    name: "chess (Boys) (Intercollege)",
    data: [
      {
        position: 1,
        College: "Shah & Anchor",
        Players: ["Rishi"],
      },
      {
        position: 2,
        College: "VIT",
        Players: ["Bhavesh"],
      },
    ],
  },
  {
    name: "chess (Girls) (Intercollege)",
    data: [
      {
        position: 1,
        College: "Don Bosco",
        Players: ["Nicole Saldanha"],
      },
      {
        position: 2,
        College: "Fr Conceicao Rodrigues",
        Players: ["Nicole Mascarenhas"],
      },
    ],
  },
  {
    name: "carrom (boys) (Intercollege)",
    data: [
      { position: 1, College: "SHM", Players: ["Aditya Belekar"] },
      { position: 2, College: "Abeda Inamdar", Players: ["Abhishek More"] },
    ],
  },
  {
    name: "carrom (girls) (Intercollege)",
    data: [
      { position: 1, College: "Shah & Anchor", Players: ["Laya Ambati"] },
      { position: 2, College: "Shah & Anchor", Players: ["Dikshita"] },
    ],
  },
  {
    name: "carrom (boys double) (Inter)",
    data: [
      {
        position: 1,
        College: "Vishnu Waman",
        Players: ["Janathan Bonal", "Bhagesh Pawar"],
      },
      {
        position: 2,
        College: "Shah & Anchor",
        Players: ["Shardul Bhandare", "Jighnesh Sadaye"],
      },
    ],
  },
  {
    name: "carrom (girls doubles) (Inter)",
    data: [
      {
        position: 1,
        College: "Shah & Anchor",
        Players: ["Laya Ambati", "Mohini Shinda"],
      },
      {
        position: 2,
        College: "Shah & Anchor",
        Players: ["Dikshita Poojari", "Vaishnavi Rathod"],
      },
    ],
  },
  {
    name: "open cricket (Intra)",
    data: [
      {
        position: 1,
        College: "TE COMPS",
        Players: [
          "Alroy",
          "Siddhesh",
          "Vedang",
          "Satyam",
          "Aman",
          "Aditya",
          "Sahil P",
          "Enosh",
          "Rishikesh",
          "Saish",
          "Tanmay",
        ],
      },
      {
        position: 2,
        College: "SE IT",
        Players: [
          "Sarvesh Singh",
          "Shlok",
          "Sanchit Patil",
          "Tanmay Bhave",
          "Aditya Sanka",
          "Nikish",
          "Jordan Fernandes",
          "Austin Trinidad",
          "Omkar Tambe",
          "Darwin D'Souza",
          "Dinesh Suthar",
          "Yash Dhanur",
        ],
      },
      {
        position: 3,
        College: "BE IT",
        Players: [
          "Siddharth Shinde",
          "Aditya Ghadge",
          "Steve Hetya",
          "Sumedh Shinde",
          "Harsh Sharma",
          "Vivek Singh",
          "Prathamesh Vaidya",
          "Mayuresh Balsaraf",
          "Sumit Vishwakarma",
          "Piyush Mane",
          "Kushal Jogi",
          "Vedant Gharat",
        ],
      },
    ],
  },
  {
    name: "open football (boys) (Intra)",
    data: [
      {
        position: 2,
        College: "BE COMPS",
        Players: [
          "Manas Dhanawade",
          "Zivan",
          "Aaron",
          "Nijel",
          "Atharva",
          "Anurag",
          "Aryan",
          "Rickson",
          "Ashish",
          "Sam",
        ],
      },
      {
        position: 1,
        College: "BE EXTC",
        Players: [
          "Shantanu Ramteke",
          "Tanuj Patwardhan",
          "Sanskar Rander",
          "Yadnesh Meher",
          "Swaraj Gandhi",
          "Derick Lewis",
          "Mayuresh Avhad",
          "Sahastrak Chopade",
          "Derick Lewis",
          "Ujjwal Gupta",
        ],
      },
      {
        position: 3,
        College: "SE IT",
        Players: [
          "Sarvesh",
          "Shlok",
          "Jordan",
          "Musab",
          "Austin",
          "Yash",
          "Aksh",
          "Cyrus",
          "Atharva",
          "Nihal",
          "Darwin",
          "Ronit",
        ],
      },
    ],
  },
  {
    name: "open football (girls) (intra)",
    data: [
      {
        position: 2,
        College: "SE IT",
        Players: [
          "Siddhi",
          "Madhura",
          "Bhumika",
          "Sanjhali",
          "Alice",
          "Priyanka",
          "Harshita",
        ],
      },
      {
        position: 1,
        College: "SE COMPS",
        Players: ["Sarah", "Akanksha", "Rutuja", "Saachi", "Riya"],
      },
      {
        position: 3,
        College: "TE COMPS",
        Players: [
          "Riddhi Hadawale",
          "Suwinsa Sahaya",
          "Cecilia Dinesh",
          "Anchal Banka",
          "Zenobia",
          "Hetal",
        ],
      },
    ],
  },
  {
    name: "kabaddi (Boys) (Intra)",
    data: [
      {
        position: 2,
        College: "SE IT",
        Players: [
          "Sanchit",
          "Sarvesh",
          "Yash",
          "Sumit",
          "Aditya",
          "Shlok",
          "Tanmay",
          "Asmit",
          "Austin",
          "Darwin",
        ],
      },
      {
        position: 1,
        College: "TE COMPS",
        Players: [
          "Siddhesh",
          "Amey",
          "Aditya",
          "Chris",
          "Rishi",
          "Aman",
          "Vedang",
          "Satyam",
          "Sahil",
          "Alroy",
        ],
      },
      {
        position: 3,
        College: "SE COMPS",
        Players: [
          "Soham",
          "Aryan",
          "Shivam",
          "Jared",
          "Joy",
          "Alston",
          "Deep M",
          "Gaurang",
        ],
      },
    ],
  },
  {
    name: "kabaddi (Girls) (Intra)",
    data: [
      {
        position: 2,
        College: "SE CSE",
        Players: [
          "Sakshi",
          "Reema",
          "Venu",
          "Mayuri",
          "Sandhya",
          "Rochelle",
          "Alvina",
        ],
      },
      {
        position: 1,
        College: "TE CSE",
        Players: [
          "Grishma Kambalcha",
          "Bhanavi Pandey",
          "Isha Vanjare",
          "Vishnu Priya Sahu",
          "Simran Gorad",
          "Prachi lakhan",
        ],
      },
      {
        position: 3,
        College: "TE COMPS",
        Players: [
          "Cecilia",
          "Suwinsa",
          "Zenobia",
          "Anchal",
          "Riddhi",
          "Hetal",
          "Eshita",
        ],
      },
    ],
  },
  {
    name: "volleyball (Boys) (Intra)",
    data: [
      {
        position: 2,
        College: "TE CSE",
        Players: [
          "Samarth Chavan",
          "Anurag Tiwari",
          "Sahil Bhambedkar",
          "Brett Dsouza",
          "Mandar Kolpe",
          "Pankaj Singh",
          "Shreyash Gardi",
          "Sumeet Bhagat",
        ],
      },
      {
        position: 1,
        College: "TE EXTC",
        Players: [
          "Soham Mohite",
          "Vedant Bhatade",
          "Vansh Tawar",
          "Devansh Sharma",
          "Durvesh Bedre",
          "Sonu Mallah",
          "Subs",
          "Vaishnav Pashte",
          "Sanidhya Dwivedi",
          "Shubham Gawde",
        ],
      },
      {
        position: 3,
        College: "TE COMPS",
        Players: [
          "Siddhesh Tambe",
          "Rishikesh Uttekar",
          "Aditya Naik",
          "Vedang Rane",
          "Yash Gade",
          "Satyam Yadav",
          "Sai Nikam",
          "Chris Burkhao",
          "Alroy Fernandes",
        ],
      },
    ],
  },
  {
    name: "volleyball (Girls) (Intra)",
    data: [
      {
        position: 2,
        College: "SE IT",
        Players: ["Sanjhali", "Siddhi", "Arya", "Alice", "Bhumika", "Harshita"],
      },
      {
        position: 1,
        College: "SE EXTC",
        Players: [
          "Riya Vhatkar",
          "Gauri Patil",
          "Latika Kanal",
          "Samiksha Rane",
          "Divya Vangari",
          "Harshita Rao",
        ],
      },
    ],
  },{
    "name": "Tug of War (Boys) (Intra)",
    "data": [
      {
        "position": 2,
        "College": "SE COMPS",
        "Players": [
          "Jared Wilson",
          "Chris Mendonsa",
          "Royston Fernandes",
          "Aniruddha Kule",
          "Omkar Manjrekar",
          "Clayton Victoria",
          "Silas Shelly",
          "Nixon Dowling",
          "Aryan Gupta",
          "Alston Selvaraj"
        ]
      },
      {
        "position": 1,
        "College": "SE CSE",
        "Players": [
          "Arya Bagwe",
          "Joshua Dsouza",
          "Spandan Desai",
          "Sushant Kumar",
          "Tanmay Telgote",
          "Ujjwal Gupta",
          "Rian Renju",
          "Adonis Jeswin",
          "Siddhant Nair"
        ]
      },
      {
        "position": 3,
        "College": "TE IT",
        "Players": [
          "Darren",
          "Aman",
          "Arjun",
          "Vinit",
          "Pradnesh Patil",
          "Chirayu",
          "Martin",
          "Monis",
          "Zia"
        ]
      }
    ]
  },{
    "name": "Tug of war (Girls) (Intra)",
    "data": [
      {
        "position": 2,
        "College": "TE IT",
        "Players": [
          "Beatrice",
          "Unnati",
          "Srishti",
          "Gayatri",
          "Priyadarshi",
          "Saman"
        ]
      },
      {
        "position": 1,
        "College": "SE EXTC",
        "Players": [
          "Samiksha rane",
          "Rucha",
          "Harshita rao",
          "Gauri patil",
          "Riya vatkar"
        ]
      },
      {
        "position": 3,
        "College": "SE IT",
        "Players": [
          "Aarya",
          "Priyanka",
          "Siddhi",
          "Bhumika",
          "Alice",
          "Vaibhavi"
        ]
      }
    ]
  },{
    "name": "Dogeball (Girls) (Intra)",
    "data": [
      {
        "position": 2,
        "College": "TE IT",
        "Players": [
          "Unnati helekar",
          "Priyadarshi",
          "Srishti Athreya",
          "Gayatri Sule",
          "Beatrice Gomes",
          "Shirley Methri",
          "Saman Khan"
        ]
      },
      {
        "position": 1,
        "College": "TE CSE",
        "Players": [
          "Grishma Kambalcha",
          "Bhanavi Pandey",
          "Anoushka Ingle",
          "Isha Vanjare",
          "Vishnupriya Sahu",
          "Pranjali"
        ]
      },
      {
        "position": 3,
        "College": "TE COMPS",
        "Players": [
          "Riddhi Cecilia",
          "Hetal Suwinsa",
          "Zenobia",
          "Anchal"
        ]
      }
    ]
  },{
    "name": "400M Relay (Mix [2Boys + 2Girls])",
    "data": [
      {
        "position": 3,
        "College": "TE IT",
        "Players": [
          "Arjun",
          "Darren",
          "Priyadarshi",
          "Unnati"
        ]
      },
      {
        "position": 1,
        "College": "SE COMPS",
        "Players": [
          "Joy Nigrel",
          "Pushkar Ghag",
          "Sarah Fernandes",
          "Riya Pataskar"
        ]
      },
      {
        "position": 2,
        "College": "SE IT",
        "Players": [
          "Shlok Ghadigaonkar",
          "Yash Dhanur",
          "Sanjali Thorat",
          "Alice Dmello"
        ]
      }
    ]
  }
];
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
    "name": "100M Race (Boys)",
    "data": [
      { "position": 2, "name": "Yadnesh Meher", "class": "BE EXTC" },
      { "position": 1, "name": "Chris Burkhao", "class": "TE COMPS" },
      { "position": 3, "name": "Sahil Bhambedkar", "class": "TE CSE" }
    ]
  },{
    "name": "100M Race (Girls)",
    "data": [
      { "position": 2, "name": "Simran Gorad", "class": "TE CSE" },
      { "position": 1, "name": "Sanjali Thorat", "class": "SE IT" },
      { "position": 3, "name": "Riya Pataskar", "class": "SE COMPS" }
    ]
  }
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

const Inter = ({ eventName, data }) => {
  return (
    <>
      <Table className="mt-4">
        <TableRow>
          <TableHead className="text-center text-white">{eventName}</TableHead>
        </TableRow>
      </Table>
      <Table>
        <TableHeader>
          <TableHead className="text-center text-white">Position</TableHead>
          <TableHead className="text-center text-white">Players</TableHead>
          <TableHead className="text-center text-white">College</TableHead>
        </TableHeader>
        <TableBody>
          {data.toSorted((a,b)=>a["position"]>b["position"]?1:-1).map((a, inx) => {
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
                  className={`text-left ${
                    inx == 0
                      ? "sparks-grad-gold"
                      : inx == 1
                      ? "sparks-grad-silver"
                      : "sparks-grad-bronze"
                  } `}
                >
                  {a.Players.map((a, inx) => {
                    return <p key={inx}>{a}</p>;
                  })}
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
                  {a.College}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </>
  );
};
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
          {data.toSorted((a,b)=>a["position"]>b["position"]?1:-1).map((a, inx) => {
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
          {data.toSorted((a,b)=>a["position"]>b["position"]?1:-1).map((a, inx) => {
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
          {data.toSorted((a,b)=>a["position"]>b["position"]?1:-1).map((a, inx) => {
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
      <img src="/sparx-bg-h.jpg" className="md:w-screen h-screen fixed top-0 -z-10"/>
      <div className="  mt-16 flex  justify-center  ">
        <div className="w-9/12 ">
          {
            inter.map((a) => {
              return <Inter eventName={a["name"]} data={a["data"]} />;
            })
            /* {data.map((a) => {
            return <WinnersCompo eventName={a["name"]} data={a["data"]} />;
          })}
          {singlesData.map((a) => {
            return <SinglesCompo eventName={a["name"]} data={a["data"]} />;
          })}
          {Doubelsdata.map((a) => {
            return <DoublesCompo eventName={a["name"]} data={a["data"]} />;
          })} */
          }
        </div>
      </div>
    </>
  );
};

export default page;
