                                        // Employee Management System



let employees = [
    {
        id : 101,
        name : "arun",
        dept : "IT",
        salary : 45000,
        exp : 2,
        skills : ["HTML","CSS","Javascript"],
        joiningDate : new Date("2003-09-20")
    },
     
    {
        id : 102,
        name : "bala",
        dept : "IT",
        salary : 30000,
        exp : 1,
        skills : ["excel","sql","Java"],
        joiningDate : new Date("2005-12-29")

    },
      {
        id : 103,
        name : "mukesh",
        dept : "HR",
        salary : 60000,
        exp : 3,
        skills : ["excel","sql","python"],
        joiningDate : new Date("2003-03-13")

    },
      {
        id : 104,
        name : "suresh",
        dept : "finance",
        salary : 35000,
        exp : 2,
        skills : ["excel","sql","powerpoint"],
        joiningDate : new Date("2004-05-19")

    },
      {
        id : 105,
        name : "nirav",
        dept : "IT",
        salary : 50000,
        exp : 2,
        skills : ["excel","mangoDB","datasturcture"],
                joiningDate : new Date("2001-11-28")

    },
      {
        id : 106,
        name : "shirag",
        dept : "HR",
        salary : 65000,
        exp : 4,
        skills : ["excel","sql","Java"],
                joiningDate : new Date("2001-09-14")

    },
      {
        id : 107,
        name : "vidyut",
        dept : "IT",
        salary : 37000,
        exp : 2,
        skills : ["excel","sql","Java"],
                joiningDate : new Date("2000-11-12")

    }
]


// forEach()


employees.forEach((c,i,t)=>{
    console.log(c);
    
})

//filter()


let filter = employees.filter((c,i,t)=>{
    return c.salary > 40000
})
console.log(filter);


// find()

let find = employees.find((c,i,t)=>{
    return c.id == 105
})
console.log(find);


// reduce()


let reduce = employees.reduce((acc,c,i,t)=>{
    return acc + c.salary
},0)
console.log(reduce);


// some()


let some = employees.some((c,i,t)=>{
    return c.salary === 100000
})
console.log(some);


// every ()


let every = employees.every((c,i,t)=>{
    return c.exp >= 1
})
console.log(every);


// sort()

let sort = employees.sort((a,b)=>{
    return b.salary-a.salary
})
console.log(sort);



                                                  // Array Manipulation


//push()



employees.push ( {
        id : 108,
        name : "madhav",
        dept : "IT",
        salary : 47000,
        exp : 1.5,
        skills : ["HTML","CSS","Javascript"]
    }    )    
    console.log(employees);
                                           

//Pop()


employees.pop()
console.log(employees);


// unshift()

employees.unshift(
    
        {
        id : 101.1,
        name : "aarav",
        dept : "IT",
        salary : 30000,
        exp : 1,
        skills : ["excel","sql","Java"]
    
    }
)
console.log(employees);


// shift()


employees.shift()
console.log(employees);



// Destructuring

for(let emp of employees)
{
    let{name , salary,dept} = emp 
    console.log(name);
console.log(salary);
console.log(dept);
}


for(let emp1 of employees)
{
    let{skills} = emp1
    console.log(skills);

}



// spread operator

let emp3 = [...employees,

    {id: 108,
  name: "pugazh",
  dept: "IT",
  salary: 40000,
  exp : 1,
  skills:["java","HTML","css","js"]
}
]
console.log(emp3);


// rest operator

function employee(name,...skills)
{
   
    let employee ={
        name : name,
        skills : skills
    }
   employees.push(employee)
   
}
employee("charan","java","sql","html")
console.log(employees);

// functions 


employees.push(
    {
        id: 109,
        name : "bargav",
        dept : "IT",
        salary : 47000,
        exp : 2,
        skills : ["java","python"]
       
    }
)
console.log(employees);

let deleteEmployees = employees.filter((c,i,t)=>{
    return c.salary >60000
    

})
console.log(deleteEmployees);

let searchemployees = employees.find((c,i,t)=>{
    return c.salary == 45000
})
console.log(searchemployees);



let calculate = employees.reduce((acc,c,i,t)=>{
    return acc+c.salary
},0)
console.log(calculate);



employees.forEach((c,i,t)=>{
 console.log(c);
 
})

   for(let emplo of employees)
   {
     if(emplo.salary >0 && emplo.salary <= 30000)
   {
    console.log(emplo.name + " - junior");
    
   }
    else if(emplo.salary > 30000 && emplo.salary <= 60000 )
   {
    console.log(emplo.name +" - mid-level");
    
   }
else if(emplo.salary >60000) {
    console.log(emplo.name + " senior");
    
}

    else 
    {
        console.log("invaild");
        
    }
}

   
// date
  
for(let emply of employees){
    let date = emply.joiningDate
    console.log("name :"+ emply.name);
    
console.log(date);

}
