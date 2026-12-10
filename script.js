console.log("JavaScript is linked and ready to go!");
function stopSound() {
  document.getElementById("nsxStart").pause();
  document.getElementById("rx7Start").pause();
  document.getElementById("gtrStart").pause();
  document.getElementById("az1Start").pause();
  document.getElementById("ae86Start").pause();
  document.getElementById("22bStart").pause();
}
function engineNSX() {
  document.getElementById("nsxStart").play();
}
function engineRX7() {
  document.getElementById("rx7Start").play();
}
function engineGTR() {
  document.getElementById("gtrStart").play();
}
function engineAZ1() {
  document.getElementById("az1Start").play();
}
function engineAE86() {
  document.getElementById("ae86Start").play();
}
function engine22B() {
  document.getElementById("22bStart").play();
}
function changeNSX() {
  stopSound();
  document.getElementById("carImage").src = "images/nsxr.png";
  document.getElementById("engine").src = "images/nsxEnginecut.png";
  document.getElementById("rare").innerHTML = "1 of 22,000 ever made";
  document.getElementById("carInfo").src = "images/nsxText.png";
  document.getElementById("engine").setAttribute("onclick", "engineNSX()");
}
function changeRX7() {
  stopSound();
  document.getElementById("carImage").src = "images/rx-7.png";
  document.getElementById("engine").src = "images/rx-7Enginecut.png";
  document.getElementById("rare").innerHTML = "1 of 1,500 in the world";
  document.getElementById("carInfo").src = "images/rx-7Text.png";
  document.getElementById("engine").setAttribute("onclick", "engineRX7()");
}
function changeGTR() {
  stopSound();
  document.getElementById("carImage").src = "images/gtr.png";
  document.getElementById("engine").src = "images/gt-rEginecut.png";
  document.getElementById("rare").innerHTML = "1 of 44 ever made";
  document.getElementById("carInfo").src = "images/gtrText.png";
  document.getElementById("engine").setAttribute("onclick", "engineGTR()");
}
function changeAZ1() {
  stopSound();
  document.getElementById("carImage").src = "images/az1.png";
  document.getElementById("engine").src = "images/az-1Enginecut.png";
  document.getElementById("rare").innerHTML = "1 of 4,392 in the world";
  document.getElementById("carInfo").src = "images/az1Text.png";
  document.getElementById("engine").setAttribute("onclick", "engineAZ1()");
}
function changeAE86() {
  stopSound();
  document.getElementById("carImage").src = "images/towTruck.png";
  document.getElementById("engine").src = "images/towTruckEnginecut.png";
  document.getElementById("rare").innerHTML = "1 of 1 duo";
  document.getElementById("carInfo").src = "images/towTruckText.png";
  document.getElementById("engine").setAttribute("onclick", "engineAE86()");
}
function change22B() {
  stopSound();
  document.getElementById("carImage").src = "images/22b.png";
  document.getElementById("engine").src = "images/22bEnginecut.png";
  document.getElementById("rare").innerHTML = "1 of 424 in the world";
  document.getElementById("carInfo").src = "images/22bText.png";
  document.getElementById("engine").setAttribute("onclick", "engine22B()");
}
function carPick() {
  ranCar = Math.floor(Math.random() * 6) + 1;
  console.log(ranCar);

  if (ranCar == 1) {
    console.log("nsx");
    changeNSX();
  } else if (ranCar == 2) {
    console.log("rx-7");
    changeRX7();
  } else if (ranCar == 3) {
    console.log("gtr");
    changeGTR();
  } else if (ranCar == 4) {
    console.log("az-1");
    changeAZ1();
  } else if (ranCar == 5) {
    console.log("ae86");
    changeAE86();
  } else if (ranCar == 6) {
    console.log("22b");
    change22B();
  }
}
