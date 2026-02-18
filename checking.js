const courses = [
  {
    name: "JavaScript",
    price: 1000,
    rating: 4.58,
    isAvilable: false,
    language: ["malayalm", "thamil"],
    mentor: ["123-456-78790"],
  },
  {
    name: "Machine Larning",
    price: 1000,
    rating: 5.6,
    isAvilable: false,
    language: ["Malayalam", "Tamil"],
    mentor: "0000000000",
  },
  {
    name: "python Jango",
    price: 1000,
    rating: 5.8,
    isAvilable: false,
    language: ["Malayalam", "Tamil"],
    mentor: "0000000000",
  },
  {
    name: "Ai",
    price: 1000,
    rating: 5.8,
    isAvilable: false,
    language: ["Malayalam", "Tamil"],
    mentor: "0000000000",
  },
];

function cour(courses) {
  const forValues = courses.forEach((course) => {
    const UI = [
      course.name,
      course.price,
      course.rating,
      course.language,
      course.mentor,
    ];
    console.log(UI);
  });

}


const arrays = [
  { a: "8" },
  { a: "2" },
  { a: "3" },
  { a: "7" },
  { a: "5" },
  { a: "1" },
];
const ser = 'Java'
const a = courses.filter((acc) => {
    // console.log(acc);
    return acc.name.includes(ser)
});
console.log(a);