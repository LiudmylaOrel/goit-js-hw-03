function slugify(title) {
    const src = title.toLowerCase()
    const arr = src.split(' ') 
    const slug = arr.join('-')

    return slug
}


console.log(slugify("Arrays for beginners"));
console.log(slugify("English for developer")); 
console.log(slugify("Ten secrets of JavaScript"));
console.log(slugify("How to become a JUNIOR developer in TWO WEEKS"));
