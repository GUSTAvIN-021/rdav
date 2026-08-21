import InfinitameteMais from "../assets/infinitamente.mais.jpeg";
import LuzDoMundo from "../assets/luz.do.mundo.jpeg";
import Livres from "../assets/livres.front.jpeg";
import Volta from "../assets/volta.jpeg";

export const products = [
  {
    id: 1,
    name: "Infinitamente Mais - Camisa",
    category: "Camisas",
    campaign: "Infinitamente Mais",
    featured: true,
    image: InfinitameteMais,

    variants: [
      {
        model: "T-Shirt",
        price: 45,
        sizes: ["P", "M", "G", "GG"]
      },
      {
        model: "Oversized",
        price: 55,
        sizes: ["P", "M", "G", "GG"]
      },
      {
        model: "Babylook",
        price: 45,
        sizes: ["P", "M", "G"]
      }
    ]
  },

  {
    id: 2,
    name: "Luz do Mundo - Camisa",
    category: "Camisas",
    campaign: "Luz do Mundo",
    featured: true,
    image: LuzDoMundo,

    variants: [
      {
        model: "T-Shirt",
        price: 45,
        sizes: ["P", "M", "G", "GG"]
      },
      {
        model: "Oversized",
        price: 55,
        sizes: ["P", "M", "G", "GG"]
      },
      {
        model: "Babylook",
        price: 45,
        sizes: ["P", "M", "G"]
      }
    ]
  },

  {
    id:3,
    name: "Livres - Camisa",
    category: "Camisas",
    campaign: "Livres",
    featured: true,
    image: Livres,

    variants: [
      {
        model: "T-Shirt",
        price: 45,
        sizes: ["P", "M", "G", "GG"]
      },
      {
        model: "Oversized",
        price: 55,
        sizes: ["P", "M", "G", "GG"]
      },
      {
        model: "Babylook",
        price: 45,
        sizes: ["P", "M", "G"]
      }
    ]
  },
  {
    id:4,
    name: "Volta - Camisa",
    category: "Camisas",
    campaign: "Volta",
    featured: true,
    image: Volta,

    variants: [
      {
        model: "T-Shirt",
        price: 45,
        sizes: ["P", "M", "G", "GG"]
      },
      {
        model: "Oversized",
        price: 55,
        sizes: ["P", "M", "G", "GG"]
      },
      {
        model: "Babylook",
        price: 45,
        sizes: ["P", "M", "G"]
      }
    ]
  },
];