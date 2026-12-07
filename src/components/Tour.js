import { useState } from "react";
import '../styles/App';
const LIMIT = 200;
function Tour({tour,handleRemoveTour}){
    const [expand,setExpand] = useState(false);
    const isLong = tour.info.length>LIMIT;
    const text = 
       expand || !isLong 
       ? tour.info
       : tour.info.slice(0,LIMIT).trimEnd()+'...'
    return(
      <>
       <div className="single-tour">
           <img src={tour.image} alt="trip_image" className='trip-img'/>
           <div className="tour-information">
               <div className='price-name'>
                  <p>Place: {tour.name}</p>
                  <p className="tour-price">Price: {tour.price}</p>
                  <button onClick={handleRemoveTour} id={tour.id} className='delete-btn'>Remove</button>
               </div>
                <div>
                   { isLong && 
                     <button className="delete-btn" onClick={()=>{setExpand((prev)=> !prev)}}>
                       {
                        !expand ? "Show More" : "See Less" 
                       }
                     </button>
                   }
                </div>
                <p className="tour-info">
                  {text}
              </p>
           </div>
       </div>
      </>
    )
}
export default Tour;