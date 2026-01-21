let obj1 = {
   name : "Sourav",
   age  : 23

};
let obj2 = {
  nam : "shekhar",
  weight  : 53
};
let mergeObjects = function(obj1,obj2){
  return {...obj1,...obj2}
}
console.log(mergeObjects(obj1,obj2));