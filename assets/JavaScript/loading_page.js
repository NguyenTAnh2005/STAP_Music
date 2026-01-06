function open_close__appear(a, b) {
    a.classList.remove("appear");
    b.classList.add("appear");
}
// Close big_play
function close_big_play(idclick) {
    document.getElementById(idclick).addEventListener("click", () => {
        document.querySelector(".play_music_big").classList.remove("appear");
    })
}
//Hien thi big_play_Music
function d_b_m(music, tacgia) {
    document.querySelector(".play_music_big").classList.add("appear");
    document.getElementById("audio_big").src = music.src_aud;
    document.getElementById("play_aud_big_img").src = music.src;
    document.querySelector(".ipt_name").textContent = music.name;
    document.querySelector(".ipt_author").textContent = tacgia.name;
}
//Hien thi thong tin tac gia author_card
function display_listMS_authorcard(tacgia, list_MS) {
    list_MS.innerHTML = "";
    document.getElementById("ac_img").src = tacgia.src;
    document.querySelector(".ac_val1").textContent = tacgia.name;
    document.querySelector(".ac_val2").textContent = tacgia.birth;
    let debut = (tacgia.debut_date == "null") ? "None of Data" : tacgia.debut_date;
    document.querySelector(".ac_val3").textContent = debut;
    let from = (tacgia.hometown[0] === "null") ? `${tacgia.hometown[1]}` : `${tacgia.hometown[0]}, ${tacgia.hometown[1]}`;
    document.querySelector(".ac_val4").textContent = from;
    let id_author = tacgia.id;
    fetch("assets/Data/music.json")
        .then(response => response.json())
        .then(dm => {
            let stt = 1;
            dm.forEach(dm_iten => {
                if (dm_iten.id_author === id_author) {
                    let a = `
                         <div class="ac_list_item flex-row">
                            <span>${stt}</span>
                            <img src="${dm_iten.src}">
                            <span>${dm_iten.name}</span>
                        </div>`
                    stt++;
                    list_MS.innerHTML += a;
                }
            })
        })
}
// Ham tat TT tac gia
function closeTG() {
    document.getElementById("close_author_card").addEventListener("click", () => {
        document.querySelector(".author_card").classList.remove("appear");
    }
    )
}
// Hien thi thong tin tac gia khi nhan vao tacgia
function display_musician() {
    let arr = document.querySelectorAll(".musician_element");
    arr.forEach(i => {
        i.addEventListener("click", () => {
            fetch("assets/Data/musician.json")
                .then(response => response.json())
                .then(musician_data => {
                    let fmc = musician_data.find(mc => mc.id == i.getAttribute("data-id"));
                    document.querySelector(".author_card").classList.add("appear");
                    display_listMS_authorcard(fmc, document.getElementById("ac_list"));
                    closeTG();
                })
        })
    })
}
// Phats nhạc khi ấn vào bài hát
function play_small(id_element) {
    let ListM = document.querySelectorAll(id_element);
    ListM.forEach(m => {
        m.addEventListener("click", (event) => {
            event.preventDefault();
            document.querySelector(".playmusic_small").scrollIntoView({ behavior: "smooth" });
            document.querySelector(".author_card").classList.remove("appear");
            document.querySelector(".play_music_big").classList.remove("appear");
            fetch("assets/Data/music.json")
                .then(response => response.json())
                .then(data_music => {
                    let found_music = data_music.find(dm => dm.id == m.getAttribute("data-id"));
                    document.getElementById("audio_small").src = found_music.src_aud;
                    document.getElementById("play_aud_small_img").src = found_music.src;
                    fetch("assets/Data/musician.json")
                        .then(response => response.json())
                        .then(data_tacgia => {
                            let foundtg = data_tacgia.find(tg => tg.id == found_music.id_author);
                            document.getElementById("audio_info").textContent = `${found_music.name} - (${foundtg.name})`
                            // sau khi nhan vao bai hat tiep tuc lang nghe su kien neu nhan vao mo play big
                            document.getElementById("open_play_big").addEventListener("click", () => {
                                d_b_m(found_music, foundtg);
                            })
                            //tat big play
                            close_big_play("close_play_big");
                            // Hien ra TT tac gia khi an vao icon  dong thoi dong play mo info
                            let big_info = document.querySelector(".author_card");
                            let big_play = document.querySelector(".play_music_big");
                            document.getElementById("open_author_info").onclick = () => {
                                document.getElementById("ac_list").innerHTML = "";
                                display_listMS_authorcard(foundtg, document.getElementById("ac_list"));
                                open_close__appear(big_play, big_info);
                            }
                            // dong mo nhu tren nhung nguoc lai 
                            document.getElementById("back_to_music").addEventListener("click", function () {
                                open_close__appear(big_info, big_play);
                            })
                            // tat nhac big
                            document.getElementById("close_author_card").addEventListener("click", function () {
                                big_info.classList.remove("appear");
                            })
                        })
                })
        })
    })
}
// Cac ham tao phan tu inner HTML nho cap 1 (Bai hat, tac gia, the loai)
function create_music_element(eid, src, name, authorname) {
    return ` <div class="music_element" data-id=${eid}>
                <div class="right_music"><img src="${src}" class="music_img"></div>
                <div class="left_music">
                    <span class="music_title">${name}</span>
                    <span class="music_author">${authorname}</span>
                </div>
            </div>`
}
function create_music_top_element(STT, eid, src, name, auhorname, typename) {
    return `
        <div class="tcli flex_row" data-id=${eid}>
            <span>${STT}</span>
            <span class="flex_row">
                <img src="${src}">
                <span>${name}</span>
            </span>
            <span>${auhorname}</span>
            <span>${typename}</span>
        </div>`
}
function create_muiscian_element(eid, src, name, hometown_arr) {
    let i = (hometown_arr[1] != "Viet Nam") ? 0 : 1;
    return `
    <div class="musician_element" data-id=${eid}>
        <div class="musician_img"><img src="${src}"></div>
            <div class="musician_info flex_column">
                    <span class="m_name">${name}</span>
                    <span class="m_country">${hometown_arr[i]}</span>
            </div>
    </div>`
}
function create_type_element(src, name) {
    return `
         <div class="type_element">
            <div class="type_element_img"><img src="${src}"></div>
            <div class="type_element_title">${name}</div>
        </div>`
}
// Tao Playsit
function create_playsit_ele(src, name) {
    return `
        <div class="PL_me flex_column">
            <img src="${src}">
            <span>${name}</span>
        </div>
    `
}
// +++++++++++++++++++++++++++++++++++++++ Hien thi am nhac tren slide
let i_p = 0; //index page music
let m_c_m = 12;//max_count_music
function getip(new_arr) {
    let listMs = document.getElementById("music_list");
    listMs.innerHTML = "";
    let pm = new_arr.slice(i_p * m_c_m, i_p * m_c_m + m_c_m);
    pm.forEach(m_e => {
        fetch("assets/Data/musician.json")
            .then(response => response.json())
            .then(Data => {
                let found_musician = Data.find(casi => casi.id === m_e.id_author);
                listMs.innerHTML += create_music_element(m_e.id, m_e.src, m_e.name, found_musician.name);
                play_small(".music_element");
            })
    })
}
// +++++++++++++++++++++++++++++++++++++++ Hien thi ca si tren slide
let i_p_a = 0;
let m_c_a = 5;
function Load_element_a(new_arr) {
    let listMscian = document.getElementById("musician_list");
    listMscian.innerHTML = "";
    let pa = new_arr.slice(i_p_a * m_c_a, i_p_a * m_c_a + m_c_a);
    pa.forEach(mce => {
        listMscian.innerHTML += create_muiscian_element(mce.id, mce.src, mce.name, mce.hometown);
    })
    display_musician();
    close_big_play("close_play_big");

}
// +++++++++++++++++++++++++++++++++++++++ Hien thi the loai tren slide
let i_p_t = 0;
let m_c_t = 6;
function Load_element_t(new_arr) {
    let listTy = document.getElementById("type_list");
    listTy.innerHTML = "";
    let pt = new_arr.slice(i_p_t * m_c_t, i_p_t * m_c_t + m_c_t);
    pt.forEach(t_e => {
        listTy.innerHTML += create_type_element(t_e.src, t_e.name);
    })
}
/// Cac ham khi tuong tac vao thanh nav
export function loading_Home() {
    fetch("./home.html")
        .then(response => response.text())
        .then(home_data => {
            document.getElementById("main").innerHTML = home_data;
            // Lấy DL từ music.json bỏ vào phần Líst Music của Home.html 
            fetch("assets/Data/music.json")
                .then(response => response.json())
                .then(music_data => {
                    getip(music_data);
                    i_p = 0;
                    document.getElementById("lm_next").addEventListener("click", () => {
                        if ((i_p + 1) * m_c_m < music_data.length) { i_p++; getip(music_data); }
                    });
                    document.getElementById("lm_pre").addEventListener("click", () => {
                        if (i_p >= 1) { i_p--; getip(music_data); }
                    });
                })
            // Lấy DL từ musician.jon bỏ vào List Ca si cua trang home.html
            fetch("assets/Data/musician.json")
                .then(response => response.json())
                .then(musician_data => {
                    Load_element_a(musician_data);
                    i_p_a = 0;
                    document.getElementById("la_next").addEventListener("click", () => {
                        if ((i_p_a + 1) * m_c_a < musician_data.length) { i_p_a++; Load_element_a(musician_data); }
                    });
                    document.getElementById("la_pre").addEventListener("click", () => {
                        if (i_p_a >= 1) { i_p_a--; Load_element_a(musician_data); }
                    });

                })
            // Lấy DL từ type.json bỏ vào LIST TYPE của trang home.html
            fetch("assets/Data/type.json")
                .then(response => response.json())
                .then(type_data => {
                    Load_element_t(type_data);
                    i_p_t = 0;
                    document.getElementById("ty_next").addEventListener("click", () => {
                        if ((i_p_t + 1) * m_c_t < type_data.length) { i_p_t++; Load_element_t(type_data); }
                    });
                    document.getElementById("ty_pre").addEventListener("click", () => {
                        if (i_p_t >= 1) { i_p_t--; Load_element_t(type_data); }
                    });
                })
        })
        .catch(err => console.log("ERROR LOADING JSON", err));
}

export function loading_Top() {
    let stt = 1;
    fetch("./top.html")
        .then(response => response.text())
        .then(top_data => {
            document.getElementById("main").innerHTML = top_data;
            fetch("assets/Data/music.json")
                .then(response => response.json())
                .then(m_data => {
                    m_data.forEach(m => {
                        fetch("assets/Data/musician.json")
                            .then(response => response.json())
                            .then(data => {
                                let foundM = data.find(f => f.id == m.id_author);
                                fetch("assets/Data/type.json")
                                    .then(response => response.json())
                                    .then(data => {
                                        let foundT = data.find(f => f.id == m.id_type);
                                        if (stt <= 50) {
                                            document.querySelector(".top_content_list").innerHTML += create_music_top_element(stt, m.id, m.src, m.name, foundM.name, foundT.name);
                                            stt++;
                                        }
                                        play_small(".tcli");
                                    })

                            })
                    })
                })
        })
        .catch(err => console.log("ERROR LOADING JSON", err));
}

export function loading_Musician() {
    fetch("./musician.html")
        .then(response => response.text())
        .then(musician_data => {
            document.getElementById("main").innerHTML = musician_data;
            fetch("assets/Data/musician.json")
                .then(response => response.json())
                .then(data => {
                    data.forEach(m => {
                        if (m.hometown[1] === "Viet Nam") {
                            document.querySelector(".m_vie").innerHTML += create_muiscian_element(m.id, m.src, m.name, m.hometown);
                        }
                        else { document.querySelector(".m_for").innerHTML += create_muiscian_element(m.id, m.src, m.name, m.hometown); }
                    })
                    display_musician();
                })
        })
        .catch(err => console.log("ERROR LOADING JSON", err));
}
export function loading_Type() {
    fetch("./type.html")
        .then(response => response.text())
        .then(type_data => {
            document.getElementById("main").innerHTML = type_data;
            fetch("assets/Data/type.json")
                .then(response => response.json())
                .then(data => {
                    let arr_rand = [];
                    for (let i = 0; i < data.length; i++) {
                        let k = Math.round(Math.random() * 14);
                        document.querySelector(".type_all").innerHTML += create_type_element(data[i].src, data[i].name);
                        if (!arr_rand.includes(k)) {
                            arr_rand.push(k);
                            document.querySelector(".type_popular").innerHTML += create_type_element(data[i].src, data[i].name);
                        }

                    }
                    console.log(arr_rand);
                })
        })
        .catch(err => console.log("ERROR LOADING JSON", err));

}
export function loading_Playsit() {
    fetch("./playsit.html")
        .then(response => response.text())
        .then(playsit_data => {
            document.getElementById("main").innerHTML = playsit_data;
            let psm = document.querySelectorAll(".playsit_m");
            psm.forEach(p => {
                fetch("assets/Data/music.json")
                    .then(response => response.json())
                    .then(data => {
                        for (let i = 0; i <= 5; i++) {
                            let rm = Math.floor(Math.random() * 60);
                            p.innerHTML += create_playsit_ele(data[rm].src, data[rm].name);
                        }
                    })
            })

        })
        .catch(err => console.log("ERROR LOADING JSON", err));
}
export function loading_Help() {
    fetch("./help.html")
        .then(response => response.text())
        .then(help_data => {
            document.getElementById("main").innerHTML = help_data
        })
        .catch(err => console.log("ERROR LOADING JSON", err));
}
//========================================Hiện ND khi tương tác với thanh nav================================================================/
///=======================================HOME
document.getElementById("nav_home").addEventListener("click", (event) => {
    event.preventDefault(); // Ngừng tải lại trang mặc định của trình duyệt
    loading_Home();
});
//// ============================================ TOP
document.getElementById("nav_top").addEventListener("click", function (event) {
    event.preventDefault();
    loading_Top();
})
//// ============================================ MUSICIAN
document.getElementById("nav_musician").addEventListener("click", function (event) {
    event.preventDefault();
    loading_Musician();
})
//// ============================================ TYPE
document.getElementById("nav_type").addEventListener("click", function (event) {
    event.preventDefault();
    loading_Type();
})
//// ============================================ PLAYSIT
document.getElementById("nav_playsit").addEventListener("click", function (event) {
    event.preventDefault();
    loading_Playsit();
})
//// ============================================ HELP
document.getElementById("nav_help").addEventListener("click", function (event) {
    event.preventDefault();
    loading_Help();
})
