import React from 'react';
import useClock from '../hooks/useClock';

export default function DigitalClock() {
	const { hours, minutes, seconds, meridian } = useClock();

	return (
		<div className='container d-flex justify-content-center align-items-center py-5'>
			<div className='neon-box w-100' style={{ maxWidth: '600px' }}>
				<div className='bg-dark text-center rounded-4 py-4'>
					<div className='d-flex justify-content-center align-items-center gap-4 flex-wrap'>
						<span className='display-3 fw-bold text-light'>{hours}</span>
						<span className='display-3 fw-bold text-light'>:</span>
						<span className='display-3 fw-bold text-light'>{minutes}</span>
						<span className='display-3 fw-bold text-light'>:</span>
						<span className='display-3 fw-bold text-light'>{seconds}</span>
						<span className='display-6 fw-semibold text-light'>{meridian}</span>
					</div>
				</div>
			</div>
		</div>
	);
}
