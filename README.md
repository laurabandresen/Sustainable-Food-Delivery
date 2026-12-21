# Sustainable-Food-Delivery
Project Assignment for PRO1001: Frontend Essentials

## Project description:
This webpage is a frontend prototype of a sustainable food delivery service with the company name FRAM. The goal of this webpage is to get people to order more sustainable, ethical, and local Norwegian food with the environment in mind.

## Technologies used: 
HTML, CSS, JavaScript, Open-Meteo API, and Google Maps Embed.

## Installation and setup:
1. Clone or download the GitHub repository.
2. Open the project folder in Visual Studio Code.
3. Open the index.html file using the Live Server extension.
4. An internet connection is required for the external integrations to work.

No additional dependencies or API keys are required.

## User guide: 
On desktop and mobile, you can navigate through the navigation menu on the top left of the header. The checkout is not functional, and you cannot add products to your basket. You can use a simulated newsletter subscription form in the footer. You also have different buttons to navigate to the products page by clicking the "Browse our selection" button.

## API integration:
For this webpage, I am using 1 API integration, inside the section "see our partnering farms." It is a weather API integration through Open Meteo. This API integration shows the current weather in the area where Braastad Gaard is located. I used the fetch API to request and retrieve data from Open-Meteo. An error is thrown if the HTTP response is unsuccessful. To handle the API response, I used promise chaining through .then(), .catch(), and .finally() to use and show the data on the page. Then() is used to show the data, and catch() is used to show an error message if the weather data is not available. .finally() is used to remove the loading message once the request has been completed. I have also used a Google Maps Embed to include the map of Braastad Gaard.

## Known limitations:
The checkout is not functional, and you can not add products to your basket. Because of the exclusion of the chatbot, you can not chat with the company and ask questions about the products. To see the weather integration, you are required to be connected to the internet, and it depends on the availability of the Open-Meteo APi. The weather data is based on weather models and may not always reflect the exact conditions at the farm. The integration uses geographical coordinates and only displays weather information for one location. The newsletter subscription form does not store or send any information to a backend server.

## Future improvements:
Integrating a chatbot page on desktop and mobile. Integrating the checkout function and adding to the basket. Also connecting to a backend server to enable functional newsletter subscriptions.

## Development process:
This implementation is based on an existing Figma file delivered to us by Oslo Nye Fagskole. I developed the HTML on both pages first and then integrated semantic HTML. I then continued with styling the website using CSS and tried my best to get the placement, colors, lines, and typography right on both the landing page and product page. Then I went over to responsive design and used media queries and Chrome DevTools to help me with this. Then I went over to JavaScript and the API integration of Open-Meteo. At the end of my development process, I started testing and optimizing the webpage through Lighthouse. 

## Learning resources

The following course materials from Oslo Nye Fagskole (PRO1001: Frontend Essentials, 2026) were used throughout the development process:
- Asynkron JavaScript
- Control structure
- DOM manipulation and actions
- Integrating thrid-party APIs
- Request methods, Fetch API and JSON
- Use of Google Lighthouse
