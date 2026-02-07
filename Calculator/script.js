
// number=0;
// function plus(){
//    number++;
//    document.getElementById("num").innerHTML=number;
   
// }

// function Minus(){
//     number--;
//     document.getElementById("num").innerHTML=number;
// }

// number=0;

 let show = " ";

       
        function zero(){
            num=document.querySelector("#zero").innerHTML;
            console.log(num);
            show=show+num;
            console.log(show)
            document.querySelector("#show").innerHTML=show;
        }

         function one(){
            num=document.querySelector("#one").innerHTML;
            console.log(num);
            show=show+num;
            console.log(show)
            document.querySelector("#show").innerHTML=show;
        }

        function two(){
            num=document.querySelector("#two").innerHTML;
            console.log(num);
            show=show+num;
            console.log(show)
            document.querySelector("#show").innerHTML=show;
        }

         function three(){
            num=document.querySelector("#three").innerHTML;
            console.log(num);
            show=show+num;
            console.log(show)
            document.querySelector("#show").innerHTML=show;
        }

        function four(){
            num=document.querySelector("#four").innerHTML;
            console.log(num);
            show=show+num;
            console.log(show)
            document.querySelector("#show").innerHTML=show;
        }

        function five(){
            num=document.querySelector("#five").innerHTML;
            console.log(num);
            show=show+num;
            console.log(show)
            document.querySelector("#show").innerHTML=show;
        }

        function six(){
            num=document.querySelector("#six").innerHTML;
            console.log(num);
            show=show+num;
            console.log(show)
            document.querySelector("#show").innerHTML=show;
        }

        function seven(){
            num=document.querySelector("#seven").innerHTML;
            console.log(num);
            show=show+num;
            console.log(show)
            document.querySelector("#show").innerHTML=show;
        }

        function eight(){
            num=document.querySelector("#eight").innerHTML;
            console.log(num);
            show=show+num;
            console.log(show)
            document.querySelector("#show").innerHTML=show;
        }

        function nine(){
            num=document.querySelector("#nine").innerHTML;
            console.log(num);
            show=show+num;
            console.log(show)
            document.querySelector("#show").innerHTML=show;
        }

        function decimal(){
            num=document.querySelector("#decimal").innerHTML;
            show = show+""+num;
            document.querySelector("#show").innerHtML=show;
        }

        function plus(){

            let sign=document.getElementById("plus").innerText;
            console.log(sign);
            show=show+""+sign;
            console.log(show);
            document.getElementById("show").innerHTML= show;
        }

        function minus(){

            let sign=document.getElementById("minus").innerText;
            console.log(sign);
            show=show+""+sign;
            console.log(show);
            document.getElementById("show").innerHTML= show;
        }

        function multiply(){

           let sign=document.getElementById("multiply").innerText;
            console.log(sign);
            show=show+""+sign;
            console.log(show);
            document.getElementById("show").innerHTML= show;
        }

        function divide(){

            let  sign=document.getElementById("divide").innerText;
            console.log(sign);
            show=show+""+sign;
            console.log(show);
            document.getElementById("show").innerHTML= show;
        }

        function equal(){
            const result = eval(show);
            console.log(result);
            document.getElementById("show").innerHTML=result;
            show=''+result;
        }

        function clr(){
            show = "";
            document.getElementById("show").innerText = "0";
            console.log(show);
        }