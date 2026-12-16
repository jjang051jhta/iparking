//btn-all을 클릭했을때 header에 active라는 class를 toggle 시켜줘
const btnAll = document.querySelector(".btn-all"); //camel case
const header = document.querySelector(".header");
const depth01 = document.querySelector(".deoth01");

btnAll.addEventListener("click", () => {
  header.classList.toggle("active");
});
//depth01에 click 이벤트 처리해보기 이때 active 클래스를 toggle해보기
//리모콘.채널변경(5)
