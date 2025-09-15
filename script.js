





function totalnum(){
    // total marks
    let totalenglish= Number(document.getElementById("engttl").value);

    let totalcomputer=Number(document.getElementById("cmptttl").value);

    let totalphysics=Number(document.getElementById("phyttl").value);

    let  totalchemistry=Number(document.getElementById("chemttl").value);

    let  totalurdu=Number(document.getElementById("urdttl").value);

    let totalmarks=totalenglish+totalcomputer+totalphysics+totalchemistry+totalurdu

    // obtained marks
    let obtainedenglish=Number(document.getElementById("engobt").value);

    let obtainedcomputer=Number(document.getElementById("cmptobt").value);

    let obtainedphysics=Number(document.getElementById("phyobt").value);

    let obtainedchemistry=Number(document.getElementById("chemobt").value);

    let obtainedurdu=Number(document.getElementById("urdobt").value);

    let obtainedmarks=obtainedenglish+obtainedcomputer+obtainedphysics+obtainedchemistry+obtainedurdu

    let percentage=(obtainedmarks/totalmarks)*100;

    

    if(percentage>=80){
        Grade="A+"

    }else if(percentage>=70){
        Grade="A"
    }else if(percentage>=60){
        Grade="B"
    }else if(percentage>=50){
        Grade="C"
    }else if(percentage>=40){
        Grade="D"
    }else if(percentage>=30){
        Grade="E"
    }else{
        Grade="F"
    }

    

   alert("Total marks of exam:" + totalmarks + "\n" + "Obtained marks:" + obtainedmarks + "\n" +"Percentage:" + percentage + "%" + "\n"+ "Grade:" + Grade)

}