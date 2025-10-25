const noOfSub = document.getElementById("sub");
const noOfSem = document.getElementById("sem");
const add_btn = document.getElementById("add_btn");
const clear_btn = document.getElementById("clear_btn");
const sem_add = document.getElementById("sem_add");
const sem_clear = document.getElementById("sem_clear");

function handleAdd(){
    if(noOfSub.value == ""){
        return ;
    }
    document.getElementById("gpa-div").innerHTML = "";
    for (let i=0;i < Number(noOfSub.value);i++){
        let newDiv = document.createElement("div");
        newDiv.innerHTML= `
        <input type="text" class="grade-point" placeholder="Grade point ${i+1}">
        <select class="grade">
            <option >---Select Grade---</option>
            <option >O</option>
            <option >A+</option>
            <option >A</option>
            <option >B+</option>
            <option >B</option>
            <option >C</option>
            <option >U</option>
        </select>
        `
        document.getElementById("gpa-div").appendChild(newDiv);
    }
    noOfSub.value = "";

}

function handleClear(){
    document.getElementById("gpa-div").innerHTML = "";
    document.getElementById('gresult').className = "";
    document.getElementById('gresult').textContent = "";
}

function semAdd() {
    if(noOfSem.value == ""){
        return ;
    }
    document.getElementById("cgpa-div").innerHTML = "";
    for (let i=0;i < Number(noOfSem.value);i++){
        let newDiv = document.createElement("div");
        newDiv.innerHTML= `
        <input type="text" placeholder="Semester ${i+1} Credits" class="credit">
        <input type="text" placeholder="GPA" class="gpa">
        
        `
        document.getElementById("cgpa-div").appendChild(newDiv);
    }
    noOfSem.value = "";

}

function semClear(){
    document.getElementById("cgpa-div").innerHTML = "";
    document.getElementById('cresult').className = "";
    document.getElementById('cresult').textContent = "";
}

let gradeValue = {
    'O' : 10,
    'A+': 9,
    'A' : 8,
    'B+': 7,
    'B' : 6,
    'C' : 5,
    'U' : 0
}

function gpa(){
    let numerator = 0;
    let denominator = 0;
    const inputs = document.querySelectorAll('#gpa-div .grade-point');
    const select = document.querySelectorAll('#gpa-div .grade');
    inputs.forEach((input,index) => {
        numerator += input.value.trim()*gradeValue[select[index].value];
        if(gradeValue[select[index].value] !== 0)
            denominator += Number(input.value.trim());
    })
    let res = (numerator/denominator).toFixed(2);
    if(res == "NaN"){
        alert("Enter Valid Inputs")
    }
    else{ document.getElementById('gresult').className = "result";
    document.getElementById('gresult').textContent = "GPA : " + res;};
    
}

function cgpa(){
     let numerator = 0;
    let denominator = 0;
    let flag = false;
    const credits = document.querySelectorAll("#cgpa-div .credit");
    const gpas = document.querySelectorAll("#cgpa-div .gpa");
    credits.forEach((elem,index) => {
        let c = Number(elem.value);
        let g = Number(gpas[index].value);
        if(c === 0 || g === 0 ){
            flag = true;
        }
        numerator += c * g;
        denominator += c ;
    })
    if(flag || denominator === 0){
        alert("Enter Valid Inputs")
    }
    else{
        let res = (numerator/denominator).toFixed(2);
        document.getElementById('cresult').className = "result";
        document.getElementById('cresult').textContent = "CGPA : " + res;
    }
}