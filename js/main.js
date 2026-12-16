//btn-all을 클릭했을때 header에 active라는 class를 toggle 시켜줘
const btnAll = document.querySelector(".btn-all"); //camel case
const header = document.querySelector(".header");
const depth01List = document.querySelectorAll(".depth01");

btnAll.addEventListener("click", () => {
  header.classList.toggle("active");
});
depth01List.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    const depth02 = item.closest("li").querySelector(".depth02");
    depth02.style.height = depth02.scrollHeight + "px";
    item.classList.toggle("active");
  });
});
// depth01List[0].addEventListener("click", (e) => {
//   e.preventDefault();
//   depth01List[0].classList.toggle("active");
// });
// depth01List[1].addEventListener("click", (e) => {
//   e.preventDefault();
//   depth01List[1].classList.toggle("active");
// });
// depth01List[2].addEventListener("click", (e) => {
//   e.preventDefault();
//   depth01List[2].classList.toggle("active");
// });
// depth01List[3].addEventListener("click", (e) => {
//   e.preventDefault();
//   depth01List[3].classList.toggle("active");
// });

//depth01에 click 이벤트 처리해보기 이때 active 클래스를 toggle해보기
//리모콘.채널변경(5)
