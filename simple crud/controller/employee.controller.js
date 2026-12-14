

let employees=[]
let nxtnum=1;

const createEmployee=(req,res)=>{
    const{name,age}=req.body;

    const employee={
        id:nxtnum++,
        name,age
    }
    employees.push(employee);
    res.status(201).json(employees)
}

const updateEmployee=(req,res)=>{
    const id=Number(req.params.id);

    const employee=employees.find(e=>e.id===id);
    if(!employee){
        return res.status(404).json({
            message:"Employee Not found"
        })
    }

    const {name,age}=req.body;

    employee.name=name
    employee.age=age

    return res.status(201).json(employees)
}

const getEmployeeById=(req,res)=>{

    const id=Number(req.params.id
    )

    const employee=employees.find(e=>e.id===id)

    if(!employee){
        return res.status(404).json({
            message:"employee Not Found"
        })
    }
    else{
        return res.status(201).json(employee)
    }




}

module.exports = {
    createEmployee,
    updateEmployee,
    getEmployeeById
};