let about= [
    {
        title:"About Me",
        description:"Perkenalkan, saya Muhammad Emil Fikar, seorang siswa SMA IT HSI yang lahir di Lampung pada tanggal 17 Maret 2009. Saya memiliki ketertarikan yang besar dalam bidang teknologi, khususnya di dunia IT dan pengembangan karya digital. Melalui portofolio ini, saya ingin menyajikan berbagai karya yang telah saya buat sebagai hasil dari proses belajar, latihan, dan eksplorasi yang terus saya lakukan. Setiap karya yang ditampilkan merupakan bentuk dedikasi saya dalam mengembangkan kemampuan serta kreativitas, sekaligus menjadi bukti perjalanan dan perkembangan saya di dunia teknologi. ",
    }
];
let tentang=document.getElementById("tentang");


for(let i= 0; i < about.length; i++){
    let aboutt= about[i];

    let image=document.createElement("img");
    image.src="img/foto emil.png";

    image.style.height="250px";

    let title=document.createElement("h1")
    title.textContent= aboutt.title;

    let description=document.createElement("p")
    description.textContent=aboutt.description;

    let div=document.createElement("div");

    tentang.appendChild(image)

    div.appendChild(title);
    div.appendChild(description);

    tentang.appendChild(div)
}
const closing=[
    {
        title:"Closing", 
        description:"Portofolio ini mencerminkan dedikasi saya dalam berkarya dan semangat saya dalam terus belajar dan mengembangkan diri. Setiap karya yang ditampilkan merupakan hasil dari proses latihan, eksplorasi, dan usaha yang saya lakukan secara konsisten. Terima kasih telah meluangkan waktu untuk melihat dan meninjau portofolio ini. Saya sangat terbuka untuk berdiskusi, berbagi ide, maupun menjalin kerja sama di masa depan.",

    }
]
let penutupan=document.getElementById("closing");


for(let s=0; s < closing.length; s++){
    let terakhir= closing[s];
    
    let card=document.createElement("div");

    let title=document.createElement("h1")
    title.textContent=terakhir.title;


    let deskripsi=document.createElement("p");
    deskripsi.textContent=terakhir.description;

    let image=document.createElement("img");
    image.src="img/foto emil.png"; + Date.now();

    image.style.height="250px"
    
    
    card.appendChild(title)
    card.appendChild(deskripsi)
    
    penutupan.appendChild(card)
    penutupan.appendChild(image)

}

const skill=[
    {
        title:"________",
        deskripsi:"Saya sudah belajar html, Dan alhamdulillah saya sudah tau apa kegunaan HTML itu.",
        image:"img/html4.jpg",
        
    },
    {
        title:"________",
        deskripsi:"Saya sudah belajar css, Dan saya sudah tau bagaimana membuat website lebih menarik.",
        image:"img/css.jpg"
        
    },
    {
        title:"________",
        deskripsi:"Saya sudah belajar javascript, Dan saya sudah tau bagaimana membuat website lebih hidup.",
        image:"img/js.jpg"
    }
]

let kelebihan=document.getElementById("kelebihan");


for(let y = 0 ; y < skill.length; y++){
    let skills=skill[y];

    let card=document.createElement("div");

    let image=document.createElement("img");
    image.src=skills.image;

    image.style.height="130px";
    image.style.width="120px";

    let title=document.createElement("p");
    title.textContent=skills.title;

    let deskripsi=document.createElement("p");
    deskripsi.textContent=skills.deskripsi;


    card.appendChild(image)
    card.appendChild(title)
    card.appendChild(deskripsi)

    kelebihan.appendChild(card)
}

const pembukaan=[
    {
        title:"Welcome to my portofolio",
        description:"Designed by Emil Fikar",
        paragraph:"_____________",
        tombol:"Ayo mulai!!!",
    }
]

let iftitah=document.getElementById("welcome")

for(let s = 0; s < pembukaan.length; s++){
    opening=pembukaan[s];

    let title=document.createElement("h1")
    title.textContent=opening.title;

    let description=document.createElement("h3")
    description.textContent=opening.description;

    let paragraph=document.createElement("h6")
    paragraph.textContent=opening.paragraph;

    let tombol=document.createElement("p")
    tombol.textContent=opening.tombol;

    iftitah.appendChild(title)
    iftitah.appendChild(description)
    iftitah.appendChild(paragraph)
    iftitah.appendChild(tombol)
}



const project=[
    {
        title:"Kalkulator Zakat",
        hiasan:"____",
        description:"Ini adalah projek untuk menghitung zakat tergantung dengan harta seseorang.",
        link:"https://github.com/emil170309hsi-art/kalkulator-zakat.git",
        img:"img/codingan1.jpeg",
    },
    {
        title:"Lampu Merah",
        hiasan:"____",
        description:"Projek ini menggambarkan tentang sistem lampu merah.",
        link:"https://github.com/emil170309hsi-art/lampu-merah.git",
        img:"img/codingan3.jpeg",
    },
    {
        title:"Kalkulator",
        hiasan:"____",
        description:"Ini adalah projek untuk menghitung angka seperti kalkulator biasa.",
        link:"https://github.com/emil170309hsi-art/kalkulator.git",
        img:"img/codingan2.jpeg"
    },
    {
        title:"My Channel",
        hiasan:"____",
        description:"Ini adalah Channel youtubeku.",
        link:"http://www.youtube.com/@MuhammadFikar-1703",
        img:"img/youtube2.png"
    },
    {
        title:"Portofolio",
        hiasan:"____",
        description:"Ini adalah portofolio pertama saya.",
        link:"https://muhammad1703.my.canva.site/portofolio",
        img:"img/canva1.jpeg"
    },
    {
        title:"Github account",
        hiasan:"____",
        description:"Ini adalah akun githubku jika mau melihat.",
        link:"https://github.com/emil170309hsi-art",
        img:"img/github.png"
    }

];

let projects=document.getElementById("projek-grid");

for(let e = 0; e < project.length; e++){
    projek=project[e];

    let card=document.createElement("div")
    card.className="projek-info";

    let grid=document.createElement("div")
    grid.className="project-card";

    let title=document.createElement("h3")
    title.textContent=projek.title;

    let hiasan=document.createElement("h6")
    hiasan.textContent=projek.hiasan;

    let deskripsi=document.createElement("p")
    deskripsi.textContent=projek.description;

    let link=document.createElement("a")
    link.href=projek.link;
    link.textContent="Lebih lanjut:";
    link.className="link"

    let image=document.createElement("img")
    image.src=projek.img;

    image.style.height="180px";
    image.style.width="285px";

    card.appendChild(title)
    card.appendChild(hiasan)
    card.appendChild(deskripsi)
    card.appendChild(link)

    grid.appendChild(image)
    grid.appendChild(card)

    projects.appendChild(grid)
    
}