let h = 0;
let m = 0;
let s = 0;
let sh = 0;
let sm = 0;
let ss = 0;
let eh = 0;
let em = 0;
let es = 0;
$("#startTime").html(`${sh+"0"} : ${sm+"0"} : ${ss+"0"} `);
$("#main").html(`${"0"+"0"} : ${"0"+"0"} : ${"0"+"0"} `);
$("#endTime").html(`${eh+"0"} : ${em+"0"} : ${es+"0"} `);

$("#st").on('click',function(){
    sh = prompt("Enter Starting Hour","");
    h = sh;
    sm = prompt("Enter Starting minutes","");
    m = sm;
    ss = prompt("Enter Starting seconds","");
    s = ss;
    $("#startTime").html(`${sh < 10 ? "0"+sh : sh} : ${sm < 10 ? "0"+sm : sm} : ${ss < 10 ? "0"+ss : ss}`);
    $("#main").html(`${h < 10 ? "0"+h : h} : ${m < 10 ? "0"+m : m} : ${s < 10 ? "0"+s : s}`);
})
$("#et").on('click',function(){
    eh = prompt("Enter Ending Hour","");
    em = prompt("Enter Ending minutes","");
    es = prompt("Enter Ending seconds","");
    $("#endTime").html(`${eh < 10 ? "0"+eh : eh} : ${em < 10 ? "0"+em : em} : ${es < 10 ? "0"+es : es}`);
    $("#start").removeAttr("disabled");
    $("#pause").removeAttr("disabled");
})

let rs=0;
let x;
function startTimer(){
    if(rs > 0){
        s = ss;
        m = sm;
        h = sh;
    }
    x = setInterval(function(){
        if(s == es && m == em && h == eh){
            clearInterval(x);
            $("#start").attr("disabled","");
            $("#pause").attr("disabled","");
        }
        else{
            if(m==0 && h==0){
                s--;
                $("#main").html(`${h < 10 ? '0'+h : h} : ${m < 10 ? '0'+m : m} : ${s < 10 ? '0'+s : s}`);
            }
            else{
                if(s==0){
                    m--;
                    s = 59;
                }
                if(m==0){
                    h--;
                    m = 59;
                }
                s--;    
                 $("#main").html(`${h < 10 ? '0'+h : h} : ${m < 10 ? '0'+m : m} : ${s < 10 ? '0'+s : s}`)
            }
        }
        rs=0;
    },1000)
}
// if(h == null && m == null && s == null){
//     alert("You havnt given input");
// }

    $("#start").on('click', function () {
        startTimer();
        $("#start").attr("disabled","");
        $("#pause").removeAttr("disabled");
    })
    $("#pause").on('click', function () {
        clearInterval(x);
        $("#pause").attr("disabled","");
        $("#start").removeAttr("disabled");
    })
    $("#reset").on('click',function(){
        rs++;
        $("#main").html(`${sh<10 ? "0"+sh : sh} : ${sm<10 ? "0"+sm : sm} : ${ss<10 ? "0"+ss : ss} `);
        clearInterval(x);
        $("#start").removeAttr("disabled");
        $("#pause").removeAttr("disabled");
    })



