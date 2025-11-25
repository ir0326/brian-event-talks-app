document.addEventListener('DOMContentLoaded', () => {
    const scheduleContainer = document.getElementById('schedule');
    const searchInput = document.getElementById('searchInput');
    let talks = [];

    fetch('talks.json')
        .then(response => response.json())
        .then(data => {
            talks = data;
            renderSchedule(talks);
        });

    searchInput.addEventListener('input', () => {
        const searchTerm = searchInput.value.toLowerCase();
        const filteredTalks = talks.filter(talk => 
            talk.category.some(cat => cat.toLowerCase().includes(searchTerm))
        );
        renderSchedule(filteredTalks);
    });

    function renderSchedule(talksToRender) {
        scheduleContainer.innerHTML = '';
        let startTime = new Date();
        startTime.setHours(10, 0, 0, 0);

        talksToRender.forEach((talk, index) => {
            if (index === 3) {
                // Lunch break after the 3rd talk
                const lunchSlot = createTimeSlot('1:00 PM - 2:00 PM', 'Lunch Break');
                scheduleContainer.appendChild(lunchSlot);
                startTime.setHours(14, 0, 0, 0);
            }

            const endTime = new Date(startTime.getTime() + 60 * 60 * 1000);
            const timeString = `${formatTime(startTime)} - ${formatTime(endTime)}`;
            
            const talkSlot = createTimeSlot(timeString, talk.title, talk.speakers, talk.category, talk.description);
            scheduleContainer.appendChild(talkSlot);

            startTime = new Date(endTime.getTime() + 10 * 60 * 1000); // 10 minute break
        });
    }

    function createTimeSlot(time, title, speakers, categories, description) {
        const slot = document.createElement('div');
        slot.classList.add('timeslot');

        const timeEl = document.createElement('h2');
        timeEl.textContent = time;
        slot.appendChild(timeEl);

        const titleEl = document.createElement('h3');
        titleEl.textContent = title;
        slot.appendChild(titleEl);

        if (speakers) {
            const speakersEl = document.createElement('p');
            speakersEl.innerHTML = `<strong>Speakers:</strong> ${speakers.join(', ')}`;
            slot.appendChild(speakersEl);
        }

        if (categories) {
            const categoriesEl = document.createElement('div');
            categories.forEach(cat => {
                const categorySpan = document.createElement('span');
                categorySpan.classList.add('category');
                categorySpan.textContent = cat;
                categoriesEl.appendChild(categorySpan);
            });
            slot.appendChild(categoriesEl);
        }
        
        if (description) {
            const descriptionEl = document.createElement('p');
            descriptionEl.textContent = description;
            slot.appendChild(descriptionEl);
        }

        return slot;
    }

    function formatTime(date) {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
});
