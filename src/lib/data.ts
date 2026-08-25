export interface Product {
  id: string;
  name: string;
  image: string;
  color: string;
  desc: string;
  price: number;
}

export const products: Product[] = [
  {
    id: "dimsum",
    name: "Kulit Dimsum",
    image: "/assets/dimsum_wrapper.png",
    color: "#D4805E",
    desc: "Perfectly thin, elastic, and ready for steaming.",
    price: 15000
  },
  {
    id: "pangsit",
    name: "Kulit Pangsit",
    image: "/assets/wonton_wrapper.png",
    color: "#B96645",
    desc: "Crispy when fried, soft when boiled. The versatile choice.",
    price: 12000
  },
  {
    id: "gyoza",
    name: "Kulit Gyoza",
    image: "/assets/gyoza_wrapper.png",
    color: "#A25539",
    desc: "Round wrappers tailored for the perfect pan-fried potstickers.",
    price: 18000
  },
  {
    id: "gelombang-malaysia",
    name: "Gelombang Malaysia",
    image: "/gelombang-malaysia.png",
    color: "#F17623",
    desc: "Premium quality Gelombang Malaysia.",
    price: 20000
  },
  {
    id: "kue-batang-buruk",
    name: "Kue Batang Buruk",
    image: "/kue-batang-buruk.png",
    color: "#308D42",
    desc: "Premium quality Kue Batang Buruk.",
    price: 20000
  },
  {
    id: "qezuku",
    name: "Qezuku",
    image: "/Qezuku.png",
    color: "#D9651B",
    desc: "Premium quality Qezuku.",
    price: 20000
  }
];
