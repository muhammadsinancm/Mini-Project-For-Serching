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

const format = (name) => name.charAt(0).toUpperCase() + name.slice(1);
// const rformat = (rating) => rating.math.round(rating * 10) / 10;

function courseName(courses) {
  const courseContainer = document.querySelector("#course-container");
  courseContainer.innerHTML = ''

  courses.forEach((course) => {
    const courseUI = `<div class="course1">
             <h3>${format(course.name)}</h3>
             <p>Price:${course.price}</p>
             <p>Rating:${Math.round(course.rating * 10)/10}</p>
             <p>Language:${course.language}</p>
             <p>Mentor:${course.mentor}</p>
             </div>`;            

    courseContainer.innerHTML = courseContainer.innerHTML + courseUI;
  });
}

function topCoursecount(courses) {
  const topRate = courses.reduce((topCou, course) => {
    return topCou.rating > course.rating ? topCou : course;
  });
  return topRate;
}

function topCourseList(courses) {
  const returnToplist = topCoursecount(courses);
  // console.log(returnToplist);

  const courseUI = `<div class="course1">
             <h3>${format(returnToplist.name)}</h3>
             <p>Price:${returnToplist.price}</p>
             <p>Rating:${Math.round(returnToplist.rating * 10)/10}</p>
             <p>Language:${returnToplist.language}</p>
             <p>Mentor:${returnToplist.mentor}</p>
             </div>`;

  const displayig = document.getElementById("top-course-list");
  displayig.innerHTML = courseUI;
}

function serchValues(courses, value) {
    const returnSerchvalues = courses.filter((items)=> {
        return items.name.includes(value)  
    })
    courseName(returnSerchvalues)
    courseCountlist(returnSerchvalues)
    console.log(returnSerchvalues);
}

function courseCountlist(courses) {
  document.getElementById(
    "course-cound"
  ).innerText = `${courses.length} courses`;
}

function initPage() {
    courseCountlist(courses)
    courseName(courses);
    topCourseList(courses);

    const serch = document.querySelector("#serch")
    serch.addEventListener('input', (event)=> {
        serchValues(courses, event.target.value)
    })
    
}

initPage();
