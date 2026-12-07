function Empmap(){
    const Employe=[
        {id:1,name:"Aswathy",role:"developer"},
        {id:2,name:"Anu",role:"tester"}
    ]
    return(
        <div>
            {Employe.map((emp)=><h1 key={emp.id}>{emp.name}{emp.role}</h1>)}
        </div>
    )


}
export default Empmap;