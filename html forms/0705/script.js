function result() {
    console.log("Hello");
    var first= parseInt(document.getElementById("paper1").value);
    var second= parseInt(document.getElementById("paper2").value) ; 
    var third = parseInt( document.getElementById("paper3").value);
    var fourth =parseInt(document.getElementById("paper4").value);
  
    var total = first + second + third + fourth;

    var percentage = parseInt(total/4*100);

    if(percentage>=60){
        var division = "1st";
    }
    else if(percentage >=50 && percentage<=60){
        division = "2nd";
    }
    else if(percentage>=35 && percentage<=50){
        division = "3rd";
    }
    else{
        division = "fail";
    }
    document.getElementById("total").innerHTML="Total " +total;
    document.getElementById("percentage").innerHTML="Percentage " +percentage;
    document.getElementById("division").innerHTML="Division " +division;
    
}



