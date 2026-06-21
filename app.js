let colors = ["Red","green","blue"];
//make the names of arrays plural to indicate its an array

//print all the arrau components as one
console.log(colors)

//print an array components one by one
for (let index = 0; index < colors.length; index++) {
    console.log(index +' '+colors[index])
}

console.log("\n-------------\n")

let movies = []

//movies.sort();


//console.log(colors[colors.length-1])

//movies.push("XYZ")
//let lastMovie = movies.pop()


colors.forEach((movie, index) => {
    if (index ===2) console.log("this is index 2: "+ movie);
    else  console.log(movie)
})
colors.forEach((element) => {
    
});
// or like this: colors.forEach(function(){})


let colorsJoined = colors.join('-')
//console.log(colorsJoined)


console.log("\n-------------\n")


//"You Do" of the javascript arrays lesson...
let books = [];

books.push ( 'The Shining', 'Pride and Prejudice' )

console.log(books[1])
//spacer
console.log("\n")

books[1] = 'Dune'

for (let index = 0; index < books.length; index++) {
   console.log(books[index])
    
}