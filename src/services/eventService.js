import axios from "./axiosInstance";
import konserImg from "../assets/images/konser.jpg";
import baskaraImg from "../assets/images/baskara.jpg";
import rizkyImg from "../assets/images/rizky.jpg";
import tiaraImg from "../assets/images/tiara.jpg";
import noaImg from "../assets/images/noa.jpg";

export const events = [
  {
    id: 1,
    title: "Konser Musik Bersama Masdho",
    date: "2025-01-12",
    description: "Konser musik terbesar tahun ini dengan artis ternama.",
    price: 150000,
    stock: 50,
    image: konserImg,
  },
  {
    id: 2,
    title: "Konser Musik Bersama Via Valen",
    date: "2025-01-20",
    description: "Konser musik di awal tahun bersama dengan Via Valen.",
    price: 100000,
    stock: 10,
    image: baskaraImg,
  },
  {
    id: 3,
    title: "Konser Musik Bersama Guyonwaton",
    date: "2025-04-10",
    description: "Konser musik terbesar bersama dengan Guyonwaton",
    price: 150000,
    stock: 50,
    image: rizkyImg,
  },
  {
    id: 4,
    title: "Konser Musik Bersama Guyonwaton",
    date: "2025-04-06",
    description: "Konser musik terbesar bersama dengan Guyonwaton",
    price: 150000,
    stock: 50,
    image: tiaraImg,
  },
  {
    id: 5,
    title: "Konser Musik Bersama Guyonwaton",
    date: "2025-04-06",
    description: "Konser musik terbesar bersama dengan Guyonwaton",
    price: 150000,
    stock: 50,
    image: noaImg,
  },
];

export const getEvents = async () => {
  return events;
};

export const getEventById = async (id) => {
  return events.find((e) => e.id === Number(id));
};
