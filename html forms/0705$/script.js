var budget=0;
var expenses=0;

function submit(){
    budget=parseInt(document.getElementById("budget").value);
    showBudget();
    
}

function submit1(){
    var item=document.getElementById("item").value;
    var price = parseInt(document.getElementById("price").value);

    if(item && price){
        expenses += price;
        
        var list = document.getElementById("expense");
        var spent = document.

        showBudget();
    }
}

function submit1(){
    document.getElementById("item").innerHTML = " " +item;
    document.getElementById("price").innerHTML = " " +price;
}

function showBudget(){
    
    document.getElementById("budget").innerHTML = budget;
    document.getElementById("item").innerHTML = expenses; 
    document.getElementById("price").innerHTML = budget - expenses;
    
}

function clear() {
    budget=0;
    document.getElementById("budget").value = "";
    showBudget();
}

function clear1() {
    expenses = 0;
    document.getElementById("expense").innerHTML = "";
    document.getElementById("item").value = "";
    document.getElementById("price").value = "";
    showBudget();
}