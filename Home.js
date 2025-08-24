import { useEffect, useRef, useState } from "react";

const Home = () => {
  const x=useRef(null);
 const [sum,setSum]=useState(0)
  const [food,setFood]=useState(0)
  const [travel,setTravel]=useState(0)
  const [bills,setBills]=useState(0)
  const [other,setOther]=useState(0)

  
  
  const [ld,setLd]=useState([
   
  ]);

  function handle(){

   const value = x.current.children[1].value;
if (/^\d+$/.test(value)) {
      const newItem = {
      Name: x.current.children[0].value,
      
      Amount: x.current.children[1].value,
      Category: x.current.children[2].value,
      Date: new Date().toLocaleDateString(), 
      ed:'Edit',

      
    };
    setSum((prev)=>(prev+parseInt(value)));
    if(x.current.children[2].value=='Food'){
      setFood((prev)=>(prev+parseInt(value)));
    }
     else if(x.current.children[2].value=='Bills'){
      setBills((prev)=>(prev+parseInt(value)));
    }
    else if(x.current.children[2].value=='Travel'){
      setTravel((prev)=>(prev+parseInt(value)));
    }
    else{
      setOther((prev)=>(prev+parseInt(value)));
    }
   

    setLd([...ld, newItem]);
     x.current.children[0].value = '';
    x.current.children[1].value = '';
    x.current.children[1].placeholder = 'Amount in $';
    x.current.children[2].value = 'Food';
    x.current.children[1].style.color='grey'

    }
    else{
      x.current.children[0].value = '';
      x.current.children[1].value = ''
    x.current.children[1].placeholder = 'Enter Correct Amount';
    x.current.children[2].value = 'Food';
    x.current.children[1].style.color='red'
    }
    



  }

 


  function handleDelete(e){
    const index = parseInt(e.target.id); // Ensure it's a number
  const x = [...ld];
  const value = parseInt(x[index].Amount); // Make sure it's number


  setSum(prev => prev - value);
  if (x[index].Category === "Food") {
    setFood(prev => prev - value);
  } else if (x[index].Category === "Bills") {
    setBills(prev => prev - value);
  } else if (x[index].Category === "Travel") {
    setTravel(prev => prev - value);
  } else {
    setOther(prev => prev - value);
  }

  // Remove item from list
  x.splice(index, 1);
  setLd(x);
    
  }

  function handleEdit(e){
    const x=[...ld];
   
      
       console.log(x[e.target.id].ed)
       if(x[e.target.id].ed=='Edit'){
      x[e.target.id].ed='Update'
       }
       else{

        x[e.target.id].ed='Edit'
       }
      setLd(x);
  }
  
  function editedcontent(ind,e){
    const x=[...ld];
    
   if(e.target.id=='Name'){
    x[ind].Name=e.target.value;
   }
   else if(e.target.id=='Category'){
    
     
     x[ind].Category=e.target.value;
   }
   else{
     const value =parseInt(x[ind].Amount);

  setSum(prev => prev - value);
  if (x[ind].Category === "Food") {
    setFood(prev => prev - value);
  } else if (x[ind].Category === "Bills") {
    setBills(prev => prev - value);
  } else if (x[ind].Category === "Travel") {
    setTravel(prev => prev - value);
  } else {
    setOther(prev => prev - value);
  }

     x[ind].Amount=parseInt(e.target.value);
     const Am=parseInt(e.target.value) ;
     setSum(prev => prev + Am);
  if (x[ind].Category === "Food") {
    setFood(prev => prev + Am);
  } else if (x[ind].Category === "Bills") {
    setBills(prev =>prev + Am);
  } else if (x[ind].Category === "Travel") {
    setTravel(prev => prev + Am);
  } else {
    setOther(prev => prev + Am);
  }
     console.log(x[ind].Amount);

   }
    setLd(x);
  }

  
let gradient = "conic-gradient(white 0% 100%)";

if(sum>0){
  const x1 = (travel / sum) * 100;
  const x2 = (food / sum) * 100;
  const x3 = (bills / sum) * 100;
  const x4 = (other / sum) * 100;

  gradient = `conic-gradient(
    red 0% ${x1}%,
    blue ${x1}% ${x1 + x2}%,
    green ${x1 + x2}% ${x1 + x2 + x3}%,
    grey ${x1 + x2 + x3}% 100%
  )`;
}



  return (
    <div id="mainBox" className="">
      <div id="upperbox" className="flex justify-between px-15 p-4">
        <div id="addexp" className="border-1 border-gray-300 p-5 h-60 w-130">
          <h1 className="font-bold py-3">Add Expense</h1>
          <div id='Adddatabox' ref={x} className="flex flex-col gap-4" >
            <input
              className="border-1 border-gray-300 px-2 "
              type="text"
              placeholder="Expense Name"
            ></input>
            <input
              className="border-1 border-gray-300 px-2"
              type="text"
              placeholder="Amount in $"
            ></input>
            <select className="border-1 border-gray-300 px-2 text-gray-500">
              <option>Food</option>
              <option>Bills</option>
              <option>Travel</option>
              <option>Other</option>
            </select>

            <button
              className="border-1 px-3 text-center rounded-es-sm bg-cyan-900 text-white 
          cursor-pointer hover:bg-blue-800 ease-in-out duration-100"
            value="Adddatabox"
             onClick={(e)=>handle(e)}>
              Add
            </button>
          </div>
        </div>
        <div className="border-1 border-gray-300 p-5 h-60 w-130 " id="chart">
          <h1 className="font-bold py-3">Expense Summary</h1>
          <div className="flex justify-between">
            <div className="border-1 w-36 h-36 rounded-full  border-gray-300"  style={{ background: gradient }}  id="chart-pie"></div>
            <div>
              <ul className="list-none pl-0">
                <li className="flex items-center mb-2">
                  <span className="w-3 h-3 bg-blue-700 mr-2 inline-block"></span>
                  Food
                </li>
                <li className="flex items-center mb-2">
                  <span className="w-3 h-3 bg-green-700 mr-2 inline-block"></span>
                  Bills
                </li>
                <li className="flex items-center mb-2">
                  <span className="w-3 h-3 bg-red-700 mr-2 inline-block"></span>
                  Travel
                </li>
                <li className="flex items-center">
                  <span className="w-3 h-3 bg-gray-600 mr-2 inline-block"></span>
                  Other
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <div
        id="lowerbox-list"
        className="border-1 border-gray-300 p-5 h-87 w-11/12 mx-15"
      >
        <h1 className="font-bold text-3xl py-3">Expenses List</h1>
        <hr></hr>
        {ld.length==0 ? <h1 className="text-4xl font-extralight text-gray-500 text-center mt-6">"No Past Records"</h1> : 
        <div id="list" className="flex justify-center text-center">
          <div id="head-list" className="max-h-60 overflow-y-auto">
            <table
              className="border-separate border-spacing-x-25 border-spacing-y-4   text-gray-500  border-gray-400"
              id="myTable"
            > 
             
              <thead >
                <tr className="bg-gray-200 sticky top-0">
                  <th className="p-1">Name</th>
                  <th className="p-1">Amount </th>
                  <th className="p-1">Category</th>
                  <th className="p-1">Date</th>
                  <th className="p-1 bg-white"></th>
                  <th className="p-1  bg-white"></th>
                </tr>
              </thead>
            
            
              <tbody>
                {
                   ld.map((item,index)=>(
                    
                     
                       <tr key={index} >
                  <td className="flex-wrap">{item.ed=='Edit' ? (item.Name || '-') : <input id='Name' className="border-1 bg-red-100 p-1 "  type="text" value={item.Name} onChange={(e)=>editedcontent(index,e)}></input>}</td>
                  <td className="flex-wrap">{item.ed=='Edit' ? (item.Amount || '-' ): <input className="border-1 bg-red-100 p-1 " id='Amount' type="text" value={item.Amount} onChange={(e)=>editedcontent(index,e)}></input>} {item.ed=='Edit' ? <span>$</span> : null}</td>
                  <td>{item.ed=='Edit' ? (item.Category || '-') : <select  id='Category' className="border-1 border-gray-300 px-2 text-gray-500" onChange={(e)=>editedcontent(index,e)}>
              <option>Food</option>
              <option>Bills</option>
              <option>Travel</option>
              <option>Other</option>
            </select>}</td>
                  <td>{item.Date}</td>
                   <td id={index}  className="bg-green-500 px-2 py-1  box-border text-white cursor-pointer hover:bg-green-800 rounded-xl " onClick={(e)=>handleEdit(e)}>{item.ed}</td>
                    <td id={index} className="bg-red-500 px-2 py-1 text-white cursor-pointer hover:bg-red-800 rounded-2xl" onClick={(e)=>handleDelete(e)}>Delete</td>
                   
                </tr>
               
                  )
                    )
                  }
                

                
                
              </tbody>
            </table>
          </div>
        </div>
}
      </div>
    </div>
  );
};
export default Home;
