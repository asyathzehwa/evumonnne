import React from 'react';
function schedule() {
    return (
        <section>
            <h2>Schedule Section</h2>
            {/* Schedule details content */}

            <p>Details about the event schedule will be displayed here.</p>
            <ul>
                <li>09:00 AM - Registration</li>
                <li>10:00 AM - Opening Keynote</li>
                <li>11:00 AM - Session 1: The Future of Tech</li>
                <li>12:00 PM - Lunch Break</li>

                <li>01:00 PM - Session 2: Innovation in AI</li>
                <li>02:00 PM - Coffee Break</li>
                <li>02:30 PM - Session 3: Cybersecurity Trends</li>
                <li>03:30 PM - Panel Discussion</li>
                <li>04:30 PM - Closing Remarks</li>
            </ul>
        </section>
    )
}

export default schedule;