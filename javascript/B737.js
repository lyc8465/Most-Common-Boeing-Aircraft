let Images_Src = [
    "../assets/B737_2_1x.jpg",
    "../assets/B737_3_1x.jpg",
    "../assets/B737_4_1x.jpg"
];

let Images_Srcset = [
    "../assets/B737_2_1x.jpg 1x, ../assets/B737_2_2x.jpg 2x",
    "../assets/B737_3_1x.jpg 1x, ../assets/B737_3_2x.jpg 2x",
    "../assets/B737_4_1x.jpg 1x, ../assets/B737_4_2x.jpg 2x",
];

let Images_Alt = [
    "Southwest B737",
    "Delta B737",
    "United B737",
];

let i=0;
let Images = document.getElementById("Images");

let Image = '<img src="' + Images_Src[i] + '" srcset="' + Images_Srcset[i] + '" alt="' + Images_Alt[i] + '" width=1600 height=900>';

Images.innerHTML = Image;

function nextImage(){
    i++;
    if (i>=Images_Src.length){
        i=0;
    }
    let Image = '<img src="' + Images_Src[i] + '" srcset="' + Images_Srcset[i] + '" alt="' + Images_Alt[i] + '" width=1600 height=900>';
    Images.innerHTML = Image;
}

function previousImage(){
    i=i-1;
    if (i < 0){
        i = Images_Src.length - 1;
    }
    let Image = '<img src="' + Images_Src[i] + '" srcset="' + Images_Srcset[i] + '" alt="' + Images_Alt[i] + '" width=1600 height=900>';
    Images.innerHTML = Image;
}

document.getElementById("next").addEventListener("click", nextImage);
document.getElementById("previous").addEventListener("click", previousImage);