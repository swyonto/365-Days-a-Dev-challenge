

function debounce(fn ,delay){
    let timer ; 
    return (...args)=>{
        clearTimeout(timer)
        timer = setTimeout(()=>fn(...args),delay)
    }
}


function throttle(fn , limit){
    let lastCall = 0;
    return (...args)=>{
        let now = Date.now()
        if(now - lastCall >= limit){
            lastCall = now
            fn(...args)
        }
    }
}

function pipe(...fns){
    return function (value){
        return fns.reduce((acc, fn) => fn(acc), value)
    }
}
//  i am just showing you that i know about this format also 
// not a dublicate
const pipe2 = (...fns) => (value) => fns.reduce((a,b)=> b(a), value)


// i study about this and learn how this work and code byself
function memoize(fn){
    let cache = {}
    return function(...args){
        let a = JSON.stringify(args)
        if(a in cache){
            return cache[a];
        }else{
            let result = fn.apply(this, args);
            cache[a] = result ;
            return result
        }
    }
}



async function myFetch(url, retries = 3) {
    try {
        const res = await fetch(url)
        if(res.ok) return await res.json()
        if(retries > 0) return await myFetch(url, retries - 1)
        throw new Error(`Failed after all retries: ${res.status}`)
    } catch(err) {
        if(retries > 0) return await myFetch(url, retries - 1)
        throw new Error(`Network error after all retries: ${err.message}`)
    }
}


function deepClone(obj){
    if(obj ===null || typeof obj !=="object") return obj;
    if(Array.isArray(obj)) return obj.map((item)=>deepClone(item));

    let clone  = {};
    for(let key in obj){
        if(obj.hasOwnProperty(key)){
            clone[key] = deepClone(obj[key])
        }
    }
    return clone
}




// test cases
// pipe
const double = x => x * 2
const addTen = x => x + 10
console.assert(pipe(double, addTen)(5) === 20, "pipe failed")

// memoize
let count = 0
const tracked = memoize(x => { count++; return x * 2 })
tracked(5); tracked(5); tracked(5)
console.assert(count === 1, "memoize called more than once")

// deepClone
const orig = { a: 1, b: { c: 2 } }
const clone = deepClone(orig)
clone.b.c = 99
console.assert(orig.b.c === 2, "deepClone failed - mutated original")

// deepClone array
const arr = [1, [2, 3], { d: 4 }]
const arrClone = deepClone(arr)
arrClone[1][0] = 99
console.assert(arr[1][0] === 2, "deepClone array failed")

console.log("all tests passed")