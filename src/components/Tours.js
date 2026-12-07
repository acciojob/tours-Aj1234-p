import Tour from './Tour'
import '../styles/App';
function Tours({tourList,handleRemoveTour}){
   return(
    <>
      {
         tourList.map((tour)=>(
            <Tour key={tour.id} tour={tour} handleRemoveTour={handleRemoveTour}/>
         ))
      }
    </>
   )
}
export default Tours;