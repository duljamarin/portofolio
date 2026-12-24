import React, { useSyncExternalStore } from 'react';
import { freelance } from '../data/freelance';
import { PERSON } from '../seo/site';

const HOUR = 3_600_000;

const subscribe = (onChange: () => void) => {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
};
/** Whole minutes, so the page re-renders once a minute. null in the prerendered HTML. */
const useMinute = () => useSyncExternalStore(subscribe, () => Math.floor(Date.now() / 60_000) * 60_000, () => null);

const timeIn = (zone: string, now: number | null) =>
  now === null ? '--:--' : new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: zone }).format(now);

/** Hours between two zones right now, summer time included. */
function hoursApart(zone: string, home: string, now: number): number {
  const wall = (timeZone: string) => new Date(new Date(now).toLocaleString('en-US', { timeZone })).getTime();
  return Math.round((wall(zone) - wall(home)) / HOUR);
}

const offsetText = (hours: number) =>
  hours === 0 ? 'Same time as me' : `${Math.abs(hours)} hour${Math.abs(hours) === 1 ? '' : 's'} ${hours < 0 ? 'behind' : 'ahead of'} me`;

/** The time where I work, next to the cities clients are in. */
export const LiveClock: React.FC = () => {
  const now = useMinute();
  const { clock } = freelance;
  return (
    <div className="clock">
      <p>{clock.label(PERSON)}</p>
      <p className="clock-home">{timeIn(clock.homeZone, now)}</p>
      <ul>
        {clock.cities.map(({ city, zone }) => (
          <li key={city}>
            <span>
              <strong>{city}</strong>
              <br />
              {now === null ? '\u00a0' : offsetText(hoursApart(zone, clock.homeZone, now))}
            </span>
            <span className="clock-time">{timeIn(zone, now)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
