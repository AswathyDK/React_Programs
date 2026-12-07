function Empfilter(){
    const Employees=[
        {id:1,name:"Anu",role:"Decveloper",experience:1},
        {id:2,name:"Arun",role:"Tester",experience:2},
        {id:3,name:"John",role:"Decveloper",experience:1},
        {id:4,name:"Arjun",role:"UI/UX Decveloper",experience:2},
        {id:5,name:"Aswathy",role:"Decveloper",experience:3},
    ]
    return(
        <div>
            <h1> Employees </h1>
            {Employees.map((emp)=>
            <h2 key={emp.id}>
                {emp.name}
                {emp.role}
                {emp.experience}
            </h2>)}
            <div>
                <h1>experienceed Employes </h1>
                {Employees.filter((emp)=>emp.experience > 1)
                .map((emp)=><h1 key={emp.id}>{emp.name}
                {emp.role}
                {emp.experience}</h1>)}
            </div>

        </div>
    )
}
export default Empfilter;