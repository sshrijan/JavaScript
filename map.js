const vegetables = [
    {
        id : 1,
        name: "carrot"
    },
    {
        id : 2,
        name: "brocolli"
    },
    {
        id : 3,
        name: "tulip"
    },
    {
        id : 4,
        name: "cauliflower"
    },
    {
        id : 5,
        name: "mushroom"
    },
    {
        id : 6,
        name: "buff"
    },
    {
        id : 7,
        name: "pork"
    },
]

const filterVeg = vegetables.filter((item, index)=>item.id > 3)

console.log(filterVeg);
console.log(vegetables);
