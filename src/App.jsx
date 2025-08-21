import axios from 'axios'
import React, { useEffect, useState } from 'react'

const App = () => {
  const [alldata , setAlldata] = useState([])

  useEffect(() => {
  
    async function product(){

      let pdata = await axios.get("https://dummyjson.com/products")
      setAlldata(pdata.data.products);
      


    }
    product()

  }, [])


  return (
    <>
          <div>
            {
              alldata.map(item=>(
                <>
                  <h1>{item.title}</h1>
                <h3>{item.price}</h3>
                <img src={item.thumbnail}></img>
                </>
              ))
            }
          </div>
    </>
  )
}

export default App
