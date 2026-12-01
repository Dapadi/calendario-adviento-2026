import { adventDays } from '@/data/advent-2026';
import {getUnlockState,serverNow} from '@/lib/dates';
import {SiteHeader} from '@/components/layout/SiteHeader';
import {SiteFooter} from '@/components/layout/SiteFooter';
import {ServiceWorker} from '@/components/layout/ServiceWorker';
import {Calendar} from '@/components/calendar/Calendar';
export const dynamic='force-dynamic';
export default function CalendarPage(){const initial=getUnlockState(serverNow());const titles=Object.fromEntries(adventDays.filter(day=>day.date<=initial.date).map(day=>[day.date,day.title]));return <><ServiceWorker/><SiteHeader/><main><Calendar initial={initial} titles={titles}/></main><SiteFooter/></>}
