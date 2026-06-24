let length = 10
let width = 6
let area

area = length * width
console.log(area)
function areaNumber(length, width, area) {
   length = 20
   width = 6
   area = length * width
   return area
}
let newtext = document.getElementById("text")
function changeText() {
   newtext.textContent = ("NewText")
}
function checkpassword() {
   const correctPass = "12345"
   let userpass = document.getElementById("pass").value
   if (userpass === correctPass)
      document.getElementById("results").innerHTML = "access granted"
   else
      document.getElementById("results").innerHTML = "access denied"
}
const purity = {
   "name": "purity",
   "age": "20",
   "gender": "female"

}
const student=[purity]
console.log(student)



