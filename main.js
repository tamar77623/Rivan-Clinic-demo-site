let home = document.getElementById('home');
let Ourservices = document.getElementById('Ourservices');
let doctors = document.getElementById('doctors');
let Bookanappointment = document.getElementById('Bookanappointment');
let callme = document.getElementById('callme')
let retur = document.getElementById('return')
let ads = document.getElementById('ads');
let aboutme = document.getElementById('aboutme');
let Services = document.getElementById('Services');
let doctor = document.getElementById('doctor');
let reservation2 = document.getElementById('reservation2');
let Workingdays = document.getElementById('Workingdays')
let none2 = document.getElementById('none2')
let reservation = document.getElementById('reservation')
function x(){
    aboutme.style.display = 'none';
    Services.style.display = 'none';
    ads.style.display = 'none';
    doctor.style.display = 'none';
    Workingdays.style.display = 'none';
    reservation2.style.display ='block';
    retur.style.display = 'block'
}
home.onclick = function(){
    aboutme.style.display = 'block';
    ads.style.display = 'block';
    Services.style.display = 'block';
    doctor.style.display = 'block';
    Workingdays.style.display = 'block';
    reservation2.style.display ='block';
    retur.style.display = 'none'
}
Ourservices.onclick = function(){
    aboutme.style.display = 'none';
    Services.style.display = 'block';
    ads.style.display = 'none';
    doctor.style.display = 'none';
    Workingdays.style.display = 'none';
    reservation2.style.display ='none';
    retur.style.display = 'block'
}
doctors.onclick = function(){
    aboutme.style.display = 'none';
    Services.style.display = 'none';
    ads.style.display = 'none';
    doctor.style.display = 'block';
    Workingdays.style.display = 'none';
    reservation2.style.display ='none';
    none2.style.display = 'none'
    retur.style.display = 'block'
}
Bookanappointment.onclick = function(){
    x();
}
callme.onclick =function(){
    aboutme.style.display = 'none';
    Services.style.display = 'none';
    ads.style.display = 'none';
    doctor.style.display = 'none';
    Workingdays.style.display = 'block';
    reservation2.style.display ='none';
    retur.style.display = 'block'
}
reservation.onclick = function(){
    window.open('https://web.whatsapp.com/send?autoload=1&app_absent=0&phone=9647833555193&text')
}
retur.onclick = function(){
    aboutme.style.display = 'block';
    Services.style.display = 'block';
    ads.style.display = 'block';
    doctor.style.display = 'block';
    Workingdays.style.display = 'block';
    reservation2.style.display ='block';
    retur.style.display = 'none'
}
function r(){
    setTimeout(() => {
        h5.innerText = '';
    }, 1500);
}
let inp1 = document.getElementById('inp1');
let inp2 = document.getElementById("inp2");
let select1 = document.getElementById('select1');
let btn = document.getElementById('btn');
let h5 = document.getElementById('h5');
btn.onclick = function(){
    if(inp1.value === ""){
        h5.innerText = 'يرجئ ادخال اسمك'
        r();
        return;
    }
    if(inp2.value === ""){
        h5.innerText ='يرجئ ادخال رقم هاتفك';
        r();
        return;
    }
    if(inp2.value.length != 11){
        h5.innerText = 'يرجئ ادخال رقم هاتف صحيح';
        r();
    }
    if(select1.value === ""){
        h5.innerText = "يرجئ اختيار الحالة المرضية التي تعاني منها";
        r();
        return;
    }
    inp1.value ='';
    inp2.value ='';
    select1.value ='';
    h5.innerText ='هنا سوف ترسل المعلومات الئ السيرفر الذي سوف ننشئ بحيث ترسل لكم تلقائيا اي حجز'
}
