//GỌI  SẴN HÀM LOAD HOME NGAY KHI TẢI TRANG WEB

import("./loading_page.js").then(module => {
    module.loading_Home();
})


//===========================Hiệu ứng bên duói thanh navnav
let arr_nav_items = document.querySelectorAll(".nav_item");
let arr_nav_text = document.querySelectorAll(".nav_text");
arr_nav_items.forEach(ni => {
    ni.addEventListener("click", function (event) {
        event.preventDefault();
        arr_nav_text.forEach(nt => nt.classList.remove("active"));
        ni.querySelector(".nav_text").classList.add("active");
    })
});

//==========================Them hieu ung khi mouseover vao thanhnav
arr_nav_items.forEach(ni => {
    ni.addEventListener("click", function () {
        arr_nav_items.forEach(ni2 => {
            ni2.querySelector(".span_navtext").style.color = "";
            ni2.querySelector(".icon_nav").style.color = "";
        })
        this.querySelector(".span_navtext").style.color = "white";
        this.querySelector(".icon_nav").style.color = "white";
    });
});

//=========================Hiện mât khẩu login ___ SIGN_UP
let arr_see_pass = document.querySelectorAll(".see_pass");
arr_see_pass.forEach(icon => {
    icon.addEventListener("click", function () {
        let passInput = this.previousElementSibling;
        if (passInput.type === "password") {
            passInput.type = "text";
            this.classList.remove("fa-eye");
            this.classList.toggle("fa-eye-slash");
        }
        else {
            passInput.type = "password";
            this.classList.remove("fa-eye-slash");
            this.classList.toggle("fa-eye");
        }
    })
});

//===========================Liên quan đến ẩn hiẹne login
//============================ Khởi tạo các biến cần SD nhiều 
const box_login = document.getElementById("box_login");
const box_signup = document.getElementById("box_signup");
const box_forgot = document.getElementById("box_forgot");
//Khi nhấn vào btn thì hiện ra, TH ấn đang hiện login mà ấn vô signup thì login tự động ẩn hoặc ngược lại  
// Ham duoc tham khao tren CHAT GPT, VEry nice
const show_hide = (box_show, box_hide) => {
    box_show.classList.add("isactive");
    box_hide.classList.remove("isactive");
}
document.getElementById("account_icon").addEventListener("click", () => {
    box_login.classList.add("isactive");
})
//===========================Tắt login hoặc signup hay forgot khi nhấn vào x
document.getElementById("cancel_signup").addEventListener("click", () => { box_signup.classList.remove("isactive"); })
document.getElementById("cancel_login").addEventListener("click", () => { box_login.classList.remove("isactive"); })
document.getElementById("cancel_forgot").addEventListener("click", () => { box_forgot.classList.remove("isactive"); })
//============================ Hien ra login hoac signup tu link
document.getElementById("forgotpass_link").addEventListener("click", () => { show_hide(box_forgot, box_login) });
document.getElementById("login_link").addEventListener("click", () => { show_hide(box_login, box_signup); })
document.getElementById("signup_link").addEventListener("click", () => { show_hide(box_signup, box_login) })
///======================xuay anh cua play music khi chay nhac
function play_stop_music(id_audio, id_control, id_img) {
    let iu = document.getElementById(id_audio);
    let ic = document.getElementById(id_control);
    let ii = document.getElementById(id_img);
    ic.addEventListener("click", () => {
        if (iu.paused) {
            iu.play();
            ic.classList.remove("fa-circle-play")
            ic.classList.add("fa-circle-pause")
            ii.classList.add("spin");
        }
        else {
            iu.pause();
            ic.classList.add("fa-circle-play")
            ic.classList.remove("fa-circle-pause")
            ii.classList.remove("spin");
        }
    })
}
play_stop_music("audio_small", "stop_resume_small", "play_aud_small_img");
play_stop_music("audio_big", "stop_resume_big", "play_aud_big_img");
//====================== thay doi mau trai tim khi click
document.getElementById("like").addEventListener("click", function () {
    if (this.classList.contains("fa-regular")) {
        this.classList.remove("fa-regular");
        this.classList.add("fa-solid", "fa-bounce");
        setTimeout(() => {
            this.classList.remove("fa-bounce");
        }, 500);
    }
    else {
        this.classList.remove("fa-solid");
        this.classList.add("fa-regular");
    }
})
// dong cua so setting
document.getElementById("cancel_setting").addEventListener("click", () => {
    document.querySelector(".setting_popup").classList.remove("appear");
})
document.querySelector(".setting_icon").addEventListener("click", () => {
    document.querySelector(".setting_popup").classList.add("appear");
})
// // Hien link khi an vao thanh nav
// document.querySelectorAll(".nav_item").forEach(i => i.addEventListener("click", () => {
//     history.replaceState({}, "", `/_${i.id}`);
// }));
























// function change_boder(c, color) {
//     document.querySelector(c).style.borderColor = color;
// }
// //Che do toi
// document.getElementById("dark").addEventListener("click", () => {
//     document.querySelector(".header").style.backgroundColor = "black";
//     document.querySelector(".login_box").style.backgroundColor = "black";
//     change_boder(".login_box", "white");
//     document.querySelector(".signup_box").style.backgroundColor = "black";
//     change_boder(".signup_box", "white");
//     document.querySelector(".forgot_pass").style.backgroundColor = "black";
//     change_boder(".forgot_pass", "white");
//     document.querySelector(".setting_popup").style.backgroundColor = "black";
//     change_boder(".setting_popup", "white");
//     document.querySelector("#main").style.backgroundColor = "black";
//     document.querySelectorAll(".music_element").forEach(me => { me.style.backgroundColor = "black" });

//     change_boder(".music_content", "white");
//     change_boder(".musician_content", "white");
//     change_boder(".type_content", "white");

//     document.querySelectorAll("span").forEach(span => { span.style.color = "white"; });
//     document.querySelectorAll(".span_navtext").forEach(span => { span.style.color = "white"; });
//     document.querySelectorAll("h1").forEach(span => { span.style.color = "var(--xanh_la_cay)"; });
//     document.querySelectorAll("p").forEach(span => { span.style.color = "white"; });
//     document.querySelectorAll("label").forEach(span => { span.style.color = "var(--xanh_la_cay)"; });

// })
// document.getElementById("light").addEventListener("click", () => {
//     document.querySelector(".header").style.backgroundColor = "white";
//     document.querySelector(".login_box").style.backgroundColor = "white";
//     document.querySelector(".signup_box").style.backgroundColor = "white";
//     document.querySelector(".forgot_pass").style.backgroundColor = "white";
//     document.querySelector(".setting_popup").style.backgroundColor = "white";
//     change_boder(".login_box", "black");
//     change_boder(".signup_box", "black");
//     change_boder(".setting_popup", "black");
//     change_boder(".forgot_pass", "black");

//     change_boder(".music_content", "black");
//     change_boder(".musician_content", "black");
//     change_boder(".type_content", "black");



//     document.querySelector("#main").style.backgroundColor = "white";
//     document.querySelectorAll(".music_element").forEach(me => { me.style.backgroundColor = "white" })

//     document.querySelectorAll("span").forEach(span => { span.style.color = "black"; });
//     document.querySelectorAll("h1").forEach(span => { span.style.color = "black"; });
//     document.querySelectorAll("label").forEach(span => { span.style.color = "black"; });
//     document.querySelectorAll("p").forEach(span => { span.style.color = "var(--xanh_la_cay)"; });
// })