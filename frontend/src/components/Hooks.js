import React ,{ useState, useEffect,useContext,createContext , useRef, useMemo} from "react"



const ThemeContext = createContext("light");

function ThemedButton() {
  const theme = useContext(ThemeContext);
  return <button>{theme === "light" ? "🌞 Light" : "🌙 Dark"}</button>;
}


function Hooks() {
  const v=2;
  const ref=useRef();
  function input(){
    ref.current.focus();
  }

  const [val,setVal]=useState(0);
  const [sec,setSec]=useState(0);
  

  useEffect(()=>{
    const interval=setInterval(()=>{
      setSec(prev=>prev+1);
    },1000);
    return () => clearInterval(interval);
  },[])
   
  function Expensive({num}){
    const result=useMemo(()=>{
      console.log("calculating...");
      return num*2;
      
    },[num]);
    return  <p> Calculating Result: {result}</p>
  }



  return (
    <div>
      <h1>
        Hooks Type and Defination:
      </h1>
      <ul>
        <li>
          <h3>useState:</h3>
           <p>Count: {val}</p>
           <button onClick={()=>setVal(val+1)}>Increament +1</button>
           <button onClick={()=>setVal(val-1)}>Decreament -1</button>
        </li>
        <li><h3>useEffect:</h3>
        <p>Second Elapsed:{sec}</p>
        </li>
        <li>
          <h3>useContext:</h3>
          
             <ThemeContext.Provider value="light">
              <ThemedButton/>
             </ThemeContext.Provider>
        </li>
        <li>
          <h3>useRef:</h3>
              <input ref={ref} placeholder="Type here..."/>
              <button onClick={input} >Focus Input</button>
        </li>
         <li>
          <h3>useMemo:</h3>
             <Expensive num={v}/>
        </li>
      </ul>
    </div>
  )
}

export default Hooks
