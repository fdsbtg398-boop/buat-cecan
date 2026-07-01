// ===============================
// LOADING
// ===============================

window.onload = function () {
    setTimeout(() => {
        document.getElementById("loading").style.opacity = "0";
        setTimeout(() => {
            document.getElementById("loading").style.display = "none";
        }, 1000);
    }, 2500);
};

// ===============================
// DATA
// ===============================

const surat = `

Cieee cieee udahhh 1 tahunn 11 bulannn nihhh sayanggg kuuu ❤️

Makasi yaa sayangg sudah bertahan sejauh ini.

Dan makasii yaaa kamuu suda maafin kesalahan Bintang yang banyak itu.

Sayanggg liatt gee sayangg hubungan yang dibilang

"Ah paling gak bertahan lama."

Liattt kitaaaa...

udahh mauuu 2 tahunnn sayanggg ❤️

1 bulan lagi hubungan kita 2 tahunnn yeyyyyy.

Maaff yaaa Bintangg belumm bisaa jadi cowo yang kamuu mau.

Bintang perlahan-lahan lagi berubah kok sayang ❤️

Semogaaa kita akann selaluuu selamanyaa.

Maaff yaaa sayangg kalau selama hubungan ini akuuu sering buat kamuu marahh dan ngecewain.

Ayoooo sayanggg kuuuu berjuang terusss ❤️

1 bulan lagi kita 2 tahunnnn.

Loveee Youuu Sayanggg Nyaaa Akuu ❤️

~ Bintang ❤️
`;

// ===============================
// BUKA SURAT
// ===============================

const openBtn = document.getElementById("openBtn");
const envelope = document.getElementById("envelope");
const envelopeSection = document.getElementById("envelopeSection");

openBtn.onclick = () => {

    document.getElementById("welcome").style.display = "none";

    envelopeSection.style.display = "flex";

}

envelope.onclick = () => {

    envelope.classList.add("open");

    ketikSurat();

}

// ===============================
// TYPEWRITER
// ===============================

let i = 0;

function ketikSurat() {

    const target = document.getElementById("typing");

    target.innerHTML = "";

    let interval = setInterval(() => {

        target.innerHTML += surat.charAt(i);

        i++;

        target.scrollTop = target.scrollHeight;

        if (i >= surat.length) {

            clearInterval(interval);

            setTimeout(() => {

                document.getElementById("gallery").style.display = "flex";

                document.getElementById("gallery").scrollIntoView({
                    behavior: "smooth"
                });

            }, 3000);

        }

    }, 35);

}

// ===============================
// MUSIK
// ===============================

const music = document.getElementById("music");

const musicBtn = document.getElementById("musicBtn");

let play = false;

musicBtn.onclick = () => {

    if (!play) {

        music.play();

        musicBtn.innerHTML = "⏸";

        play = true;

    } else {

        music.pause();

        musicBtn.innerHTML = "🎵";

        play = false;

    }

}

// ===============================
// LAMA HUBUNGAN
// ===============================

const mulai = new Date("2024-08-02");

function hubungan() {

    let sekarang = new Date();

    let tahun = sekarang.getFullYear() - mulai.getFullYear();

    let bulan = sekarang.getMonth() - mulai.getMonth();

    let hari = sekarang.getDate() - mulai.getDate();

    if (hari < 0) {

        bulan--;

        hari += 30;

    }

    if (bulan < 0) {

        tahun--;

        bulan += 12;

    }

    document.getElementById("relationship").innerHTML =
        `${tahun} Tahun ${bulan} Bulan ${hari} Hari ❤️`;

}

hubungan();

// ===============================
// COUNTDOWN
// ===============================

const targetDate = new Date("2026-08-02 00:00:00");

setInterval(() => {

    let sekarang = new Date();

    let selisih = targetDate - sekarang;

    let hari = Math.floor(selisih / 1000 / 60 / 60 / 24);

    let jam = Math.floor((selisih / 1000 / 60 / 60) % 24);

    let menit = Math.floor((selisih / 1000 / 60) % 60);

    let detik = Math.floor((selisih / 1000) % 60);

    document.getElementById("day").innerHTML = hari;
    document.getElementById("hour").innerHTML = jam;
    document.getElementById("minute").innerHTML = menit;
    document.getElementById("second").innerHTML = detik;

}, 1000);

// ===============================
// PINDAH KE COUNTDOWN
// ===============================

setTimeout(() => {

    document.getElementById("loveTime").style.display = "flex";

}, 20000);

// ===============================
// HALAMAN TERAKHIR
// ===============================

setTimeout(() => {

    document.getElementById("ending").style.display = "flex";

}, 30000);

// ===============================
// FIREWORK SEDERHANA
// ===============================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function firework() {

    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height / 2;

    for (let i = 0; i < 40; i++) {

        ctx.beginPath();

        ctx.arc(
            x + Math.random() * 120 - 60,
            y + Math.random() * 120 - 60,
            3,
            0,
            Math.PI * 2
        );

        ctx.fillStyle =
            `hsl(${Math.random() * 360},100%,60%)`;

        ctx.fill();

    }

    setTimeout(() => {

        ctx.clearRect(0, 0, canvas.width, canvas.height);

    }, 800);

}

setInterval(firework, 2000);