
import './App.css';
import Item from './components/Item'
import ItemDate from './components/ItemDate'

function App() {
  const itemTwoName = "Birla Washing Powder";
  const itemTwoDay = 27;
  const itemTwoMonth = 'Febuary';
  const itemTwoYear = 2001;

  const response = [
    {
      itemName : 'KOOKABURRA GHOST PRO 4.0 ENGLISH WILLOW CRICKET BAT',
      itemMonth : 'June',
      itemYear: 1890,
      itemFoundedBy: 'Alfred Grace Thompson in Australia 🇦🇺'
    },
    {
      itemName : 'Worlds Finest English Willow Cricket Bat (SG premium model)',
      itemMonth : 'September',
      itemYear: 1931,
      itemFoundedBy: 'K.N. & D.N. Anand'
    },
    {
      itemName : 'MRF (Madras Rubber Factory)',
      itemMonth : 'October',
      itemYear: 1946,
      itemFoundedBy: 'K. M. Mammen Mappillai'
    }
  ];
  return (
    <div>
          <Item name='Nirma'></Item>
          <ItemDate day='18' month='may' year='1981'></ItemDate>

           <Item name='Surf Excel'></Item>
          <ItemDate day='11' month='August' year='2001'></ItemDate>

          <Item name={itemTwoName}></Item>
          <ItemDate day={itemTwoDay} month={itemTwoMonth} year={itemTwoYear}></ItemDate>

           <Item name='555'></Item>
          <ItemDate day='29' month='November' year='1996'></ItemDate>


          <Item name={response[0].itemName}></Item>
          <ItemDate day={response[0].itemDay} month={response[0].itemMonth} year={response[0].itemYear} founded={response[0].itemFoundedBy}></ItemDate>

          
      
          <Item name={response[1].itemName}></Item>
          <ItemDate day={response[2].itemDay} month={response[2].itemMonth} year={response[2].itemYear} founded={response[2].itemFoundedBy}></ItemDate>
          
      
          <Item name={response[2].itemName}></Item>
          <ItemDate day={response[2].itemDay} month={response[2].itemMonth} year={response[2].itemYear} founded={response[2].itemFoundedBy}></ItemDate>

          <div className="App">This is my first react app after a long while.</div>
    </div>
  );
}

export default App;
