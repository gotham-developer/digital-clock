import { useEffect, useState } from 'react';

function format(date) {
	let h = date.getHours();
	const m = date.getMinutes();
	const s = date.getSeconds();

	let meridian = 'AM';
	if (h >= 12) meridian = 'PM';
	if (h === 0) h = 12;
	else if (h > 12) h -= 12;

	const pad = (x) => (x < 10 ? '0' + x : x);

	return {
		hours: pad(h),
		minutes: pad(m),
		seconds: pad(s),
		meridian,
	};
}

export default function useClock() {
	const [time, setTime] = useState(() => format(new Date()));

	useEffect(() => {
		const id = setInterval(() => setTime(format(new Date())), 1000);
		return () => clearInterval(id);
	}, []);

	return time;
}
