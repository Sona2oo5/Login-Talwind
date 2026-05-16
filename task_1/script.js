let login = prompt("Logini daxil edin:");

(login !== "admin") && alert("Bele istifadeci yoxdur");

let password = (login === "admin") && prompt("Şifreni daxil edin");

console.log("Login admindir? ", login === "admin");
console.log("Şifre düzgündür?:", password === "12345");


password === "12345" && alert("Admin panele giris edildi");

login === "admin" && password !== "12345" && password !== false && alert("Sifre yanlisidr");