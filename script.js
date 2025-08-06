console.log(Working)
document.querySelector(".submit").addEventListener("click",(e)=>{
    e.preventDefault()
    console.log("click...")
    console.log(username.value, password.value)
    let password = localStorage.getItem("password")
})
