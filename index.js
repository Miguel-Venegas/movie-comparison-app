// send all data request to: http://www.omdbapi.com/?apikey=[yourkey]&
// send all poster request to: http://img.omdbapi.com/?apikey=[yourkey]&

import { OMDb_API_KEY } from "./config.local.js";

const fetchData = async (movieTitle) => {

    const apiKey = `${OMDb_API_KEY}`;
    const url = 'http://www.omdbapi.com/';
    
    const response = await axios.get(`${url}/`, 
        {
            params: {
                apikey: apiKey,
                s: movieTitle,
            }
        });

        console.log(response.data);
};


const input = document.querySelector('input');

let timeoutId = null;

const onInput = (event) => {

    if (timeoutId) clearTimeout(timeoutId);
    
    timeoutId = setTimeout(() => {
        fetchData(event.target.value);
    }, 500);

};

input.addEventListener('input', onInput);

