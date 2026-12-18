export type CustomerReview = {
  id: number;
  name: string;
  rating: number;
  avatarColor: string;
  text: string;
};

export const googleReviewSummary = {
  businessName: "Forte Fix (Cheras) - Phone Repair Specialist",
  rating: 4.9,
  totalReviews: 127,
  updatedAt: "2026-12-17",
  url: "https://www.google.com/maps/place/Forte+Fix+(Cheras)+-+Phone+Repair+Specialist/@3.0814205,101.7289096,17z/data=!3m1!5s0x31cc35a2c6b3966b:0x50c1309fe2edbbfc!4m8!3m7!1s0x31cc35fc6e991e53:0xcb2500199eebfce8!8m2!3d3.0814151!4d101.7314845!9m1!1b1!16s%2Fg%2F11t5j9ywnt?hl=en-GB&entry=ttu&g_ep=EgoyMDI2MTIxNC4wIKXMDSoASAFQAw%3D%3D",
} as const;

export const customerReviews: CustomerReview[] = [
  {
    id: 1,
    name: "Erni Syazwani Abdul Razak",
    rating: 5,
    avatarColor: "#94786D",
    text: "Screen rosak,depa baiki asap even hp tahun 2019..battery pun tukar baru..Harga memang berpatutan..Tq daus and team...",
  },
  {
    id: 2,
    name: "Nabila Ezary",
    rating: 5,
    avatarColor: "#34651F",
    text: "abang ni memang terbaik, repair phone kat sini cepat and pantas and bagussssss saya suka. terima kasih bang!",
  },
  {
    id: 3,
    name: "Muhammad Bakhtyar Hasan",
    rating: 5,
    avatarColor: "#9E42B5",
    text: "Massive thanks to Firdaus! I've brought my phone here three different times now and the service is always top-tier. They actually stand by their warranty system too, I had an issue taken care of completely free of charge on one of my visits. Honest, reliable, and super helpful. Highly recommend!",
  },
  {
    id: 4,
    name: "mohd syafiq",
    rating: 5,
    avatarColor: "#B83B14",
    text: "Pusat baiki phone terbaik.... Repair dgn masa yg cepat.... Owner sangat membantu dan memahami pengguna.... Terima kasih.... Recommend kepada siapa2 untuk dtg ke kedai nie... 5 bintang servis terima kasih",
  },
  {
    id: 5,
    name: "Marble Strudels",
    rating: 5,
    avatarColor: "#50319A",
    text: "I was searching around for a reliable place to repair my cracked iPad, especially because the damage had affected the LCD. Most of the places I checked quoted me quite a high price, so I was really glad when I came across Forte Fix in Cheras. ...",
  },
  {
    id: 6,
    name: "Azfar Anuar",
    rating: 5,
    avatarColor: "#24699C",
    text: "A very fast, good service and professional. Will come again after this for sure.",
  },
  {
    id: 7,
    name: "syafiq mubarak",
    rating: 5,
    avatarColor: "#374151",
    text: "Terbaik , senang ramah ramas terbaik superb faster .",
  },
  {
    id: 8,
    name: "Daniel Nor Azam",
    rating: 5,
    avatarColor: "#167D80",
    text: "Quick fix, informative and friendly staff. Place a little out of the way so please look them up when you're at Ikon Mall and in need of a phone repair.",
  },
  {
    id: 9,
    name: "Muzakkir Musa",
    rating: 5,
    avatarColor: "#526D92",
    text: "Puas hati dengan harga dan servis. Plus ada atome/grabpaylater servis. Senang bila terdesak nak repair phone",
  },
  {
    id: 10,
    name: "ahmad azraei",
    rating: 5,
    avatarColor: "#795548",
    text: "Tukar LCD 15 pro max 30 minit . Memang mantap . Barang ready stock . Senamg berurusan harga pun murah banding kedai lain",
  },
];