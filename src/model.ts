export type Stay = {id:number; title:string; area:string; price:number; guests:number; rating:number; features:string[]; x:number;y:number};
export const stays:Stay[] = [
{id:1,title:'Kyoto Machiya Heritage Villa',area:'Higashiyama',price:218,guests:4,rating:9.6,features:['Garden view','Hinoki bath','Free Wi-Fi'],x:43,y:43},
{id:2,title:'Gion Riverside Kamo Sanctuary',area:'Gion',price:275,guests:2,rating:9.4,features:['River view','Breakfast','Free Wi-Fi'],x:53,y:25},
{id:3,title:'Sannenzaka Pagoda View Loft',area:'Higashiyama',price:125,guests:2,rating:9.1,features:['Kitchenette','Washer','Free Wi-Fi'],x:78,y:48},
{id:4,title:'Kodaiji Tea Garden Residence',area:'Higashiyama',price:242,guests:4,rating:9.7,features:['Garden view','Tea room','Free Wi-Fi'],x:82,y:27}];
export type Search={destination:string;checkIn:string;checkOut:string;guests:number;maxPrice:number};
export type Booking={id:string;stayId:number;checkIn:string;checkOut:string;guests:number;total:number;status:'Confirmed'|'Cancelled'};
export function dateAfter(days:number){const d=new Date();d.setDate(d.getDate()+days);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}
export function nights(a:string,b:string){return (Date.parse(b)-Date.parse(a))/86400000;}
export function validSearch(s:Search){return !!s.destination.trim() && s.checkIn>=dateAfter(0) && nights(s.checkIn,s.checkOut)>0 && Number.isInteger(s.guests)&&s.guests>0;}
export function filterStays(s:Search, bookings:Booking[]=[]){const q=s.destination.trim().toLowerCase();return stays.filter(p=>`Kyoto Japan ${p.area} ${p.title}`.toLowerCase().includes(q)&&p.guests>=s.guests&&p.price<=s.maxPrice&&!bookings.some(b=>b.stayId===p.id&&b.status==='Confirmed'&&b.checkIn<s.checkOut&&b.checkOut>s.checkIn));}
export const money=(n:number)=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
