import {getUnlockState,serverNow} from '@/lib/dates';
import {SiteHeader} from '@/components/layout/SiteHeader';
import {SiteFooter} from '@/components/layout/SiteFooter';
import {ServiceWorker} from '@/components/layout/ServiceWorker';
import {Calendar} from '@/components/calendar/Calendar';
export const dynamic='force-dynamic';
export default function CalendarPage(){return <><ServiceWorker/><SiteHeader/><main><Calendar initial={getUnlockState(serverNow())}/></main><SiteFooter/></>}
