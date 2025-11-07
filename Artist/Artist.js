// Wait for the HTML document to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {
    
    // Select the container where we will insert the seller cards
    const sellerListContainer = document.getElementById('seller-list');

    // Use the fetch API to get the data from your JSON file
    fetch('sellers.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(sellers => {
            // Loop through each seller in the array
            sellers.forEach(seller => {
                const card = document.createElement('div');
                card.classList.add('seller-card');

                const cardContent = `
                    <img src="${seller.profileImage}" alt="${seller.name} Profile">
                    <h3>${seller.name}</h3>
                    <p>${seller.specialty}</p>
                    <a href="${seller.profileUrl}" class="profile-btn" target="_blank">View Profile</a>
                `;

                card.innerHTML = cardContent;
                sellerListContainer.appendChild(card);
            });
        })
        .catch(error => {
            console.error('Error fetching seller data:', error);
            sellerListContainer.innerHTML = '<p>Could not load seller data.</p>';
        });
});
