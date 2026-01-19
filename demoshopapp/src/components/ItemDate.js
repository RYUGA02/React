import './ItemDate.css'

function ItemDate(props){
   const day = props.day;
   const month = props.month;
   const year = props.year;
   const founded = props.founded;
   return (
    <div className='mfg-date'>
        <div>{day}</div>
        <div>{month}</div>
        <div>{year}</div>
        <div>{founded}</div>
    </div>
   );

};

export default ItemDate;