const STORAGE_KEY='adviento-opened-days';
export function getOpenedDays(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]')}catch{return[]}}
export function markDayAsOpened(index){const opened=getOpenedDays();if(!opened.includes(index))localStorage.setItem(STORAGE_KEY,JSON.stringify([...opened,index]));return getOpenedDays()}
