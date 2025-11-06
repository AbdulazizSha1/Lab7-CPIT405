const ACCESS_KEY = "1nWT99GyqlebRnR5KbTXpTTtc9PVh9pVVeeFgxKc8ro"; 
const API_URL = "https://api.unsplash.com/search/photos";
const gallery = document.getElementById('image-gallery');
const searchInput = document.getElementById('search-input');

function displayPhotos(photos) {
    gallery.innerHTML = ''; 

    if (photos.length === 0) {
        gallery.innerHTML = '<div style="padding: 20px; color: #888;">No images found.</div>';
        return;
    }

    photos.forEach(photo => {
        const imgDiv = document.createElement('div');
        imgDiv.className = 'image-item'; 
        
        const img = document.createElement('img');
        img.src = photo.urls.regular; 
        img.alt = photo.alt_description || 'Unsplash Photo';

        imgDiv.appendChild(img);
        gallery.appendChild(imgDiv);
    });
}

function handleResponseData(data) {
    if (data && data.results) {
        displayPhotos(data.results);
    } else {
        console.error("Unexpected API response structure:", data);
        gallery.innerHTML = '<div style="padding: 20px; color: red;">Error processing API data.</div>';
    }
}

// =================================================================================


function searchUsingXHR() {
    const query = searchInput.value;
    const url = `${API_URL}?query=${query}&client_id=${ACCESS_KEY}`;

    gallery.innerHTML = '<div style="padding: 20px;">Searching using XHR...</div>';

    const xhr = new XMLHttpRequest();
    xhr.open('GET', url, true);
    
    xhr.onload = function() {
        if (xhr.status === 200) {
            try {
                const data = JSON.parse(xhr.responseText);
                handleResponseData(data);
            } catch (e) {
                console.error("JSON Parse Error:", e);
                gallery.innerHTML = '<div style="padding: 20px; color: red;">Error parsing server response.</div>';
            }
        } else {
            gallery.innerHTML = `<div style="padding: 20px; color: red;">Error: ${xhr.status} ${xhr.statusText}</div>`;
        }
    };

    xhr.onerror = function() {
        gallery.innerHTML = '<div style="padding: 20px; color: red;">Network error occurred during XHR request.</div>';
    };

    xhr.send();
}

// =================================================================================

function searchUsingFetchPromises() {
    const query = searchInput.value;
    const url = `${API_URL}?query=${query}&client_id=${ACCESS_KEY}`;

    gallery.innerHTML = '<div style="padding: 20px;">Searching using Fetch (Promises)...</div>';

    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            handleResponseData(data);
        })
        .catch(error => {
            console.error('Fetch Error:', error);
            gallery.innerHTML = `<div style="padding: 20px; color: red;">Fetch Error: ${error.message}</div>`;
        });
}


// =================================================================================


async function searchUsingFetchAsyncAwait() {
    const query = searchInput.value;
    const url = `${API_URL}?query=${query}&client_id=${ACCESS_KEY}`;

    gallery.innerHTML = '<div style="padding: 20px;">Searching using Fetch (Async/Await)...</div>';

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        handleResponseData(data);

    } catch (error) {
        console.error('Async/Await Fetch Error:', error);
        gallery.innerHTML = `<div style="padding: 20px; color: red;">Async/Await Fetch Error: ${error.message}</div>`;
    }
}