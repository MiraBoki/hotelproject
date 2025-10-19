const getnavbar = document.querySelector(".nav_list_container");
const getnav = document.querySelector(".nav_bar");
const togglebtn = document.getElementById("togglebtn");
const circle = document.getElementById("circle");
const differentbg = document.getElementById("room_section");
const meetingroom = document.querySelector(".meeting_room_section_container");
// const getroomdetail = document.getElementsByClassName("room_detail");
const body = document.body;

const rooms = document.querySelectorAll(".room_detail");
// console.log(rooms[0]);
// rooms[0].classList.add("room_one")

const roomClasses = ["room_one", "room_two", "room_three", "room_four", "room_five"];
const addAni = [30,700,1430];

document.addEventListener("scroll",()=>{

    // console.log(scrollY); // 110  , 770 , 1430 

    if(scrollY >= addAni[0]){
        rooms[0].classList.add(roomClasses[0]);
        rooms[1].classList.add(roomClasses[1]);
    }else{
        rooms[0].classList.remove(roomClasses[0]);
        rooms[1].classList.remove(roomClasses[1]);
    }

    if(scrollY >= addAni[1]){
        rooms[2].classList.add(roomClasses[2]);
        rooms[3].classList.add(roomClasses[3]);
    }else{
        rooms[2].classList.remove(roomClasses[2]);
        rooms[3].classList.remove(roomClasses[3]);
    }

    if(scrollY >= addAni[2]){
        rooms[4].classList.add(roomClasses[4]);
    }else{
        rooms[4].classList.remove(roomClasses[4]);
    }

    

    if(scrollY >= 70){
        // getnavbar.classList.add("fixed-top");
        getnavbar.classList.add("nav_widthfull");
        getnav.classList.add("fixed-top");
    }else{
        // getnavbar.classList.remove("fixed-top");
        getnavbar.classList.remove("nav_widthfull");
        getnav.classList.remove("fixed-top");
    }
    

});

togglebtn.addEventListener("click",()=>{

    togglebtn.classList.toggle("active");
    body.classList.toggle("active");
    differentbg.classList.toggle("active");
    meetingroom.classList.toggle("active");
    
});