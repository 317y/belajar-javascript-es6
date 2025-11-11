const peserta = [
    { firstname: "Edy", lastname: "Fullstack" },
    { firstname: "hanny", lastname: "Fullstack" },
    { firstname: "didi", lastname: "Fullstack" },
    { firstname: "gif", lastname: "Fullstack" },
    { firstname: "erwan", lastname: "Fullstack" },
    { firstname: "yoga", lastname: "Fullstack" },
]

const fullname =[];
for (const p of peserta) {
    fullname.push(`${p.firstname} ${p.lastname}`)
}
console.log({fullname});
